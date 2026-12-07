// Titres et descriptions des pages. Source : docs/refonte/textes/08 (tableau SEO) et 03 (page Offre).
// Les titres sont donnés sans le suffixe « · Christophe Craig », ajouté par BaseLayout (sauf accueil et Offre : titres complets).
import type { Lang } from '../i18n/ui';

export const seo = {
  fr: {
    home: { title: 'Christophe Craig · Développeur full stack senior, orienté produit', description: 'Développeur full stack senior basé à Tours. Depuis 2015, je conçois et modernise des applications web, de la billetterie SaaS aux outils de commerces.' },
    projects: { title: 'Projets', description: 'Quatre études de cas utilisées en production : plan de salle, migration PHP 8.5, cartes cadeaux, CMS pour un bar.' },
    offer: { title: 'Développeur web à Tours : sites, outils sur mesure et refontes · Christophe Craig', description: "Développeur web freelance à Tours : sites pour commerces, outils sur mesure, reprise et modernisation d'applications existantes. Sur devis, en français ou en anglais." },
    notes: { title: 'Notes', description: "Notes courtes sur le code historique, les refontes, le travail avec l'IA et les coulisses de projets." },
    about: { title: 'À propos', description: "Développeur depuis 2015, de Tours à la Nouvelle-Zélande, et retour. Parcours, ce que j'aime, et la course à pied." },
    cv: { title: 'CV', description: 'CV de Christophe Craig, développeur full stack senior orienté produit. Version PDF téléchargeable.' },
  },
  en: {
    home: { title: 'Christophe Craig · Senior full stack developer, product-minded', description: "Senior full stack developer based in Tours, France. Since 2015 I've been designing and modernising web applications, from SaaS ticketing to tools for local shops." },
    projects: { title: 'Projects', description: 'Four case studies used in production: seating plan, PHP 8.5 migration, gift cards, a CMS for a bar.' },
    offer: { title: 'Web developer in Tours, France: websites, custom tools and rebuilds · Christophe Craig', description: 'Freelance web developer based in Tours, France: websites for local businesses, custom tools, and taking over and modernising existing applications. Priced on request, in English or French.' },
    notes: { title: 'Notes', description: 'Short notes on legacy code, rebuilds, working with AI and behind-the-scenes project stories.' },
    about: { title: 'About', description: 'A developer since 2015, from Tours to New Zealand and back. My background, what I enjoy, and running.' },
    cv: { title: 'CV', description: 'CV of Christophe Craig, senior full stack developer, product-minded. PDF version available.' },
  },
} satisfies Record<Lang, Record<string, { title: string; description: string }>>;
