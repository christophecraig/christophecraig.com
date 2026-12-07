// Page À propos. Source : docs/refonte/textes/06 et maquette a-propos.html (validées le 7 décembre 2026).
import type { Lang } from '../i18n/ui';

export const about = {
  fr: {
    h1: 'Bonjour, je suis Christophe.',
    lead: "Je développe pour le web depuis 2015, et je vis à Tours. Aujourd'hui, je travaille chez Log'in Informatique sur Welogin, un logiciel de billetterie et de gestion pour le tourisme et la culture. En parallèle, je prends quelques projets en freelance.",
    portraitAlt: 'Portrait de Christophe Craig',
    routeTitle: 'De Tours à la Nouvelle-Zélande, et retour',
    stops: [
      { when: '2015 → 2019', title: 'PMB Services', text: 'Apprentissage en alternance au CESI : web concepteur, puis développeur.' },
      { when: '2 ans', title: 'Nouvelle-Zélande', text: 'Web Genius, marketing web pour les petites entreprises locales.' },
      { when: 'Depuis 2022', title: "Log'in Informatique", text: 'Welogin : incidents, refontes, intégrations complexes, grosses fonctionnalités.' },
      { when: 'Depuis 2025', title: 'Freelance', text: 'Chez Dub!, Les Apprentis Agris, en parallèle du salariat.' },
    ],
    chapters: [
      { title: "D'abord le design, ensuite le code", text: "J'ai commencé en apprentissage chez PMB Services, en alternance au CESI. Les deux premières années, j'étais web concepteur : maquettes, intégration, et une interface de planning en Vue.js pour l'équipe de développement. Les deux suivantes, je suis passé développeur : PHP, MySQL, JavaScript, Node.js. De ce départ, j'ai gardé un œil pour le design et le soin de l'intégration." },
      { title: 'Deux ans en Nouvelle-Zélande', text: "J'ai ensuite vécu deux ans en Nouvelle-Zélande. J'y ai travaillé chez Web Genius, une entreprise de marketing web pour les petites entreprises locales : CSS, JavaScript, retouche photo. Deux ans à vivre et à travailler en anglais : aujourd'hui, une réunion ou une spécification en anglais ne change rien à ma façon de travailler." },
      { title: 'Welogin, depuis 2022', text: "De retour en France, j'ai rejoint Log'in Informatique. J'y interviens sur à peu près tout : les incidents et les serveurs, la refonte de code historique, les intégrations complexes (contrôle d'accès, paiement, facturation), les estimations et le cadrage, les grosses fonctionnalités. Je propose des choix techniques, et ils sont adoptés. Je suis aussi le référent des installations de contrôle d'accès chez les clients : des portiques et des tripodes, du code jusqu'au matériel." },
      { title: "Ce que j'aime", text: "Reprendre du code que personne n'ose plus toucher, le comprendre, puis le faire avancer. Les migrations et les refontes, honnêtement, j'adore ça. J'aime aussi partir d'un besoin encore flou et poser les questions qui lui donnent forme.", love: true },
    ],
    portiqueAlt: 'Un portique de contrôle d\'accès installé chez un client',
    runTitle: 'Quand je ne code pas, je cours',
    runAlts: ["Christophe à l'arrivée du WAI2K 25 km, en Nouvelle-Zélande", 'Christophe pendant le 20 km de Paris', "Christophe avec sa médaille à l'arrivée du marathon de Chinon"],
    runCredit: 'Crédits photo : WAI2K, Brent Robinson ; 20 km de Paris, photo officielle de la course.',
  },
  en: {
    h1: "Hi, I'm Christophe.",
    lead: "I've been building for the web since 2015, and I live in Tours, France. These days I work at Log'in Informatique on Welogin, ticketing and management software for tourism and culture. On the side, I take on a handful of freelance projects.",
    portraitAlt: 'Portrait of Christophe Craig',
    routeTitle: 'From Tours to New Zealand and back',
    stops: [
      { when: '2015 to 2019', title: 'PMB Services', text: 'Apprenticeship alongside a work-study programme at CESI: web designer, then developer.' },
      { when: '2 years', title: 'New Zealand', text: 'Web Genius, web marketing for small local businesses.' },
      { when: 'Since 2022', title: "Log'in Informatique", text: 'Welogin: incidents, rebuilds, complex integrations, large features.' },
      { when: 'Since 2025', title: 'Freelance', text: 'Chez Dub!, Les Apprentis Agris, alongside my full-time role.' },
    ],
    chapters: [
      { title: 'Design first, then code', text: 'I started out as an apprentice at PMB Services, alongside a work-study programme at CESI. For the first two years I was a web designer: mock-ups, front-end integration and a Vue.js planning interface for the development team. For the next two I moved into development: PHP, MySQL, JavaScript, Node.js. Those early years left me with an eye for design and a fussiness about front-end detail.' },
      { title: 'Two years in New Zealand', text: "I then spent two years living in New Zealand, where I worked at Web Genius, a web marketing company for small local businesses: CSS, JavaScript, photo editing. After two years of living and working in English, a meeting or a spec in English doesn't change the way I work." },
      { title: 'Welogin, since 2022', text: "Back in France, I joined Log'in Informatique. I work on pretty much everything: production incidents and servers, reworking legacy code, complex integrations (access control, payments, invoicing), estimates and scoping, and large features. I propose technical choices, and they get adopted. I'm also the lead contact for access control installations at customer sites: gates and turnstiles, from the code to the hardware." },
      { title: 'What I enjoy', text: 'Picking up code nobody dares to touch any more, understanding it, then moving it forward. Migrations and rebuilds? Honestly, I love them. I also like starting from a need that\'s still fuzzy and asking the questions that give it shape.', love: true },
    ],
    portiqueAlt: 'An access control gate installed at a customer site',
    runTitle: "When I'm not coding, I'm running",
    runAlts: ['Christophe at the finish of the WAI2K 25 km in New Zealand', 'Christophe running the Paris 20 km', 'Christophe with his medal at the finish of the Chinon marathon'],
    runCredit: 'Photo credits: WAI2K, Brent Robinson; Paris 20 km, official race photo.',
  },
} satisfies Record<Lang, unknown>;
