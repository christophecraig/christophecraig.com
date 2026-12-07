import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const block = z.enum(['block-forest', 'block-sky', 'block-pink', 'block-lilac', 'block-lemon']);

/** Études de cas. Un fichier par langue : src/content/projets/<fr|en>/<clé>.md (même clé dans les deux langues). */
const projets = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/projets' }),
  schema: z.object({
    lang: z.enum(['fr', 'en']),
    /** Segment d'URL de la page (le nom du fichier sert de clé commune aux deux langues). */
    path: z.string(),
    order: z.number(),
    color: block,
    /** Visuel : schéma SVG (seats, branches, gift) ou scène composée (src/assets/projets/<nom>-scene.jpg). */
    visual: z.enum(['seats', 'branches', 'gift', 'chez-dub']),
    visualAlt: z.string(),
    org: z.string(),
    meta: z.string(),
    title: z.string(),
    hook: z.string(),
    tags: z.array(z.string()),
    seoTitle: z.string(),
    seoDescription: z.string(),
    context: z.string(),
    problem: z.string(),
    did: z.string(),
    result: z.string(),
    stack: z.array(z.string()),
    site: z.object({ label: z.string(), href: z.string().url() }).optional(),
    /** Photo facultative de src/assets/photos/, affichée seulement si le fichier existe. */
    photo: z.object({ file: z.string(), alt: z.string() }).optional(),
  }),
});

/** Notes : textes de Christophe uniquement (SPEC § 12). */
const notes = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/notes' }),
  schema: z.object({
    lang: z.enum(['fr', 'en']),
    title: z.string(),
    description: z.string(),
    date: z.date(),
    rubrique: z.enum(['legacy', 'ia', 'coulisses', 'humeur']),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projets, notes };
