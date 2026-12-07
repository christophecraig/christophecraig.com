import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getNotes, noteSlug } from '../lib/content';
import { routes } from '../i18n/ui';

/** Flux des notes, les deux langues mêlées (chaque entrée pointe vers sa page). */
export async function GET(context: APIContext) {
  const notes = [...(await getNotes('fr')), ...(await getNotes('en'))].sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
  return rss({
    title: 'Christophe Craig · Notes',
    description: "Notes courtes sur le code historique, les refontes et le travail avec l'IA. / Short notes on legacy code, rebuilds and working with AI.",
    site: context.site!,
    items: notes.map((n) => ({
      title: n.data.title,
      pubDate: n.data.date,
      description: n.data.description,
      link: `${routes.notes[n.data.lang]}${noteSlug(n.id)}/`,
    })),
  });
}
