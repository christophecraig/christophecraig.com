// Morceaux communs aux maquettes. Utilisé par _build.mjs.

export const MAIL = 'contact@christophecraig.com';

export const head = (title, extraCss = '') => `<!doctype html>
<!-- Généré par docs/refonte/maquettes/_build.mjs : ne pas modifier à la main. -->
<html lang="fr" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<title>${title}</title>
<link rel="icon" href="../../../design/assets/monogramme/cc-bulle.svg">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Unbounded:wght@400..900&family=Nunito:wght@400..800&display=swap">
<link rel="stylesheet" href="../../../design/tokens.css">
<link rel="stylesheet" href="../../../design/components/bundle.css">
<link rel="stylesheet" href="maquettes.css">
${extraCss ? `<style>\n${extraCss}\n</style>` : ''}
</head>`;

const NAV = [
  ['Projets', 'projet.html', 'projets'],
  ['Offre', 'offre.html', 'offre'],
  ['Notes', '#', 'notes'],
  ['À propos', 'a-propos.html', 'a-propos'],
  ['CV', 'cv.html', 'cv'],
];

export const header = (current, label) => `<body>
<a class="skip" href="#contenu">Aller au contenu</a>
<div class="mq-bar"><span>Maquette · ${label}</span><a href="index.html">Toutes les maquettes</a></div>
<header class="hd">
  <div class="wrap">
    <a class="brand" href="accueil-a.html"><img src="../../../design/assets/monogramme/cc-bulle.svg" alt="" width="44" height="44">Christophe Craig</a>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav">Menu</button>
    <nav aria-label="Navigation principale">
      <ul class="nav" id="nav">
${NAV.map(([t, h, id]) => `        <li><a href="${h}"${id === current ? ' aria-current="page"' : ''}>${t}</a></li>`).join('\n')}
        <li><a class="lang" href="#" hreflang="en" lang="en">EN</a></li>
      </ul>
    </nav>
  </div>
</header>
<main id="contenu">`;

export const wave = (color, flip = false) =>
  `<svg class="cc-wave" style="--wave:var(--${color});display:block;margin-top:-1px${flip ? ';transform:scaleY(-1)' : ''}" viewBox="0 0 1440 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 20 C 120 0, 240 0, 360 20 S 600 40, 720 20 S 960 0, 1080 20 S 1320 40, 1440 20 V40 H0Z" fill="currentColor"/></svg>`;

export const footer = (bg = 'surface') => `</main>
<footer class="velvet">
  ${wave(bg, true)}
  <div class="ft">
    <div class="wrap">
      <div class="ft-cta">
        <p class="h1">Un projet, une refonte, un poste ? Écrivez-moi.</p>
        <div>
          <a class="ft-mail" href="mailto:${MAIL}">${MAIL}</a>
          <ul class="ft-links">
            <li><a href="https://www.linkedin.com/in/christophecraig">LinkedIn</a></li>
            <li><a href="https://github.com/christophecraig">GitHub</a></li>
            <li><a href="#">RSS</a></li>
          </ul>
        </div>
      </div>
      <div class="ft-bottom">
        <span class="open">Ouvert aux échanges</span>
        <span>© 2026 Christophe Craig · Basé à Tours</span>
      </div>
    </div>
  </div>
</footer>
<script>
{
  const btn = document.querySelector('.menu-btn');
  const nav = document.getElementById('nav');
  btn.addEventListener('click', () => { const open = nav.classList.toggle('is-open'); btn.setAttribute('aria-expanded', String(open)); btn.textContent = open ? 'Fermer' : 'Menu'; });
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const els = document.querySelectorAll('[data-reveal]');
    els.forEach((el) => el.classList.add('cc-reveal'));
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
  }
}
</script>`;

// ---- Visuels provisoires (remplacés par les vraies captures à l'étape 4) ----
const frame = (svg, label = 'Visuel provisoire') => `<div class="media"><div class="frame"><div class="frame-bar"><i></i><i></i><i></i></div>${svg}</div><span class="placeholder-tag">${label}</span></div>`;

