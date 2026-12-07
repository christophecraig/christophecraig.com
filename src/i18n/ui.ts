// Libellés communs et routes du site, en français et en anglais.
// Textes de référence : docs/refonte/textes/.

export const languages = { fr: 'Français', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'fr';

export const MAIL = 'contact@christophecraig.com';
export const LINKEDIN = 'https://www.linkedin.com/in/christophecraig';
export const GITHUB = 'https://github.com/christophecraig';

/** Chemins de chaque page dans les deux langues (le sélecteur de langue s'en sert). */
export const routes = {
  home: { fr: '/fr/', en: '/en/' },
  projects: { fr: '/fr/projets/', en: '/en/projects/' },
  offer: { fr: '/fr/offre/', en: '/en/services/' },
  notes: { fr: '/fr/notes/', en: '/en/notes/' },
  about: { fr: '/fr/a-propos/', en: '/en/about/' },
  cv: { fr: '/fr/cv/', en: '/en/cv/' },
  cvPdf: { fr: '/fr/christophe-craig-cv.pdf', en: '/en/christophe-craig-cv.pdf' },
} as const;
export type RouteKey = keyof typeof routes;

export const ui = {
  fr: {
    skip: 'Aller au contenu',
    menu: 'Menu',
    close: 'Fermer',
    navLabel: 'Navigation principale',
    nav: { projects: 'Projets', offer: 'Offre', notes: 'Notes', about: 'À propos', cv: 'CV' },
    switchLabel: 'EN',
    switchTitle: 'English version',
    footerCta: 'Un projet, une refonte, un poste ? Écrivez-moi.',
    footerOpen: 'Ouvert aux échanges',
    footerBased: 'Basé à Tours',
    newTab: '(s\'ouvre dans un nouvel onglet)',
    photoSoon: 'Photo à venir',
    emailMe: 'M\'écrire',
    viewCv: 'Voir mon CV',
    allProjects: 'Tous les projets',
    backProjects: '← Tous les projets',
    nextProject: 'Projet suivant',
    visitSite: 'Voir le site',
    caseLabels: { context: 'Contexte', problem: 'Le problème', did: 'Ce que j\'ai fait', result: 'Résultat', stack: 'Stack' },
    notFound: 'Cette page n\'existe pas, ou plus.',
    backHome: 'Retour à l\'accueil',
    proofsLabel: 'En bref',
  },
  en: {
    skip: 'Skip to content',
    menu: 'Menu',
    close: 'Close',
    navLabel: 'Main navigation',
    nav: { projects: 'Projects', offer: 'Services', notes: 'Notes', about: 'About', cv: 'CV' },
    switchLabel: 'FR',
    switchTitle: 'Version française',
    footerCta: 'A project, a rebuild, a role? Drop me a line.',
    footerOpen: 'Open to conversations',
    footerBased: 'Based in Tours, France',
    newTab: '(opens in a new tab)',
    photoSoon: 'Photo coming soon',
    emailMe: 'Email me',
    viewCv: 'View my CV',
    allProjects: 'All projects',
    backProjects: '← All projects',
    nextProject: 'Next project',
    visitSite: 'Visit the site',
    caseLabels: { context: 'Context', problem: 'The problem', did: 'What I did', result: 'Outcome', stack: 'Stack' },
    notFound: 'This page doesn\'t exist, or no longer does.',
    backHome: 'Back to the home page',
    proofsLabel: 'At a glance',
  },
} as const;

export const altLang = (lang: Lang): Lang => (lang === 'fr' ? 'en' : 'fr');

/** Découpe un texte en paragraphes (séparés par une ligne vide). */
export const paragraphs = (text: string): string[] => text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);

export function formatDate(date: Date, lang: Lang): string {
  return date.toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', { year: 'numeric', month: 'long', day: 'numeric' });
}

/** Temps de lecture estimé (200 mots par minute, 1 minute minimum). */
export function readingTime(body: string): number {
  return Math.max(1, Math.round(body.trim().split(/\s+/).filter(Boolean).length / 200));
}

/**
 * Statistiques Umami Cloud (choix de Christophe, 7 décembre 2026) : sans cookie.
 * Coller ici l'identifiant du site (Umami, Websites, Edit, Tracking code : data-website-id).
 * Tant qu'il est vide, aucun script n'est chargé. data-domains limite le suivi au site en production.
 */
export const UMAMI = { src: 'https://cloud.umami.is/script.js', websiteId: 'fd911298-2d97-4433-a09f-17aa156b7060', domains: 'christophecraig.com,www.christophecraig.com' };
