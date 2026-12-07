// CV en français et en anglais. Source : docs/refonte/textes/07-cv.md (validé le 7 décembre 2026).
// Utilisé par la page CV et par le PDF généré au build (src/lib/cv-pdf.ts).
import type { Lang } from '../i18n/ui';

export interface Job { title: string; when: string; context?: string; items: { lead?: string; text: string }[] }
export interface Cv {
  name: string; headline: string; location: string;
  labels: { profile: string; experience: string; skills: string; education: string; languages: string; download: string; contact: string };
  profile: string; jobs: Job[];
  skillsIntro: string; skills: { level: string; items: string[] }[];
  education: { title: string; detail: string }[];
  languages: { name: string; level: string }[];
}

export const cv: Record<Lang, Cv> = {
  fr: {
    name: 'Christophe Craig',
    headline: 'Développeur full stack senior, orienté produit',
    location: 'Tours, France · sur site ou à distance',
    labels: { profile: 'Profil', experience: 'Expérience', skills: 'Compétences', education: 'Formation', languages: 'Langues', download: 'Télécharger le CV (PDF)', contact: 'Contact' },
    profile: "Dans le web depuis 2015. Je reprends des applications existantes et je les fais avancer : migrations, refontes, intégrations complexes. Je sais avancer sans spécifications : on les définit ensemble. Je touche aussi au matériel, du code jusqu'au portique installé chez le client. Français natif, anglais courant après deux ans en Nouvelle-Zélande.",
    jobs: [
      {
        title: 'Développeur web freelance · Auto-entrepreneur', when: "Mi-2025 → aujourd'hui · en parallèle du salariat",
        items: [
          { lead: 'Chez Dub!', text: " (bar à bière artisanale) : CMS sur mesure Strapi qui alimente le site public (Vue.js) et l'application des écrans du bar (Next.js) ; hébergement et infrastructure (VPS, Nginx, pm2). En production, utilisé tous les jours ; évolutions à la demande." },
          { lead: 'Les Apprentis Agris', text: ' : mission en équipe avec un designer intégrateur et un chef de projet ; développement WordPress (plugin sur mesure, recherche à facettes, custom post types, droits par profil).' },
        ],
      },
      {
        title: "Développeur web · Log'in Informatique, éditeur de Welogin", when: "Mi-2022 → aujourd'hui",
        context: 'Welogin est un logiciel de billetterie et de gestion pour le tourisme et la culture : plus de 350 clients, plus de 950 points de vente équipés, plus de 240 sites de vente en ligne.',
        items: [
          { text: "Pilote la migration de PHP 7.2 vers PHP 8.5 d'un SaaS utilisé par plus de 350 clients : deux branches maintenues en parallèle, bascule progressive des clients en production." },
          { text: "Refonte du plan de salle de la vente en ligne pour la nouvelle boutique (V3) : front conçu et développé en React, Next.js et Konva, utilisé par le grand public ; retour instantané au choix de place (interface optimiste)." },
          { text: "Repris une branche cartes cadeaux ouverte depuis près d'un an, adaptée à la vente en ligne et livrée en production ; logique déplacée vers le service de commandes en Laravel et scripts cron migrés : moins d'appels, traitements plus rapides." },
          { text: 'Conçu et développé la facturation électronique (Factur-X, Chorus Pro) dans un cadre réglementaire encore mouvant.' },
          { text: "Référent des installations de contrôle d'accès (portiques, tripodes) chez les clients, et du support associé." },
          { text: 'Intervient sur les incidents de production et les serveurs ; plusieurs dizaines de milliers de lignes de code mort supprimées ; migration de jQuery vers JavaScript natif.' },
        ],
      },
      { title: 'Design and Implementation Support · Web Genius, Nouvelle-Zélande', when: 'Début 2021 → mi-2022', items: [{ text: 'Marketing web pour les petites entreprises locales : CSS, JavaScript, retouche photo.' }] },
      {
        title: 'Web concepteur puis développeur · PMB Services (apprentissage)', when: '2015 → 2019',
        items: [
          { text: '2015-2017 : web concepteur. Maquettes, intégration ; introduction de Vue.js avec une interface de planning interne (disponibilités et tâches de l\'équipe de développement).' },
          { text: '2017-2019 : développeur. PHP, MySQL, JavaScript, Node.js.' },
        ],
      },
    ],
    skillsIntro: "Je choisis la techno selon le projet et l'existant.",
    skills: [
      { level: 'Je maîtrise', items: ['PHP / Laravel', 'React / Next.js', 'Astro', 'Docker', 'Nginx', 'CI'] },
      { level: "J'utilise volontiers", items: ['TypeScript', 'SolidJS', 'Node.js', 'Elixir'] },
      { level: "J'explore", items: ['Go', 'Rust'] },
      { level: 'Aussi pratiqué en entreprise', items: ['Symfony', 'Slim', 'CakePHP', 'MariaDB', 'GitLab CI', 'Rundeck / Ansible'] },
    ],
    education: [
      { title: 'Responsable en Ingénierie des Logiciels', detail: 'CESI Alternance · 2017-2019 · titre RNCP' },
      { title: 'Web Concepteur', detail: 'CESI Alternance · 2015-2017 · titre RNCP' },
    ],
    languages: [
      { name: 'Français', level: 'langue maternelle' },
      { name: 'Anglais', level: 'courant (deux ans en Nouvelle-Zélande, dont un poste chez Web Genius)' },
    ],
  },
  en: {
    name: 'Christophe Craig',
    headline: 'Senior full stack developer, product-minded',
    location: 'Tours, France · on site or remote',
    labels: { profile: 'Profile', experience: 'Experience', skills: 'Skills', education: 'Education', languages: 'Languages', download: 'Download CV (PDF)', contact: 'Contact' },
    profile: "Building for the web since 2015. I take over existing applications and move them forward: migrations, rebuilds, complex integrations. I'm comfortable working without a spec: we define it together. I also work with hardware, from the codebase to the turnstile installed on site. Native French speaker, fluent in English after two years in New Zealand.",
    jobs: [
      {
        title: 'Freelance web developer · Sole trader', when: 'Mid-2025 to present · alongside my full-time role',
        items: [
          { lead: 'Chez Dub!', text: " (craft beer bar): custom Strapi CMS powering the public website (Vue.js) and the bar's screen app (Next.js); hosting and infrastructure (VPS, Nginx, pm2). In production, used every day; new features on request." },
          { lead: 'Les Apprentis Agris', text: ': team project with a designer-integrator and a project manager; WordPress development (custom plugin, faceted search, custom post types, per-profile permissions).' },
        ],
      },
      {
        title: "Web developer · Log'in Informatique, maker of Welogin", when: 'Mid-2022 to present',
        context: 'Welogin is ticketing and management software for tourism and culture: more than 350 customers, more than 950 points of sale and more than 240 online shops.',
        items: [
          { text: 'Leading the migration of a SaaS product used by more than 350 customers from PHP 7.2 to PHP 8.5: two branches maintained in parallel, customers switched over gradually in production.' },
          { text: 'Rebuilt the online sales seating plan for the new online shop (V3): designed and built the front end in React, Next.js and Konva, used by the public; instant feedback when picking a seat (optimistic interface).' },
          { text: 'Took over a gift card branch that had been open for almost a year, adapted it for online sales and shipped it to production; moved the logic into the Laravel order service and migrated cron scripts, cutting calls and speeding up processing.' },
          { text: 'Designed and built electronic invoicing (Factur-X, Chorus Pro) while the regulations were still taking shape.' },
          { text: 'Lead contact for access control installations (gates, turnstiles) at customer sites, and for the related support.' },
          { text: 'Handle production incidents and servers; removed tens of thousands of lines of dead code; migrated from jQuery to vanilla JavaScript.' },
        ],
      },
      { title: 'Design and Implementation Support · Web Genius, New Zealand', when: 'Early 2021 to mid-2022', items: [{ text: 'Web marketing for small local businesses: CSS, JavaScript, photo editing.' }] },
      {
        title: 'Web designer, then developer · PMB Services (apprenticeship)', when: '2015 to 2019',
        items: [
          { text: "2015-2017: web designer. Mock-ups, front-end integration; introduced Vue.js through an internal planning interface showing the development team's availability and tasks." },
          { text: '2017-2019: developer. PHP, MySQL, JavaScript, Node.js.' },
        ],
      },
    ],
    skillsIntro: "I pick the technology to fit the project and what's already there.",
    skills: [
      { level: 'Proficient', items: ['PHP / Laravel', 'React / Next.js', 'Astro', 'Docker', 'Nginx', 'CI'] },
      { level: 'Happy to use', items: ['TypeScript', 'SolidJS', 'Node.js', 'Elixir'] },
      { level: 'Exploring', items: ['Go', 'Rust'] },
      { level: 'Also used professionally', items: ['Symfony', 'Slim', 'CakePHP', 'MariaDB', 'GitLab CI', 'Rundeck / Ansible'] },
    ],
    education: [
      { title: 'Software engineering qualification (Responsable en Ingénierie des Logiciels)', detail: 'CESI work-study · 2017-2019 · French national qualification (RNCP)' },
      { title: 'Web design qualification (Web Concepteur)', detail: 'CESI work-study · 2015-2017 · French national qualification (RNCP)' },
    ],
    languages: [
      { name: 'French', level: 'native' },
      { name: 'English', level: 'fluent (two years in New Zealand, including a role at Web Genius)' },
    ],
  },
};