export const visualSeats = (label) => {
  const rows = 6, cols = 12, taken = new Set([3, 4, 15, 16, 17, 29, 30, 41, 52, 53, 54, 66, 67, 70, 78, 79]), mine = new Set([43, 44]);
  let c = '';
  for (let r = 0; r < rows; r++) for (let i = 0; i < cols; i++) {
    const n = r * cols + i, x = 52 + i * 40 + (i >= 6 ? 24 : 0), y = 96 + r * 34;
    const fill = mine.has(n) ? 'var(--accent)' : taken.has(n) ? 'var(--line-strong)' : 'var(--block-sky)';
    c += `<rect x="${x}" y="${y}" width="28" height="24" rx="8" fill="${fill}"${taken.has(n) ? ' opacity="0.45"' : ''}/>`;
  }
  return frame(`<svg viewBox="0 0 560 360" role="img" aria-label="Schéma d'un plan de salle : des places libres, prises et sélectionnées">
  <rect width="560" height="360" fill="var(--surface-raised)"/>
  <rect x="140" y="30" width="280" height="40" rx="20" fill="var(--surface-sunk)"/>
  <text x="280" y="56" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="15" fill="var(--ink-muted)">Scène</text>
  ${c}
  <g transform="translate(52 306)"><rect width="150" height="40" rx="20" fill="var(--accent)"/><text x="75" y="26" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="15" fill="var(--ink-inverse)">2 places</text></g>
</svg>`, label);
};

export const visualBranches = (label) => frame(`<svg viewBox="0 0 560 360" role="img" aria-label="Schéma de deux branches maintenues en parallèle, 7.2 et 8.5, avec des clients qui passent de l'une à l'autre">
  <rect width="560" height="360" fill="var(--surface-raised)"/>
  <path d="M40 120 H520" stroke="var(--line-strong)" stroke-width="6" stroke-linecap="round" opacity="0.5"/>
  <path d="M40 240 H520" stroke="var(--accent)" stroke-width="6" stroke-linecap="round"/>
  <path d="M120 120 C 160 120, 160 240, 200 240" stroke="var(--accent)" stroke-width="4" fill="none" stroke-dasharray="2 10" stroke-linecap="round"/>
  <path d="M260 120 C 300 120, 300 240, 340 240" stroke="var(--accent)" stroke-width="4" fill="none" stroke-dasharray="2 10" stroke-linecap="round"/>
  <path d="M400 120 C 440 120, 440 240, 480 240" stroke="var(--accent)" stroke-width="4" fill="none" stroke-dasharray="2 10" stroke-linecap="round"/>
  ${[80, 160, 240, 320, 400, 480].map((x) => `<circle cx="${x}" cy="120" r="11" fill="var(--surface-raised)" stroke="var(--line-strong)" stroke-width="4"/>`).join('')}
  ${[80, 200, 280, 340, 420, 480].map((x) => `<circle cx="${x}" cy="240" r="11" fill="var(--block-forest)" stroke="var(--accent)" stroke-width="4"/>`).join('')}
  <g font-family="Unbounded, sans-serif" font-weight="700" font-size="22"><text x="40" y="92" fill="var(--ink-muted)">PHP 7.2</text><text x="40" y="294" fill="var(--accent)">PHP 8.5</text></g>
</svg>`, label);

export const visualGift = (label) => frame(`<svg viewBox="0 0 560 360" role="img" aria-label="Schéma d'une carte cadeau ajoutée à un panier en ligne">
  <rect width="560" height="360" fill="var(--surface-raised)"/>
  <g transform="translate(48 70) rotate(-6 130 85)"><rect width="260" height="170" rx="24" fill="var(--block-lemon)"/><rect x="24" y="28" width="96" height="14" rx="7" fill="var(--ink)" opacity="0.75"/><rect x="24" y="52" width="150" height="10" rx="5" fill="var(--ink)" opacity="0.3"/><circle cx="214" cy="46" r="20" fill="var(--block-pink)"/><rect x="24" y="120" width="210" height="22" rx="11" fill="var(--surface-raised)" opacity="0.8"/></g>
  <g transform="translate(340 60)"><rect width="180" height="240" rx="20" fill="var(--surface-sunk)"/>${[0, 1, 2].map((i) => `<rect x="18" y="${24 + i * 52}" width="144" height="38" rx="12" fill="var(--surface-raised)"/><rect x="30" y="${36 + i * 52}" width="${70 - i * 14}" height="12" rx="6" fill="var(--ink)" opacity="0.35"/>`).join('')}<rect x="18" y="186" width="144" height="34" rx="17" fill="var(--accent)"/></g>
  <path d="M300 150 C 312 146, 318 144, 330 146" stroke="var(--accent)" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M322 136 L333 146 L321 156" stroke="var(--accent)" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`, label);

