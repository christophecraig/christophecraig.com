// Contenus de l'accueil et de la page Offre, en français et en anglais.
// Source : docs/refonte/textes/01 à 05 (validés le 7 décembre 2026).
import type { Lang } from '../i18n/ui';

export type Block = 'block-forest' | 'block-sky' | 'block-pink' | 'block-lilac' | 'block-lemon';

export const hero = {
  fr: {
    eyebrow: 'Christophe Craig · Développeur full stack senior, orienté produit',
    before: 'Je transforme',
    messy: "le code que personne n'ose toucher",
    after: 'en produit qui avance.',
    hint: 'Touchez une bulle pour remettre le code en ordre.',
    redo: 'Remettre le désordre',
    lead: 'Depuis 2015, je conçois et modernise des applications web, de la billetterie utilisée par plus de 350 structures aux outils sur mesure de commerces de quartier. Basé à Tours, je travaille en français et en anglais.',
    sticker: 'Tours · français · english · Tours · français · english · ',
  },
  en: {
    eyebrow: 'Christophe Craig · Senior full stack developer, product-minded',
    before: 'I turn',
    messy: 'the code nobody dares touch',
    after: 'into a product that keeps moving.',
    hint: 'Tap a bubble to put the code back in order.',
    redo: 'Mess it up again',
    lead: "Since 2015, I've been designing and modernising web applications, from ticketing software used by more than 350 organisations to custom tools for neighbourhood shops. I'm based in Tours, France, and I work in French and English.",
    sticker: 'Tours · français · english · Tours · français · english · ',
  },
} satisfies Record<Lang, unknown>;

export const proofs = {
  fr: [
    { big: '2015', line: 'Dans le web depuis' },
    { big: '350+', line: 'Clients sur le SaaS que je développe' },
    { big: 'FR · EN', line: '2 ans en Nouvelle-Zélande' },
    { big: 'Du code au portique', line: "Jusqu'au portique installé chez le client", word: true },
  ],
  en: [
    { big: '2015', line: 'Building for the web since' },
    { big: '350+', line: 'Customers on the SaaS product I develop' },
    { big: 'FR · EN', line: '2 years living and working in New Zealand' },
    { big: 'Code to turnstile', line: 'From the codebase to the gate installed on site', word: true },
  ],
} satisfies Record<Lang, { big: string; line: string; word?: boolean }[]>;

export const sections = {
  fr: {
    projects: { title: 'Projets', intro: "Quatre projets utilisés en production, racontés du côté de ceux qui s'en servent." },
    offer: { title: 'Ce que je peux faire pour vous', intro: 'Sur devis. Créneaux limités, en parallèle de mon poste.', note: 'Un besoin qui ne rentre dans aucune case ? Décrivez-le-moi quand même.', link: "Voir l'offre en détail" },
    method: { title: 'Ma façon de travailler' },
    labo: { title: 'Labo', intro: "Des projets plus petits, en équipe ou pour moi, où j'essaie des choses." },
    notes: { title: 'Notes récentes', link: 'Toutes les notes' },
  },
  en: {
    projects: { title: 'Projects', intro: 'Four projects used in production, told from the side of the people who use them.' },
    offer: { title: 'What I can do for you', intro: 'Priced on request. Limited availability alongside my full-time role.', note: "Got a need that doesn't fit any of these? Tell me about it anyway.", link: 'See the services in detail' },
    method: { title: 'How I work' },
    labo: { title: 'Lab', intro: 'Smaller projects, with a team or just for me, where I try things out.' },
    notes: { title: 'Recent notes', link: 'All notes' },
  },
};

export interface Offer { color: Block; title: string; who: string; get: string; ex: string; whoLong: string; body: string; exLong: string }

