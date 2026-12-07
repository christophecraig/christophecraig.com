// Libellés de la section Notes. Source : docs/refonte/textes/08.
import type { Lang } from '../i18n/ui';

export const notesUi = {
  fr: {
    intro: "Des notes courtes : un problème, une solution, environ 300 mots. Sur le code historique et les refontes, le travail avec l'IA au quotidien, les coulisses de projets, et parfois un billet d'humeur.",
    empty: 'Les premières notes arrivent. Le flux RSS vous préviendra.',
    read: 'Lire la note', minutes: 'min de lecture', all: 'Toutes les notes',
    rubriques: { legacy: 'Legacy et refontes', ia: "L'IA pour de vrai", coulisses: 'Coulisses de projets', humeur: "Billets d'humeur" },
  },
  en: {
    intro: 'Short notes: one problem, one solution, about 300 words. On legacy code and rebuilds, working with AI day to day, behind-the-scenes project stories, and the occasional opinion piece.',
    empty: 'The first notes are on their way. The RSS feed will let you know.',
    read: 'Read note', minutes: 'min read', all: 'All notes',
    rubriques: { legacy: 'Legacy and rebuilds', ia: 'AI in real life', coulisses: 'Behind the scenes', humeur: 'Opinions' },
  },
} satisfies Record<Lang, unknown>;
