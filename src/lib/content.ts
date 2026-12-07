import { getCollection } from 'astro:content';
import type { Lang } from '../i18n/ui';

export async function getCases(lang: Lang) {
  return (await getCollection('projets', ({ data }) => data.lang === lang)).sort((a, b) => a.data.order - b.data.order);
}

/** Clé commune d'une étude de cas (nom du fichier), pour retrouver sa traduction. */
export const caseKey = (id: string) => id.replace(/^(fr|en)\//, '');

export async function getNotes(lang: Lang) {
  return (await getCollection('notes', ({ data }) => data.lang === lang && (import.meta.env.DEV || !data.draft)))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const noteSlug = (id: string) => id.replace(/^(fr|en)\//, '');

/** Image Open Graph d'une page (générée par src/pages/og/[lang]/[page].png.ts). */
export const ogPath = (lang: Lang, page: string) => `/og/${lang}/${page}.png`;