/** exLong peut contenir des liens : {projects} est remplacé par le chemin de la page Projets. */
export const offers: Record<Lang, Offer[]> = {
  fr: [
    {
      color: 'block-pink', title: 'Un site qui vend', who: 'Commerces, artisans, bars, restaurants',
      get: 'Un site vitrine, avec vente en ligne si besoin, que vous mettez à jour vous-même.', ex: 'Chez Dub!',
      whoLong: 'Pour les commerces, artisans, bars et restaurants',
      body: "Un site qui présente votre activité, avec de la vente en ligne si vous en avez besoin. Vous le mettez à jour vous-même, sans m'appeler pour changer un horaire.",
      exLong: 'Exemple : <a href="https://chezdub.fr">Chez Dub!</a>, dont le site est alimenté par un CMS que le bar gère seul.',
    },
    {
      color: 'block-lemon', title: 'Des outils sur mesure pour votre commerce', who: 'Commerces avec un besoin précis',
      get: "Écrans d'affichage, back-office, outils de caisse ou de stock, construits autour de votre façon de travailler.", ex: 'Les écrans de Chez Dub!, les outils du magasin de mes parents',
      whoLong: "Pour les commerces qui ont un besoin précis qu'aucun logiciel du marché ne couvre bien",
      body: "Écrans d'affichage, back-office, outils de caisse ou de stock : je pars de votre façon de travailler, pas l'inverse.",
      exLong: 'Exemples : les écrans du bar Chez Dub!, et les outils du magasin de mes parents (caisse OSPOS et boutique WooCommerce, forkées à partir de logiciels libres).',
    },
    {
      color: 'block-forest', title: 'Reprendre et moderniser votre application', who: 'PME et startups',
      get: "Une application vieillissante modernisée par étapes, sans tout réécrire d'un coup.", ex: 'La migration de PHP 7.2 à 8.5, la reprise des cartes cadeaux',
      whoLong: 'Pour les PME et les startups qui ont une application ancienne, difficile à faire évoluer',
      body: "Je la reprends et je la modernise par étapes, sans arrêter ce qui fonctionne. Le code historique ne me fait pas peur : c'est même ce que je préfère.",
      exLong: 'Exemples : chez Welogin, la <a href="{projects}migration-php/">migration de PHP 7.2 à 8.5</a> d\'un logiciel utilisé par plus de 350 clients, et la <a href="{projects}cartes-cadeaux/">reprise des cartes cadeaux</a>.',
    },
  ],
  en: [
    {
      color: 'block-pink', title: 'A website that sells', who: 'Shops, tradespeople, bars and restaurants',
      get: 'A website that showcases your business, with online sales if you need them, and that you update yourself.', ex: 'Chez Dub!',
      whoLong: 'For shops, tradespeople, bars and restaurants',
      body: 'A website that presents your business, with online sales if you need them. You update it yourself, without having to call me to change your opening hours.',
      exLong: 'Example: <a href="https://chezdub.fr">Chez Dub!</a>, whose website runs on a CMS the bar manages on its own.',
    },
    {
      color: 'block-lemon', title: 'Custom tools for your shop', who: 'Shops and small businesses with a specific need',
      get: 'Display screens, back offices, till or stock tools, built around the way you already work.', ex: "Chez Dub!'s screens, the tools for my parents' shop",
      whoLong: "For shops and small businesses with a specific need that off-the-shelf software doesn't quite cover",
      body: 'Display screens, back offices, till or stock tools: I start from the way you work, not the other way round.',
      exLong: "Examples: the screens at Chez Dub!, and the tools for my parents' shop (an OSPOS till and a WooCommerce shop, forked from open-source software).",
    },
    {
      color: 'block-forest', title: 'Taking over and modernising your application', who: 'SMEs and start-ups',
      get: 'An ageing application brought up to date step by step, without rewriting everything at once.', ex: 'The PHP 7.2 to 8.5 migration, the gift card takeover',
      whoLong: "For SMEs and start-ups with an older application that's become hard to change",
      body: "I take it over and modernise it step by step, without breaking what already works. Legacy code doesn't scare me; it's actually my favourite kind of work.",
      exLong: 'Examples: at Welogin, the <a href="{projects}php-migration/">PHP 7.2 to 8.5 migration</a> of software used by more than 350 customers, and the <a href="{projects}gift-cards/">gift card takeover</a>.',
    },
  ],
};

export const offerCardLabels = {
  fr: { who: 'Pour qui', get: 'Ce que vous obtenez', ex: 'Exemple' },
  en: { who: "Who it's for", get: 'What you get', ex: 'Example' },
};

export const steps: Record<Lang, [string, string][]> = {
  fr: [
    ['Cadrer le besoin avec les métiers', "Je commence par les personnes qui utiliseront l'outil et par ce qu'elles font aujourd'hui. J'aime partir d'un besoin encore flou et l'aider à prendre forme."],
    ['Spécifier', "Avant d'écrire du code, j'écris ce qu'on va construire : le périmètre, les limites, le résultat attendu. C'est la base sur laquelle on se met d'accord, et celle que je donne à l'IA."],
    ["Construire, avec l'IA sous contrôle", "J'utilise l'IA au quotidien depuis 2024. J'ai essayé, entre autres, Gemini, Mistral, Grok, Mammouth AI, Qwen Code, Claude Code, Codex, OpenCode et Pi, et je m'appuie sur n8n pour des automatisations, dont un bot Telegram. Elle m'aide à comprendre du code historique, à préparer des migrations, à écrire tests et documentation, et à prototyper vite. Avant de la laisser écrire, je lui donne la spécification de l'étape précédente. L'architecture et les choix structurants restent les miens, et des tests automatisés vérifient le reste. Je livre plus vite, avec le même niveau d'exigence."],
    ['Livrer et transmettre', "Je mets en production et je laisse de quoi s'en servir sans moi. Chez Dub!, par exemple, le bar gère ses contenus seul depuis la mise en ligne."],
  ],
  en: [
    ['Pin down the need with the people involved', "I start with the people who'll use the tool and what they do today. I enjoy taking a need that's still fuzzy and helping it take shape."],
    ['Write the spec', "Before writing code, I write down what we're going to build: the scope, the limits, the expected result. It's what we agree on, and it's what I hand to the AI."],
    ['Build, with AI kept on a short leash', "I've used AI every day since 2024. I've tried Gemini, Mistral, Grok, Mammouth AI, Qwen Code, Claude Code, Codex, OpenCode and Pi, among others, and I rely on n8n for automations, including a Telegram bot. It helps me make sense of legacy code, prepare migrations, write tests and documentation, and prototype quickly. Before I let it write anything, I hand it the spec from the previous step. The architecture and the key decisions stay mine, and automated tests check the rest. I ship faster, to the same standard."],
    ['Ship and hand over', 'I put it into production and leave you everything you need to run it without me. At Chez Dub!, for example, the bar has managed its own content since launch.'],
  ],
};