export const visualScreen = (label) => frame(`<svg viewBox="0 0 560 360" role="img" aria-label="Schéma d'un écran de bar alimenté par le même CMS que le site">
  <rect width="560" height="360" fill="var(--surface-raised)"/>
  <rect x="60" y="40" width="300" height="190" rx="18" fill="var(--ink)"/>
  <rect x="74" y="54" width="272" height="162" rx="10" fill="var(--block-pink)"/>
  ${[0, 1, 2, 3].map((i) => `<rect x="94" y="${80 + i * 30}" width="${150 - (i % 2) * 40}" height="12" rx="6" fill="var(--ink)" opacity="0.7"/><rect x="290" y="${80 + i * 30}" width="36" height="12" rx="6" fill="var(--ink)" opacity="0.45"/>`).join('')}
  <rect x="196" y="230" width="28" height="40" fill="var(--ink)"/><rect x="160" y="268" width="100" height="12" rx="6" fill="var(--ink)"/>
  <g transform="translate(392 70)"><rect width="120" height="210" rx="22" fill="var(--surface-sunk)"/><rect x="12" y="18" width="96" height="60" rx="12" fill="var(--block-pink)"/>${[0, 1, 2].map((i) => `<rect x="14" y="${96 + i * 26}" width="${80 - i * 12}" height="10" rx="5" fill="var(--ink)" opacity="0.35"/>`).join('')}</g>
  <path d="M362 150 H384" stroke="var(--accent)" stroke-width="4" stroke-dasharray="2 8" stroke-linecap="round"/>
</svg>`, label);

export const CASES = [
  { slug: 'plan-de-salle', color: 'block-sky', title: 'Refondre le plan de salle de la boutique en ligne', hook: 'Dans le cadre de la nouvelle boutique en ligne Welogin (V3), la refonte du plan de salle de la vente en ligne.', meta: 'Welogin', tags: ['React', 'Next.js', 'Konva'], visual: visualSeats },
  { slug: 'migration-php', color: 'block-forest', title: 'Faire passer un SaaS de PHP 7.2 à PHP 8.5', hook: 'Une migration client par client, sans grand soir, sur un logiciel utilisé par plus de 350 clients.', meta: 'Welogin', tags: ['PHP', 'Migration', 'Serveurs'], visual: visualBranches },
  { slug: 'cartes-cadeaux', color: 'block-lemon', title: 'Des cartes cadeaux, du comptoir à la boutique en ligne', hook: "Une branche ouverte depuis près d'un an, reprise, adaptée à la vente en ligne et livrée en production.", meta: 'Welogin', tags: ['Laravel', 'PHP', 'Front et back'], visual: visualGift },
  { slug: 'chez-dub', color: 'block-pink', title: 'Chez Dub! : le bar à bière qui gère ses écrans tout seul', hook: 'Un CMS sur mesure qui alimente à la fois le site du bar et ses écrans.', meta: 'Freelance', tags: ['Strapi', 'Vue.js', 'Next.js'], visual: visualScreen },
];

export const caseCard = (c) => `<a class="cc-case" href="projet.html" style="--case:var(--${c.color})" data-reveal>
  ${c.visual()}
  <span class="cc-case-body">
    <span class="small">${c.meta}</span>
    <span class="h3">${c.title}</span>
    <span class="case-hook">${c.hook}</span>
    <ul class="cc-tags case-tags">${c.tags.map((t) => `<li class="cc-tag">${t}</li>`).join('')}</ul>
  </span>
</a>`;

export const proofs = () => `<section class="velvet" aria-label="En bref">
  <div class="wrap">
    <ul class="proofs">
      <li><span class="stat">2015</span><span>Dans le web depuis</span></li>
      <li><span class="stat">350+</span><span>Clients sur le SaaS que je développe</span></li>
      <li><span class="stat">FR · EN</span><span>2 ans en Nouvelle-Zélande</span></li>
      <li><span class="stat stat--word">Du code au portique</span><span>Jusqu'au portique installé chez le client</span></li>
    </ul>
  </div>
</section>`;

