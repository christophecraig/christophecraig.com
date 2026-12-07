import type { APIRoute, GetStaticPaths } from 'astro';
import { join } from 'node:path';
import { ogPng, type OgCard } from '../../../lib/og';
import { seo } from '../../../data/seo';
import { hero } from '../../../data/home';
import { about } from '../../../data/about';
import { getCases, caseKey } from '../../../lib/content';
import type { Lang } from '../../../i18n/ui';

const scenes: Record<string, string> = {
  'chez-dub': join(process.cwd(), 'src/assets/projets/chez-dub-scene.jpg'),
};

/** Une image par page et par langue : /og/<lang>/<clé>.png (voir ogPath dans src/lib/content.ts). */
export const getStaticPaths = (async () => {
  const paths: { params: { lang: Lang; page: string }; props: OgCard }[] = [];
  for (const lang of ['fr', 'en'] as const) {
    const s = seo[lang];
    const eyebrow = lang === 'fr' ? 'Développeur full stack senior, orienté produit' : 'Senior full stack developer, product-minded';
    const pages: [string, OgCard][] = [
      ['home', { eyebrow, title: `${hero[lang].before} ${hero[lang].messy} ${hero[lang].after}`, color: 'block-lemon' }],
      ['projects', { eyebrow: s.projects.title, title: lang === 'fr' ? 'Quatre projets utilisés en production' : 'Four projects used in production', color: 'block-sky' }],
      ['offer', { eyebrow: lang === 'fr' ? 'Offre' : 'Services', title: lang === 'fr' ? 'Développeur web à Tours, pour vos sites et vos outils' : 'A web developer in Tours, for your website and your tools', color: 'block-pink' }],
      ['notes', { eyebrow: 'Notes', title: lang === 'fr' ? 'Un problème, une solution, environ 300 mots' : 'One problem, one solution, about 300 words', color: 'block-lilac' }],
      ['about', { eyebrow: s.about.title, title: about[lang].h1, color: 'block-lilac' }],
      ['cv', { eyebrow: 'CV', title: lang === 'fr' ? 'Christophe Craig, développeur full stack senior' : 'Christophe Craig, senior full stack developer', color: 'block-lemon' }],
    ];
    for (const c of await getCases(lang)) {
      const key = caseKey(c.id);
      pages.push([`projet-${key}`, { eyebrow: c.data.meta, title: c.data.title, color: c.data.color, scene: scenes[key] }]);
    }
    for (const [page, props] of pages) paths.push({ params: { lang, page }, props });
  }
  return paths;
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) =>
  new Response(new Uint8Array(await ogPng(props as OgCard)), { headers: { 'Content-Type': 'image/png' } });