export interface LabItem { title: string; text: string; tags: string[]; link?: { label: string; href: string }; image?: 'apprentis-agris' | 'carnet-nz'; imageAlt?: string; aside?: string }

export const labo: Record<Lang, LabItem[]> = {
  fr: [
    {
      title: 'Les Apprentis Agris',
      text: "Le kit pédagogique des métiers de l'agriculture. Mission freelance en équipe, avec un designer intégrateur et un chef de projet. J'ai développé la partie WordPress : un plugin sur mesure, une recherche à facettes, des types de contenus personnalisés et des droits par profil d'utilisateur.",
      tags: ['WordPress', 'PHP'], link: { label: 'Voir le site', href: 'https://apprentisagris.demainjeseraipaysan.fr' },
      image: 'apprentis-agris', imageAlt: "Page d'accueil du site Les Apprentis Agris, sur ordinateur et sur téléphone",
    },
    {
      title: 'Kindred',
      text: "Un arbre généalogique familial privé, reconstitué à partir d'exports GEDCOM éparpillés sur plusieurs sites de généalogie.",
      tags: ['SolidJS', 'Supabase', 'Resend'], aside: 'Projet privé, sans lien',
    },
    {
      title: 'Carnet de bord NZ',
      text: 'Le carnet de bord de mon voyage en Nouvelle-Zélande : un calendrier, une carte des étapes, des photos, des notes vocales, et mes courses à pied qui remontent toutes seules depuis Coros. JavaScript sans framework, fonctions Netlify, installable sur téléphone.',
      tags: ['JavaScript', 'Netlify', 'Leaflet', 'Coros'], link: { label: 'Voir le carnet', href: 'https://nz-journal.netlify.app' },
      image: 'carnet-nz', imageAlt: 'Calendrier du carnet de bord Nouvelle-Zélande, sur ordinateur et sur téléphone',
    },
    {
      title: 'Les outils du magasin de mes parents',
      text: "Pour le magasin de mes parents : une caisse OSPOS et une boutique WooCommerce. Nous sommes partis de logiciels libres, que nous avons forkés : j'ai participé à l'installation et à la configuration, j'en ai codé une partie, et j'assure un peu de maintenance et de nouvelles fonctionnalités.",
      tags: ['OSPOS', 'WooCommerce', 'Logiciels libres'],
    },
  ],
  en: [
    {
      title: 'Les Apprentis Agris',
      text: 'A teaching kit about careers in farming. A freelance team project, alongside a designer-integrator and a project manager. I built the WordPress side: a custom plugin, faceted search, custom post types and per-profile user permissions.',
      tags: ['WordPress', 'PHP'], link: { label: 'Visit the site', href: 'https://apprentisagris.demainjeseraipaysan.fr' },
      image: 'apprentis-agris', imageAlt: 'Home page of the Les Apprentis Agris website, on desktop and on a phone',
    },
    {
      title: 'Kindred',
      text: 'A private family tree, pieced back together from GEDCOM exports scattered across several genealogy sites.',
      tags: ['SolidJS', 'Supabase', 'Resend'], aside: 'Private project, no link',
    },
    {
      title: 'NZ travel journal',
      text: "The journal of my trip around New Zealand: a calendar, a map of each day's stops, photos, voice notes, and my runs syncing in automatically from Coros. Framework-free JavaScript, Netlify Functions, installable on a phone.",
      tags: ['JavaScript', 'Netlify', 'Leaflet', 'Coros'], link: { label: 'Read the journal', href: 'https://nz-journal.netlify.app' },
      image: 'carnet-nz', imageAlt: 'Calendar of the New Zealand travel journal, on desktop and on a phone',
    },
    {
      title: "Tools for my parents' shop",
      text: "For my parents' shop: an OSPOS till system and a WooCommerce shop. We started from open-source software and forked it: I helped install and configure it, wrote part of the code, and still handle some maintenance and new features.",
      tags: ['OSPOS', 'WooCommerce', 'Open source'],
    },
  ],
};
