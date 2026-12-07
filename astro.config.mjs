// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import typoFr from './integrations/typo-fr.mjs';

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
      i18n: { defaultLocale: 'fr', locales: { fr: 'fr-FR', en: 'en-GB' } },
    }),
  ],
});
