// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import typoFr from './integrations/typo-fr.mjs';
import { readdirSync, readFileSync, existsSync } from 'node:fs';

// Paires FR ↔ EN dont les chemins diffèrent : le sitemap les déclare en hreflang (xhtml:link).
const SITE = 'https://christophecraig.com';
const pairs = [
  ['/fr/', '/en/'], ['/fr/projets/', '/en/projects/'], ['/fr/offre/', '/en/services/'],
  ['/fr/notes/', '/en/notes/'], ['/fr/a-propos/', '/en/about/'], ['/fr/cv/', '/en/cv/'],
];
// Projets et notes : jumeaux par nom de fichier ; le chemin des projets vient du champ `path`.
const twins = (dir, base, pathOf) => {
  if (!existsSync(`${dir}/fr`) || !existsSync(`${dir}/en`)) return;
  const en = new Set(readdirSync(`${dir}/en`).filter((f) => f.endsWith('.md')));
  const published = (file) => !/^draft:\s*true/m.test(readFileSync(file, 'utf8'));
  for (const f of readdirSync(`${dir}/fr`).filter((f) => f.endsWith('.md') && en.has(f) && published(`${dir}/fr/${f}`) && published(`${dir}/en/${f}`))) {
    pairs.push([`${base.fr}${pathOf(`${dir}/fr/${f}`, f)}/`, `${base.en}${pathOf(`${dir}/en/${f}`, f)}/`]);
  }
};
twins('src/content/projets', { fr: '/fr/projets/', en: '/en/projects/' }, (file) => readFileSync(file, 'utf8').match(/^path:\s*(.+)$/m)[1].trim());
twins('src/content/notes', { fr: '/fr/notes/', en: '/en/notes/' }, (_file, f) => f.replace(/\.md$/, ''));
const alternates = new Map();
for (const [fr, en] of pairs) {
  const links = [{ url: SITE + fr, lang: 'fr-FR' }, { url: SITE + en, lang: 'en-GB' }];
  alternates.set(SITE + fr, links);
  alternates.set(SITE + en, links);
}

// Anciennes adresses (avant la refonte) redirigées vers leur équivalent.
const old = {
  '/fr/realisations': '/fr/projets/',
  '/fr/realisations/chez-dub': '/fr/projets/chez-dub/',
  '/fr/realisations/les-apprentis-agris': '/fr/#t-labo',
  '/fr/realisations/les-garcons-bouchers': '/fr/projets/',
  '/fr/realisations/coinchette': '/fr/projets/',
  '/fr/articles': '/fr/notes/',
  '/fr/recherche': '/fr/',
  '/en/realisations': '/en/projects/',
  '/en/realisations/chez-dub': '/en/projects/chez-dub/',
  '/en/realisations/les-apprentis-agris': '/en/#t-labo',
  '/en/realisations/les-garcons-bouchers': '/en/projects/',
  '/en/realisations/coinchette': '/en/projects/',
  '/en/articles': '/en/notes/',
  '/en/search': '/en/',
};

export default defineConfig({
  site: 'https://christophecraig.com',
  output: 'static',
  trailingSlash: 'ignore',
  i18n: {
    defaultLocale: 'fr',
    locales: ['fr', 'en'],
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
  // Pas de coloration Shiki : ses thèmes imposent des couleurs hors charte (fond sombre par défaut).
  markdown: { syntaxHighlight: false },
  redirects: { '/': '/fr/', ...old },
  integrations: [
    typoFr(),
    sitemap({
      filter: (page) => !Object.keys(old).some((p) => page.replace(/\/$/, '').endsWith(p)),
      serialize(item) {
        const links = alternates.get(item.url);
        if (links) item.links = links;
        else delete item.links; // page sans jumeau : pas d'alternative déclarée
        return item;
      },
    }),
  ],
});