export const OFFERS = [
  { color: 'block-pink', title: 'Un site qui vend', who: 'Commerces, artisans, bars, restaurants', get: 'Un site vitrine, avec vente en ligne si besoin, que vous mettez à jour vous-même.', ex: 'Chez Dub!' },
  { color: 'block-lemon', title: 'Des outils sur mesure pour votre commerce', who: 'Commerces avec un besoin précis', get: 'Écrans d\'affichage, back-office, outils de caisse ou de stock, construits autour de votre façon de travailler.', ex: 'Les écrans de Chez Dub!, les outils du magasin de mes parents' },
  { color: 'block-forest', title: 'Reprendre et moderniser votre application', who: 'PME et startups', get: 'Une application vieillissante modernisée par étapes, sans tout réécrire d\'un coup.', ex: 'La migration de PHP 7.2 à 8.5, la reprise des cartes cadeaux' },
];

export const offerCard = (o) => `<article class="offer" data-reveal>
  <span class="offer-dot" style="background:var(--${o.color})" aria-hidden="true"></span>
  <h3 class="h3">${o.title}</h3>
  <dl>
    <div><dt>Pour qui</dt><dd>${o.who}</dd></div>
    <div><dt>Ce que vous obtenez</dt><dd>${o.get}</dd></div>
    <div><dt>Exemple</dt><dd>${o.ex}</dd></div>
  </dl>
</article>`;

export const STEPS = [
  ['Cadrer le besoin avec les métiers', "Je commence par les personnes qui utiliseront l'outil et par ce qu'elles font aujourd'hui. J'aime partir d'un besoin encore flou et l'aider à prendre forme."],
  ['Spécifier', "Avant d'écrire du code, j'écris ce qu'on va construire : le périmètre, les limites, le résultat attendu. C'est la base sur laquelle on se met d'accord, et celle que je donne à l'IA."],
  ["Construire, avec l'IA sous contrôle", "J'utilise l'IA au quotidien depuis 2024. J'ai essayé, entre autres, Gemini, Mistral, Grok, Mammouth AI, Qwen Code, Claude Code, Codex, OpenCode et Pi, et je m'appuie sur n8n pour des automatisations, dont un bot Telegram. Elle m'aide à comprendre du code historique, à préparer des migrations, à écrire tests et documentation, et à prototyper vite. Avant de la laisser écrire, je lui donne la spécification de l'étape précédente. L'architecture et les choix structurants restent les miens, et des tests automatisés vérifient le reste. Je livre plus vite, avec le même niveau d'exigence."],
  ['Livrer et transmettre', "Je mets en production et je laisse de quoi s'en servir sans moi. Chez Dub!, par exemple, le bar gère ses contenus seul depuis la mise en ligne."],
];

export const steps = () => `<ol class="steps">
${STEPS.map(([t, p]) => `  <li data-reveal><h3 class="h3">${t}</h3><p>${p}</p></li>`).join('\n')}
</ol>`;

export const LABO = [
  ['Les Apprentis Agris', "Le kit pédagogique des métiers de l'agriculture. Mission en équipe, avec un designer intégrateur et un chef de projet : plugin WordPress sur mesure, recherche à facettes, droits par profil.", 'Voir le site', 'https://apprentisagris.demainjeseraipaysan.fr'],
  ['Kindred', "Un arbre généalogique familial privé, reconstitué à partir d'exports GEDCOM éparpillés sur plusieurs sites. SolidJS, Supabase, Resend.", 'Projet privé : captures floutées', ''],
  ['Carnet de bord NZ', 'Le carnet de bord de mon voyage en Nouvelle-Zélande : calendrier, carte des étapes, photos, notes vocales, et mes courses qui remontent toutes seules depuis Coros. JavaScript sans framework, fonctions Netlify.', 'Lire le carnet', 'https://nz-journal.netlify.app'],
  ['Le magasin de mes parents', "Une caisse OSPOS et une boutique WooCommerce, forkées à partir de logiciels libres : installation, configuration, code et nouvelles fonctionnalités.", '', ''],
];

export const labo = () => `<div class="labo">
${LABO.map(([t, p, l, h]) => `  <article class="lab" data-reveal><h3 class="h3">${t}</h3><p>${p}</p>${l ? (h ? `<a class="more" href="${h}">${l}</a>` : `<span class="more muted">${l}</span>`) : ''}</article>`).join('\n')}
</div>`;
