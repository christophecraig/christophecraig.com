#!/usr/bin/env node
// Génère les maquettes HTML de docs/refonte/maquettes/. Usage : node docs/refonte/maquettes/_build.mjs
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { head, header, footer, wave, proofs, CASES, caseCard, OFFERS, offerCard, steps, labo, MAIL, visualSeats } from './_partials.mjs';

const dir = dirname(fileURLToPath(import.meta.url));
const write = (name, html) => writeFileSync(join(dir, name), html.trim() + '\n');

// Sections communes de l'accueil, après le hero
const homeBody = (stagger = false) => `
${proofs()}
<section class="section" aria-labelledby="t-projets">
  <div class="wrap">
    <div class="sh"><h2 class="h2" id="t-projets">Projets</h2><p>Quatre projets utilisés en production, racontés du côté de ceux qui s'en servent. <a href="projet.html">Tous les projets</a></p></div>
    <div class="cases${stagger ? ' cases--stagger' : ''}">
${CASES.map(caseCard).join('\n')}
    </div>
  </div>
</section>
<section class="section section--tight" aria-labelledby="t-offre">
  <div class="wrap">
    <div class="sh"><h2 class="h2" id="t-offre">Ce que je peux faire pour vous</h2><p>Sur devis. Créneaux limités, en parallèle de mon poste.</p></div>
    <div class="offers">
${OFFERS.map(offerCard).join('\n')}
    </div>
    <div class="offers-note"><p class="muted">Un besoin qui ne rentre dans aucune case ? Décrivez-le-moi quand même.</p><a class="cc-btn cc-btn--lemon" href="offre.html">Voir l'offre en détail</a></div>
  </div>
</section>
<section class="section section--tight" aria-labelledby="t-methode">
  <div class="wrap">
    <div class="sh"><h2 class="h2" id="t-methode">Ma façon de travailler</h2></div>
    ${steps()}
  </div>
</section>
<section class="section section--tight" aria-labelledby="t-labo">
  <div class="wrap">
    <div class="sh"><h2 class="h2" id="t-labo">Labo</h2><p>Des projets plus petits, en équipe ou pour moi, où j'essaie des choses.</p></div>
    ${labo()}
    <p class="note" style="margin-top:var(--space-12)">Notes récentes : section masquée tant que moins de 3 notes sont publiées.</p>
  </div>
</section>`;

// ---------- Accueil, piste A : « Affiche » ----------
const tangled = "le code que personne n'ose toucher".split(' ');
const cssA = `
.hero-a { padding: var(--space-16) 0 var(--space-24); }
.hero-a .eyebrow { font: 700 17px/1.4 var(--font-sans); color: var(--ink-muted); margin-bottom: var(--space-6); }
.hero-a h1 { max-width: 15ch; }
.hero-a .tw { display: inline-block; padding: 0 0.04em; transition: transform var(--duration-slow) var(--ease-spring); border-radius: 0.12em; }
.hero-a .tw { --hl: transparent; background: linear-gradient(transparent 30%, var(--hl) 30% 86%, transparent 86%); }
.hero-a .tangle .tw { --hl: var(--block-pink); }
.hero-a .tangle .tw:nth-child(3n+1) { --hl: var(--block-sky); }
.hero-a .tangle .tw:nth-child(3n+2) { --hl: var(--block-lemon); }
.hero-a .tangle .tw { transform: translate(var(--x), var(--y)) rotate(var(--r)); }
.hero-a .row { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: var(--space-12); align-items: end; margin-top: var(--space-12); }
.hero-a .lead { max-width: 54ch; }
.hero-a .ctas { display: flex; flex-wrap: wrap; gap: var(--space-4); margin-top: var(--space-8); }
.sticker { width: 168px; height: 168px; border-radius: 50%; background: var(--block-lilac); display: grid; place-items: center; box-shadow: var(--shadow-bubble); transform: rotate(-10deg); transition: transform var(--duration-slow) var(--ease-spring); }
.sticker:hover { transform: rotate(20deg) scale(1.05); }
.sticker svg { width: 100%; height: 100%; }
.sticker { position: relative; }
.sticker img { position: absolute; top: 50%; left: 50%; width: 64px; height: 64px; margin: -32px 0 0 -32px; border-radius: 20px; box-shadow: var(--shadow-sm); }

@media (max-width: 720px) { .hero-a .row { grid-template-columns: minmax(0, 1fr); } .sticker { width: 132px; height: 132px; justify-self: end; margin-top: calc(-1 * var(--space-8)); } .sticker img { width: 48px; height: 48px; margin: -24px 0 0 -24px; border-radius: 15px; } }
@media (prefers-reduced-motion: reduce) { .hero-a .tw, .sticker { transition: none; } .hero-a .tangle .tw { transform: none; } }
`;
const seeds = [[-4, 6, -5], [3, -8, 4], [-2, 5, 3], [5, -4, -6], [-6, 7, 4], [4, -6, -3]];
write('accueil-a.html', `${head('Accueil, piste A · Maquette', cssA)}
${header('', 'Accueil, piste A « Affiche »')}
<section class="hero-a" aria-labelledby="t-hero">
  <div class="wrap">
    <p class="eyebrow">Christophe Craig · Développeur full stack senior, orienté produit</p>
    <h1 class="display" id="t-hero">Je transforme <span class="tangle" id="tangle">${tangled.map((w, i) => `<span class="tw" style="--x:${seeds[i][0]}px;--y:${seeds[i][1]}px;--r:${seeds[i][2]}deg">${w}</span>`).join(' ')}</span> en produit qui avance.</h1>
    <div class="row">
      <div>
        <p class="lead">Depuis 2015, je conçois et modernise des applications web, de la billetterie utilisée par plus de 350 structures aux outils sur mesure de commerces de quartier. Basé à Tours, je travaille en français et en anglais.</p>
        <div class="ctas"><a class="cc-btn cc-btn--primary" href="mailto:${MAIL}">M'écrire</a><a class="cc-btn cc-btn--secondary" href="cv.html">Voir mon CV</a></div>
      </div>
      <div class="sticker" aria-hidden="true"><svg viewBox="0 0 200 200"><defs><path id="circ" d="M100 100 m-76 0 a76 76 0 1 1 152 0 a76 76 0 1 1 -152 0"/></defs><text font-family="Nunito, sans-serif" font-weight="800" font-size="18" fill="var(--ink)"><textPath href="#circ" textLength="470" lengthAdjust="spacing">Tours · français · english · Tours · français · english · </textPath></text></svg><img src="../../../design/assets/monogramme/cc-bulle.svg" alt=""></div>
    </div>
  </div>
</section>
${wave('surface-deep')}
${homeBody(false)}
${footer('surface')}
<script>
{
  // Interaction signature : les mots « en désordre » se remettent en place, puis se rebrouillent au survol.
  const t = document.getElementById('tangle');
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    setTimeout(() => t.classList.remove('tangle'), 900);
    t.addEventListener('pointerenter', () => t.classList.add('tangle'));
    t.addEventListener('pointerleave', () => t.classList.remove('tangle'));
  } else { t.classList.remove('tangle'); }
}
</script>
</body>
</html>`);

// ---------- Accueil, piste B : « Papier bulle » ----------
const cssB = `
.hero-b { padding: var(--space-12) 0 var(--space-24); }
.hero-b .grid { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); gap: var(--space-12); align-items: center; }
.hero-b .eyebrow { font: 700 17px/1.4 var(--font-sans); color: var(--ink-muted); margin-bottom: var(--space-6); }
.hero-b h1 { font-size: clamp(38px, 4.3vw, 62px); }
.hero-b .lead { margin-top: var(--space-6); max-width: 52ch; }
.hero-b .ctas { display: flex; flex-wrap: wrap; gap: var(--space-4); margin-top: var(--space-8); }
.wrap-sheet { background: var(--surface-deep); background-image: repeating-linear-gradient(90deg, rgba(255,255,255,0.035) 0 3px, transparent 3px 9px); border-radius: var(--radius-xl); padding: var(--space-8); box-shadow: var(--shadow-lg); color: var(--ink-inverse); }
.bubbles { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: var(--space-3); }
.bubble { aspect-ratio: 1; border: 0; padding: 0; border-radius: 50%; background: var(--c); cursor: pointer; box-shadow: inset 0 6px 0 rgba(255,255,255,0.55), inset 0 -6px 0 rgba(31,77,58,0.14), 0 4px 10px rgba(0,0,0,0.18); transition: transform var(--duration-base) var(--ease-spring), box-shadow var(--duration-base) var(--ease-out), opacity var(--duration-base) var(--ease-out); }
.bubble:hover { transform: scale(1.08); }
.bubble:active { transform: scale(0.86); transition-timing-function: var(--ease-squish); }
.bubble.popped { transform: scale(0.82); box-shadow: inset 0 3px 8px rgba(31,77,58,0.35); opacity: 0.55; cursor: default; }
.sheet-foot { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: var(--space-3); margin-top: var(--space-6); font: 700 16px/1.3 var(--font-sans); }
.sheet-foot button { border: 0; background: var(--block-lemon); color: var(--ink); font: 800 15px/1 var(--font-sans); border-radius: var(--radius-pill); padding: var(--space-3) var(--space-4); min-height: 44px; cursor: pointer; box-shadow: var(--shadow-bubble); }
.cases--stagger > :nth-child(even) { transform: translateY(var(--space-16)); }
.cases--stagger > :nth-child(even).cc-reveal:not(.is-in) { transform: translateY(calc(var(--space-16) + 32px)) scale(0.96); }
.cases--stagger { padding-bottom: var(--space-16); }
@media (max-width: 900px) { .hero-b .grid { grid-template-columns: minmax(0, 1fr); } }
@media (max-width: 720px) { .cases--stagger > :nth-child(even) { transform: none; } .cases--stagger { padding-bottom: 0; } .wrap-sheet { padding: var(--space-6); } }
@media (prefers-reduced-motion: reduce) { .bubble { transition: none; } .bubble:hover, .bubble:active { transform: none; } }
`;
const palette = ['block-sky', 'block-pink', 'block-lemon', 'block-lilac', 'block-forest'];
write('accueil-b.html', `${head('Accueil, piste B · Maquette', cssB)}
${header('', 'Accueil, piste B « Papier bulle »')}
<section class="hero-b" aria-labelledby="t-hero">
  <div class="wrap grid">
    <div>
      <p class="eyebrow">Christophe Craig · Développeur full stack senior, orienté produit</p>
      <h1 class="display" id="t-hero">Je transforme le code que personne n'ose toucher en produit qui avance.</h1>
      <p class="lead">Depuis 2015, je conçois et modernise des applications web, de la billetterie utilisée par plus de 350 structures aux outils sur mesure de commerces de quartier. Basé à Tours, je travaille en français et en anglais.</p>
      <div class="ctas"><a class="cc-btn cc-btn--primary" href="mailto:${MAIL}">M'écrire</a><a class="cc-btn cc-btn--secondary" href="cv.html">Voir mon CV</a></div>
    </div>
    <div class="wrap-sheet">
      <div class="bubbles" id="bubbles" role="group" aria-label="Papier bulle à éclater, purement décoratif">
${Array.from({ length: 36 }, (_, i) => `        <button class="bubble" type="button" tabindex="-1" aria-hidden="true" style="--c:var(--${palette[(i * 7 + Math.floor(i / 6)) % 5]})"></button>`).join('\n')}
      </div>
      <div class="sheet-foot"><span id="count">À éclater pendant que vous lisez.</span><button type="button" id="reset">Nouvelle feuille</button></div>
    </div>
  </div>
</section>
${wave('surface-deep')}
${homeBody(true)}
${footer('surface')}
<script>
{
  // Interaction signature : un papier bulle qu'on éclate, bulle par bulle.
  const grid = document.getElementById('bubbles');
  const count = document.getElementById('count');
  let n = 0;
  const label = () => { count.textContent = n === 0 ? 'À éclater pendant que vous lisez.' : n === 36 ? 'Feuille terminée. On en reparle ?' : n + (n > 1 ? ' bulles éclatées' : ' bulle éclatée'); };
  grid.addEventListener('click', (e) => { const b = e.target.closest('.bubble'); if (!b || b.classList.contains('popped')) return; b.classList.add('popped'); n++; label(); });
  document.getElementById('reset').addEventListener('click', () => { grid.querySelectorAll('.popped').forEach((b) => b.classList.remove('popped')); n = 0; label(); });
}
</script>
</body>
</html>`);

// ---------- Accueil, piste C : « Bulles en ordre » (fusion de A et B) ----------
const cssC = `
.hero-c { padding: var(--space-16) 0 var(--space-24); }
.hero-c .eyebrow { font: 700 17px/1.4 var(--font-sans); color: var(--ink-muted); margin-bottom: var(--space-6); }
.hero-c h1 { max-width: 15ch; line-height: 1.14; }
.hero-c .bw { display: inline-block; position: relative; padding: 0; margin: 0; border: 0; font: inherit; letter-spacing: inherit; color: inherit; background: transparent; border-radius: var(--radius-pill); cursor: default; transition: transform var(--duration-slow) var(--ease-spring), padding var(--duration-base) var(--ease-out), background-color var(--duration-base) var(--ease-out), box-shadow var(--duration-base) var(--ease-out); }
.hero-c .messy .bw { padding: 0 0.16em; background: var(--c); box-shadow: inset 0 0.06em 0 rgba(255,255,255,0.6), inset 0 -0.07em 0 rgba(31,77,58,0.12), 0 0.08em 0.2em rgba(31,77,58,0.16); transform: translate(var(--x), var(--y)) rotate(var(--r)); cursor: pointer; animation: float 3.2s var(--ease-out) infinite alternate; animation-delay: var(--d); }
.hero-c .messy .bw:hover { transform: translate(var(--x), var(--y)) rotate(var(--r)) scale(1.06); }
.hero-c .messy .bw.done { padding: 0; background: transparent; box-shadow: none; transform: none; animation: pop var(--duration-slow) var(--ease-squish); cursor: default; }
@keyframes float { to { translate: 0 -0.06em; } }
@keyframes pop { 0% { scale: 1.18; } 40% { scale: 0.92; } 100% { scale: 1; } }
.hero-c .tools { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-3) var(--space-4); margin-top: var(--space-6); min-height: 48px; font: 700 16px/1.3 var(--font-sans); color: var(--ink-muted); }
.hero-c .tools button { border: 0; background: var(--surface-raised); color: var(--ink); font: 800 15px/1 var(--font-sans); border-radius: var(--radius-pill); padding: var(--space-3) var(--space-4); min-height: 44px; cursor: pointer; box-shadow: inset 0 0 0 2px var(--line-strong), var(--shadow-sm); }
.hero-c .tools [hidden] { display: none; }
.hero-c .row { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: var(--space-12); align-items: end; margin-top: var(--space-8); }
.hero-c .lead { max-width: 54ch; }
.hero-c .ctas { display: flex; flex-wrap: wrap; gap: var(--space-4); margin-top: var(--space-8); }
.hero-c .sticker { position: relative; width: 168px; height: 168px; border-radius: 50%; background: var(--block-lilac); box-shadow: var(--shadow-bubble); transform: rotate(-10deg); }
.hero-c .sticker svg { width: 100%; height: 100%; display: block; }
.hero-c .sticker img { position: absolute; top: 50%; left: 50%; width: 64px; height: 64px; margin: -32px 0 0 -32px; border-radius: 20px; box-shadow: var(--shadow-sm); }
@media (max-width: 720px) { .hero-c .row { grid-template-columns: minmax(0, 1fr); } .hero-c .sticker { width: 132px; height: 132px; justify-self: end; margin-top: calc(-1 * var(--space-8)); } .hero-c .sticker img { width: 48px; height: 48px; margin: -24px 0 0 -24px; border-radius: 15px; } }
@media (prefers-reduced-motion: reduce) { .hero-c .bw { transition: none; animation: none !important; } .hero-c .messy .bw { transform: none; } }
`;
const cSeeds = [[-4, 6, -5, 'block-sky'], [3, -8, 4, 'block-lemon'], [-2, 5, 3, 'block-pink'], [5, -4, -6, 'block-lilac'], [-6, 7, 4, 'block-forest'], [4, -6, -3, 'block-sky']];
write('accueil-c.html', `${head('Accueil, piste C · Maquette', cssC)}
${header('', 'Accueil, piste C « Bulles en ordre » (fusion A + B)')}
<section class="hero-c" aria-labelledby="t-hero">
  <div class="wrap">
    <p class="eyebrow">Christophe Craig · Développeur full stack senior, orienté produit</p>
    <h1 class="display" id="t-hero">Je transforme <span class="messy" id="messy">${tangled.map((w, i) => `<button type="button" class="bw" tabindex="-1" style="--x:${cSeeds[i][0]}px;--y:${cSeeds[i][1]}px;--r:${cSeeds[i][2]}deg;--c:var(--${cSeeds[i][3]});--d:-${i * 0.4}s">${w}</button>`).join(' ')}</span> en produit qui avance.</h1>
    <div class="tools" aria-live="polite"><span id="hint">Touchez une bulle pour remettre le code en ordre.</span><button type="button" id="redo" hidden>Remettre le désordre</button></div>
    <div class="row">
      <div>
        <p class="lead">Depuis 2015, je conçois et modernise des applications web, de la billetterie utilisée par plus de 350 structures aux outils sur mesure de commerces de quartier. Basé à Tours, je travaille en français et en anglais.</p>
        <div class="ctas"><a class="cc-btn cc-btn--primary" href="mailto:${MAIL}">M'écrire</a><a class="cc-btn cc-btn--secondary" href="cv.html">Voir mon CV</a></div>
      </div>
      <div class="sticker" aria-hidden="true"><svg viewBox="0 0 200 200"><defs><path id="circ" d="M100 100 m-76 0 a76 76 0 1 1 152 0 a76 76 0 1 1 -152 0"/></defs><text font-family="Nunito, sans-serif" font-weight="800" font-size="18" fill="var(--ink)"><textPath href="#circ" textLength="470" lengthAdjust="spacing">Tours · français · english · Tours · français · english · </textPath></text></svg><img src="../../../design/assets/monogramme/cc-bulle.svg" alt=""></div>
    </div>
  </div>
</section>
${wave('surface-deep')}
${homeBody(false)}
${footer('surface')}
<script>
{
  // Interaction signature : les mots en bulles éclatent un à un et se remettent en ordre.
  const box = document.getElementById('messy');
  const words = [...box.querySelectorAll('.bw')];
  const hint = document.getElementById('hint');
  const redo = document.getElementById('redo');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let timers = [];
  const check = () => { if (words.every((w) => w.classList.contains('done'))) { hint.hidden = true; redo.hidden = false; } };
  const pop = (w) => { if (!w.classList.contains('done')) { w.classList.add('done'); check(); } };
  const auto = () => { timers.forEach(clearTimeout); timers = words.map((w, i) => setTimeout(() => pop(w), 2600 + i * 450)); };
  const unpop = () => { timers.forEach(clearTimeout); words.forEach((w) => w.classList.remove('done')); hint.hidden = false; redo.hidden = true; };
  const mess = () => { unpop(); auto(); };
  if (reduce) { box.classList.remove('messy'); hint.hidden = true; }
  else {
    box.addEventListener('click', (e) => { const w = e.target.closest('.bw'); if (w) pop(w); });
    redo.addEventListener('click', mess);
    // Au survol à la souris, les bulles reviennent ; elles se rangent quand la souris s'en va.
    box.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') unpop(); });
    box.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') { timers.forEach(clearTimeout); timers = words.map((w, i) => setTimeout(() => pop(w), 500 + i * 180)); } });
    const io = new IntersectionObserver((es) => { if (es[0].isIntersecting) { document.fonts.ready.then(auto); io.disconnect(); } });
    io.observe(box);
  }
}
</script>
</body>
</html>`);

// ---------- Étude de cas : plan de salle ----------
const cssCase = `
.case-hero { background: var(--block-sky); border-radius: 0 0 var(--radius-xl) var(--radius-xl); padding: var(--space-12) 0 var(--space-16); }
.case-hero .grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr); gap: var(--space-12); align-items: center; }
.case-hero .crumb { color: var(--ink); }
.case-hero .lead { margin-top: var(--space-6); max-width: 46ch; }
.case-hero .small { font-weight: 700; margin-bottom: var(--space-3); display: block; }
.case-body { padding: var(--space-24) 0; }
.case-body .kv { max-width: 1000px; }
.result { background: var(--surface-raised); border-radius: var(--radius-lg); padding: var(--space-8); box-shadow: var(--shadow-md); }
.video-slot { margin-top: var(--space-16); }
.video-slot .photo-slot { aspect-ratio: 16 / 9; }
.next { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: var(--space-8); align-items: center; background: var(--block-forest); border-radius: var(--radius-xl); padding: var(--space-8); color: var(--ink); text-decoration: none; box-shadow: var(--shadow-bubble); transition: transform var(--duration-base) var(--ease-spring); }
.next:hover { transform: translateY(-6px) rotate(-0.4deg); color: var(--ink); }
.next .h2 { margin-top: var(--space-2); }
@media (max-width: 900px) { .case-hero .grid, .next { grid-template-columns: minmax(0, 1fr); } }
@media (prefers-reduced-motion: reduce) { .next { transition: none; } .next:hover { transform: none; } }
`;
const php = CASES[1];
write('projet.html', `${head('Étude de cas · Maquette', cssCase)}
${header('projets', 'Étude de cas (plan de salle)')}
<section class="case-hero">
  <div class="wrap grid">
    <div>
      <a class="crumb" href="accueil-a.html">← Tous les projets</a>
      <span class="small">Welogin · Front-end · En production</span>
      <h1 class="h1">Refondre le plan de salle de la boutique en ligne</h1>
      <p class="lead">Dans le cadre de la nouvelle boutique en ligne Welogin (V3), la refonte du plan de salle de la vente en ligne.</p>
      <ul class="cc-tags meta"><li class="cc-tag">React</li><li class="cc-tag">Next.js</li><li class="cc-tag">Konva</li></ul>
    </div>
    ${visualSeats('Capture à venir : page publique d\'un client')}
  </div>
</section>
<section class="case-body">
  <div class="wrap">
    <div class="kv">
      <h2>Contexte</h2>
      <div class="prose" data-reveal><p>Welogin, édité par Log'in Informatique, est un logiciel de billetterie et de gestion pour le tourisme et la culture : plus de 350 clients, plus de 950 points de vente équipés, plus de 240 sites de vente en ligne. Welogin a développé une nouvelle version de sa boutique en ligne, la V3.</p></div>
      <h2>Le problème</h2>
      <div class="prose" data-reveal><p>Dans le cadre de cette nouvelle boutique, le plan de salle de la vente en ligne était à refaire : c'est là que le grand public choisit sa place et la réserve directement dans la boutique en ligne d'un client.</p></div>
      <h2>Ce que j'ai fait</h2>
      <div class="prose" data-reveal><p>J'ai fait la refonte du plan de salle pour la vente en ligne. J'ai conçu et développé le front en React et Next.js, avec un plan dessiné en canvas grâce à Konva.</p><p>J'ai choisi une interface optimiste, pour un retour instantané : la place passe en « réservée » dès le clic, sans aucun délai. Dans la plupart des cas, c'est exactement ce qui se passe, et le visiteur n'attend jamais. Si, plus rarement, quelqu'un d'autre a pris la place entre-temps, le plan se met à jour et le visiteur est prévenu. À ma connaissance, c'était une première dans l'entreprise.</p></div>
      <h2>Résultat</h2>
      <div class="result prose" data-reveal><p>Le nouveau plan de salle est en production dans la boutique V3, utilisé par le grand public sur la boutique en ligne d'un client. Chaque clic a un retour instantané, et le cas plus rare de la place déjà prise est traité proprement.</p></div>
      <h2>Stack</h2>
      <ul class="cc-tags"><li class="cc-tag">React</li><li class="cc-tag">Next.js</li><li class="cc-tag">Konva (canvas)</li><li class="cc-tag">API Laravel existante</li></ul>
    </div>
    <div class="video-slot" data-reveal><div class="photo-slot">Vidéo courte en boucle : sélection d'une place (à venir)</div></div>
  </div>
</section>
<section class="section section--tight">
  <div class="wrap">
    <a class="next" href="projet.html">
      <div><span class="small">Projet suivant</span><p class="h2">${php.title}</p></div>
      ${php.visual()}
    </a>
  </div>
</section>
${footer('surface')}
</body>
</html>`);

// ---------- Offre ----------
const cssOffre = `
.offre-hero { padding: var(--space-16) 0 var(--space-12); }
.offre-hero .h1 { max-width: 16ch; }
.offre-hero .lead { margin-top: var(--space-6); max-width: 56ch; }
.detail { display: grid; grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr); gap: var(--space-12); align-items: start; background: var(--c); border-radius: var(--radius-xl); padding: var(--space-12); box-shadow: var(--shadow-bubble); }
.detail + .detail { margin-top: var(--space-8); }
.detail .who { font: 800 15px/1.3 var(--font-sans); margin-top: var(--space-3); }
.detail .ex { margin-top: var(--space-6); background: var(--surface-raised); border-radius: var(--radius-md); padding: var(--space-4) var(--space-6); font-size: 16px; }
.detail .prose { font-size: 19px; }
.price { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: var(--space-8); }
.price > div { background: var(--surface-raised); border-radius: var(--radius-lg); padding: var(--space-8); box-shadow: var(--shadow-md); }
.price .h3 { margin-bottom: var(--space-3); }
.contact { background: var(--block-lemon); border-radius: var(--radius-xl); padding: var(--space-12); display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: var(--space-8); align-items: center; box-shadow: var(--shadow-bubble); }
.contact p { margin-top: var(--space-3); max-width: 52ch; }
@media (max-width: 900px) { .detail, .price, .contact { grid-template-columns: minmax(0, 1fr); } .detail, .contact { padding: var(--space-8); } }
@media (max-width: 640px) { .detail, .contact { padding: var(--space-6); border-radius: var(--radius-lg); } }
`;
const details = [
  ['block-pink', 'Un site qui vend', 'Pour les commerces, artisans, bars et restaurants', "Un site qui présente votre activité, avec de la vente en ligne si vous en avez besoin. Vous le mettez à jour vous-même, sans m'appeler pour changer un horaire.", 'Exemple : <a href="https://chezdub.fr">Chez Dub!</a>, dont le site est alimenté par un CMS que le bar gère seul.'],
  ['block-lemon', 'Des outils sur mesure pour votre commerce', "Pour les commerces qui ont un besoin précis qu'aucun logiciel du marché ne couvre bien", "Écrans d'affichage, back-office, outils de caisse ou de stock : je pars de votre façon de travailler, pas l'inverse.", 'Exemples : les écrans du bar Chez Dub!, et les outils du magasin de mes parents (caisse OSPOS et boutique WooCommerce, forkées à partir de logiciels libres).'],
  ['block-forest', 'Reprendre et moderniser votre application', 'Pour les PME et les startups qui ont une application ancienne, difficile à faire évoluer', "Je la reprends et je la modernise par étapes, sans arrêter ce qui fonctionne. Le code historique ne me fait pas peur : c'est même ce que je préfère.", 'Exemples : chez Welogin, la <a href="projet.html">migration de PHP 7.2 à 8.5</a> d\'un logiciel utilisé par plus de 350 clients, et la <a href="projet.html">reprise des cartes cadeaux</a>.'],
];
write('offre.html', `${head('Offre · Maquette', cssOffre)}
${header('offre', 'Offre')}
<section class="offre-hero">
  <div class="wrap">
    <h1 class="h1">Développeur web à Tours, pour vos sites et vos outils</h1>
    <p class="lead">Je prends quelques projets en freelance, le soir et le week-end, en parallèle de mon poste de développeur. Les créneaux sont limités : je préfère en faire peu et les mener jusqu'au bout.</p>
  </div>
</section>
<section class="section section--tight">
  <div class="wrap">
${details.map(([c, t, who, p, ex]) => `    <article class="detail" style="--c:var(--${c})" data-reveal>
      <div><h2 class="h2">${t}</h2><p class="who">${who}</p></div>
      <div><div class="prose"><p>${p}</p></div><p class="ex">${ex}</p></div>
    </article>`).join('\n')}
  </div>
</section>
<section class="section section--tight" aria-labelledby="t-methode">
  <div class="wrap">
    <div class="sh"><h2 class="h2" id="t-methode">Comment ça se passe</h2></div>
    ${steps()}
  </div>
</section>
<section class="section section--tight">
  <div class="wrap price">
    <div data-reveal><h2 class="h3">Tarifs</h2><p>Sur devis, après un premier échange pour comprendre votre besoin. Pas de forfait tout fait : chaque projet est chiffré pour ce qu'il est.</p></div>
    <div data-reveal><h2 class="h3">Disponibilité</h2><p>Créneaux limités, le soir et le week-end, en parallèle de mon poste. En français ou en anglais.</p></div>
  </div>
</section>
<section class="section section--tight">
  <div class="wrap">
    <div class="contact" data-reveal>
      <div><h2 class="h2">Parlez-moi de votre projet.</h2><p>Quelques lignes suffisent pour commencer : ce que vous avez aujourd'hui, ce que vous voudriez demain.</p></div>
      <a class="cc-btn cc-btn--primary" href="mailto:${MAIL}">M'écrire</a>
    </div>
  </div>
</section>
${footer('surface')}
</body>
</html>`);

// ---------- À propos ----------
const cssAbout = `
.about-hero { padding: var(--space-16) 0 var(--space-16); }
.about-hero .grid { display: grid; grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr); gap: var(--space-12); align-items: center; }
.about-hero .photo-slot { aspect-ratio: 4 / 5; border-radius: var(--radius-xl); box-shadow: var(--shadow-bubble); background: var(--block-lilac); color: var(--ink); }
.about-hero .lead { margin-top: var(--space-6); max-width: 50ch; }
.route { background: var(--block-sky); border-radius: var(--radius-xl); padding: var(--space-12); box-shadow: var(--shadow-bubble); }
.stops { list-style: none; margin: var(--space-8) 0 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: var(--space-6); position: relative; }
.stops::before { content: ""; position: absolute; left: 12px; right: 12px; top: 11px; height: 4px; border-radius: 2px; background: repeating-linear-gradient(90deg, var(--accent) 0 10px, transparent 10px 18px); }
.stops li { position: relative; padding-top: var(--space-12); }
.stops li::before { content: ""; position: absolute; top: 0; left: 0; width: 26px; height: 26px; border-radius: 50%; background: var(--surface-raised); box-shadow: inset 0 0 0 5px var(--accent); }
.stops .when { font: 700 15px/1.3 var(--font-sans); color: var(--ink-muted); }
.stops .h3 { margin: var(--space-1) 0 var(--space-2); font-size: 20px; }
.stops p { font-size: 16px; line-height: 1.5; }
.chapters { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: var(--space-8); }
.chapter { background: var(--surface-raised); border-radius: var(--radius-lg); padding: var(--space-8); box-shadow: var(--shadow-md); }
.chapter .h3 { margin-bottom: var(--space-3); }
.chapter--love { background: var(--block-lemon); box-shadow: var(--shadow-bubble); }
.run { background: var(--block-pink); border-radius: var(--radius-xl); padding: var(--space-12); display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.4fr); gap: var(--space-8); align-items: center; box-shadow: var(--shadow-bubble); }
.run-slots { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--space-4); }
.run-slots .photo-slot { aspect-ratio: 1; background: var(--surface-raised); font-size: 14px; }
@media (max-width: 900px) { .about-hero .grid, .run, .chapters { grid-template-columns: minmax(0, 1fr); } .stops { grid-template-columns: minmax(0, 1fr); } .stops::before { left: 11px; right: auto; top: 12px; bottom: 12px; width: 4px; height: auto; background: repeating-linear-gradient(180deg, var(--accent) 0 10px, transparent 10px 18px); } .stops li { padding: 0 0 0 var(--space-12); } .about-hero .photo-slot { max-width: 360px; } }
@media (max-width: 640px) { .route, .run { padding: var(--space-6); border-radius: var(--radius-lg); } .chapter { padding: var(--space-6); } }
`;
write('a-propos.html', `${head('À propos · Maquette', cssAbout)}
${header('a-propos', 'À propos')}
<section class="about-hero">
  <div class="wrap grid">
    <div class="photo-slot">Photo à venir<br>portrait.jpg, 4:5</div>
    <div>
      <h1 class="h1">Bonjour, je suis Christophe.</h1>
      <p class="lead">Je développe pour le web depuis 2015, et je vis à Tours. Aujourd'hui, je travaille chez Log'in Informatique sur Welogin, un logiciel de billetterie et de gestion pour le tourisme et la culture. En parallèle, je prends quelques projets en freelance.</p>
    </div>
  </div>
</section>
<section class="section section--tight">
  <div class="wrap">
    <div class="route" data-reveal>
      <h2 class="h2">De Tours à la Nouvelle-Zélande, et retour</h2>
      <ol class="stops">
        <li><span class="when">2015 → 2019</span><h3 class="h3">PMB Services</h3><p>Apprentissage en alternance au CESI : web concepteur, puis développeur.</p></li>
        <li><span class="when">2 ans</span><h3 class="h3">Nouvelle-Zélande</h3><p>Web Genius, marketing web pour les petites entreprises locales.</p></li>
        <li><span class="when">Depuis 2022</span><h3 class="h3">Log'in Informatique</h3><p>Welogin : incidents, refontes, intégrations complexes, grosses fonctionnalités.</p></li>
        <li><span class="when">Depuis 2025</span><h3 class="h3">Freelance</h3><p>Chez Dub!, Les Apprentis Agris, en parallèle du salariat.</p></li>
      </ol>
    </div>
  </div>
</section>
<section class="section section--tight">
  <div class="wrap chapters">
    <article class="chapter" data-reveal><h2 class="h3">D'abord le design, ensuite le code</h2><p>J'ai commencé en apprentissage chez PMB Services, en alternance au CESI. Les deux premières années, j'étais web concepteur : maquettes, intégration, et une interface de planning en Vue.js pour l'équipe de développement. Les deux suivantes, je suis passé développeur : PHP, MySQL, JavaScript, Node.js. De ce départ, j'ai gardé un œil pour le design et le soin de l'intégration.</p></article>
    <article class="chapter" data-reveal><h2 class="h3">Deux ans en Nouvelle-Zélande</h2><p>J'ai ensuite vécu deux ans en Nouvelle-Zélande. J'y ai travaillé chez Web Genius, une entreprise de marketing web pour les petites entreprises locales : CSS, JavaScript, retouche photo. Deux ans à vivre et à travailler en anglais : aujourd'hui, une réunion ou une spécification en anglais ne change rien à ma façon de travailler.</p></article>
    <article class="chapter" data-reveal><h2 class="h3">Welogin, depuis 2022</h2><p>De retour en France, j'ai rejoint Log'in Informatique. J'y interviens sur à peu près tout : les incidents et les serveurs, la refonte de code historique, les intégrations complexes (contrôle d'accès, paiement, facturation), les estimations et le cadrage, les grosses fonctionnalités. Je propose des choix techniques, et ils sont adoptés. Je suis aussi le référent des installations de contrôle d'accès chez les clients : des portiques et des tripodes, du code jusqu'au matériel.</p></article>
    <article class="chapter chapter--love" data-reveal><h2 class="h3">Ce que j'aime</h2><p>Reprendre du code que personne n'ose plus toucher, le comprendre, puis le faire avancer. Les migrations et les refontes, honnêtement, j'adore ça. J'aime aussi partir d'un besoin encore flou et poser les questions qui lui donnent forme.</p></article>
  </div>
</section>
<section class="section section--tight">
  <div class="wrap">
    <div class="run" data-reveal>
      <div><h2 class="h2">Quand je ne code pas, je cours</h2><p class="note" style="margin-top:var(--space-3);color:var(--ink)">Courses, chronos et photos à venir. Source des données à décider à l'étape 8 : Strava, Coros ou saisie manuelle.</p></div>
      <div class="run-slots"><div class="photo-slot">course-1.jpg</div><div class="photo-slot">course-2.jpg</div><div class="photo-slot">course-3.jpg</div></div>
    </div>
  </div>
</section>
${footer('surface')}
</body>
</html>`);

// ---------- CV ----------
const cssCv = `
.cv-top { padding: var(--space-16) 0 var(--space-8); display: flex; flex-wrap: wrap; justify-content: space-between; align-items: end; gap: var(--space-6); }
.sheet { background: var(--surface-raised); border-radius: var(--radius-xl); box-shadow: var(--shadow-lg); padding: var(--space-16); display: grid; grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr); gap: var(--space-12); }
.sheet h2 { font: 700 22px/1.2 var(--font-display); letter-spacing: -0.02em; margin-bottom: var(--space-6); }
.sheet h3 { font: 700 18px/1.3 var(--font-sans); }
.job + .job { margin-top: var(--space-8); padding-top: var(--space-8); border-top: 1px solid var(--line); }
.job .when { font: 600 15px/1.4 var(--font-sans); color: var(--ink-muted); margin: var(--space-1) 0 var(--space-3); }
.job ul { margin: var(--space-3) 0 0; padding-left: var(--space-6); display: grid; gap: var(--space-2); font-size: 16px; line-height: 1.55; }
.job .ctx { font-size: 16px; color: var(--ink-muted); }
.side > section + section { margin-top: var(--space-12); }
.side .chip-group + .chip-group { margin-top: var(--space-6); }
.side .lvl { font: 800 15px/1.3 var(--font-sans); margin-bottom: var(--space-2); }
.side .cc-tag { background: var(--surface-sunk); box-shadow: none; }
.side .intro-skill { font-size: 16px; color: var(--ink-muted); margin-bottom: var(--space-6); }
.side ul.plain { list-style: none; padding: 0; margin: 0; display: grid; gap: var(--space-3); font-size: 16px; }
.cv-id .h1 { margin-bottom: var(--space-2); }
.cv-id p { font: 700 19px/1.4 var(--font-sans); }
.cv-id .small { font-weight: 500; color: var(--ink-muted); margin-top: var(--space-2); }
.profile { grid-column: 1 / -1; background: var(--block-lemon); border-radius: var(--radius-lg); padding: var(--space-6) var(--space-8); font-size: 18px; }
@media (max-width: 900px) { .sheet { grid-template-columns: minmax(0, 1fr); padding: var(--space-8); } }
@media (max-width: 640px) { .sheet { padding: var(--space-6); border-radius: var(--radius-lg); } .profile { padding: var(--space-6); } }
`;
write('cv.html', `${head('CV · Maquette', cssCv)}
${header('cv', 'CV')}
<section class="wrap">
  <div class="cv-top">
    <div class="cv-id"><h1 class="h1">Christophe Craig</h1><p>Développeur full stack senior, orienté produit</p><p class="small">Tours, France · sur site ou à distance · <a href="mailto:${MAIL}">${MAIL}</a> · <a href="https://www.linkedin.com/in/christophecraig">LinkedIn</a> · <a href="https://github.com/christophecraig">GitHub</a></p></div>
    <a class="cc-btn cc-btn--primary" href="#">Télécharger le CV (PDF)</a>
  </div>
  <article class="sheet" data-reveal>
    <p class="profile">Dans le web depuis 2015. Je reprends des applications existantes et je les fais avancer : migrations, refontes, intégrations complexes. Je sais avancer sans spécifications, et je touche aussi au matériel, du code jusqu'au portique installé chez le client. Français natif, anglais courant après deux ans en Nouvelle-Zélande.</p>
    <div>
      <h2>Expérience</h2>
      <div class="job"><h3>Développeur web · Log'in Informatique, éditeur de Welogin</h3><p class="when">Mi-2022 → aujourd'hui</p><p class="ctx">Logiciel de billetterie et de gestion pour le tourisme et la culture : plus de 350 clients, plus de 950 points de vente équipés, plus de 240 sites de vente en ligne.</p>
        <ul>
          <li>Pilote la migration de PHP 7.2 vers PHP 8.5 d'un SaaS utilisé par plus de 350 clients : deux branches maintenues en parallèle, bascule progressive des clients en production.</li>
          <li>Refonte du plan de salle de la vente en ligne pour la nouvelle boutique (V3) : front conçu et développé en React, Next.js et Konva, utilisé par le grand public ; retour instantané au choix de place (interface optimiste).</li>
          <li>Repris une branche cartes cadeaux ouverte depuis près d'un an, adaptée à la vente en ligne et livrée en production ; logique déplacée vers le service de commandes en Laravel et scripts cron migrés : moins d'appels, traitements plus rapides.</li>
          <li>Conçu et développé la facturation électronique (Factur-X, Chorus Pro) dans un cadre réglementaire encore mouvant.</li>
          <li>Référent des installations de contrôle d'accès (portiques, tripodes) chez les clients, et du support associé.</li>
          <li>Intervient sur les incidents de production et les serveurs ; plusieurs dizaines de milliers de lignes de code mort supprimées ; migration de jQuery vers JavaScript natif.</li>
        </ul></div>
      <div class="job"><h3>Développeur web freelance · Auto-entrepreneur</h3><p class="when">Mi-2025 → aujourd'hui · en parallèle du salariat</p>
        <ul>
          <li><strong>Chez Dub!</strong> (bar à bière artisanale) : CMS sur mesure Strapi qui alimente le site public (Vue.js) et l'application des écrans du bar (Next.js) ; hébergement et infrastructure (VPS, Nginx, pm2). En production, utilisé tous les jours ; évolutions à la demande.</li>
          <li><strong>Les Apprentis Agris</strong> : mission en équipe avec un designer intégrateur et un chef de projet ; développement WordPress (plugin sur mesure, recherche à facettes, custom post types, droits par profil).</li>
        </ul></div>
      <div class="job"><h3>Développeur web · Web Genius, Nouvelle-Zélande</h3><p class="when">Début 2021 → mi-2022</p><ul><li>Marketing web pour les petites entreprises locales : CSS, JavaScript, retouche photo.</li></ul></div>
      <div class="job"><h3>Web concepteur puis développeur · PMB Services (apprentissage)</h3><p class="when">2015 → 2019</p><ul><li>2015-2017 : web concepteur. Maquettes, intégration ; introduction de Vue.js avec une interface de planning interne (disponibilités et tâches de l'équipe de développement).</li><li>2017-2019 : développeur. PHP, MySQL, JavaScript, Node.js.</li></ul></div>
    </div>
    <div class="side">
      <section><h2>Compétences</h2><p class="intro-skill">Je choisis la techno selon le projet et l'existant.</p>
        <div class="chip-group"><p class="lvl">Je maîtrise</p><ul class="cc-tags">${['PHP / Laravel', 'React / Next.js', 'Astro', 'Docker', 'Nginx', 'CI'].map((s) => `<li class="cc-tag">${s}</li>`).join('')}</ul></div>
        <div class="chip-group"><p class="lvl">J'utilise volontiers</p><ul class="cc-tags">${['TypeScript', 'SolidJS', 'Node.js', 'Elixir'].map((s) => `<li class="cc-tag">${s}</li>`).join('')}</ul></div>
        <div class="chip-group"><p class="lvl">J'explore</p><ul class="cc-tags">${['Go', 'Rust'].map((s) => `<li class="cc-tag">${s}</li>`).join('')}</ul></div>
        <div class="chip-group"><p class="lvl">Aussi pratiqué en entreprise</p><ul class="cc-tags">${['Symfony', 'Slim', 'CakePHP', 'MariaDB', 'GitLab CI', 'Rundeck / Ansible'].map((s) => `<li class="cc-tag">${s}</li>`).join('')}</ul></div>
      </section>
      <section><h2>Formation</h2><ul class="plain"><li><strong>Responsable en Ingénierie des Logiciels</strong><br>CESI Alternance · 2017-2019 · titre RNCP</li><li><strong>Web Concepteur</strong><br>CESI Alternance · 2015-2017 · titre RNCP</li></ul></section>
      <section><h2>Langues</h2><ul class="plain"><li><strong>Français</strong> : langue maternelle</li><li><strong>Anglais</strong> : courant (deux ans en Nouvelle-Zélande, dont un poste chez Web Genius)</li></ul></section>
    </div>
  </article>
</section>
<div style="height:var(--space-24)"></div>
${footer('surface')}
</body>
</html>`);

// ---------- Sommaire ----------
const pages = [
  ['accueil-a.html', 'Accueil, piste A « Affiche »', 'Titre géant ; « le code que personne n\'ose toucher » arrive en désordre et se remet en ordre (et se rebrouille au survol).', 'block-pink'],
  ['accueil-c.html', 'Accueil, piste C « Bulles en ordre »', 'Fusion de A et B, recommandée : les mots du titre sont des bulles en désordre ; touchées (ou toutes seules), elles éclatent et se remettent en ordre.', 'block-lemon'],
  ['accueil-b.html', 'Accueil, piste B « Papier bulle »', 'Titre plus sobre à gauche, une feuille de papier bulle à éclater à droite ; cartes de projets en quinconce.', 'block-sky'],
  ['projet.html', 'Étude de cas', 'Le plan de salle, sur son bloc ciel : contexte, problème, ce que j\'ai fait, résultat, stack.', 'block-forest'],
  ['offre.html', 'Offre', 'Les trois offres en détail, la méthode, les tarifs et le contact.', 'block-lemon'],
  ['a-propos.html', 'À propos', 'Le trajet Tours ↔ Nouvelle-Zélande, les chapitres du parcours, la course à pied.', 'block-lilac'],
  ['cv.html', 'CV', 'Le CV réécrit, sur une feuille, avec le bouton PDF.', 'block-pink'],
];
write('index.html', `${head('Maquettes de la refonte', `
.idx { padding: var(--space-16) 0 var(--space-24); }
.idx .lead { margin-top: var(--space-4); max-width: 60ch; }
.idx-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr)); gap: var(--space-6); margin-top: var(--space-12); }
.idx-card { display: grid; gap: var(--space-2); padding: var(--space-8); border-radius: var(--radius-lg); background: var(--c); color: var(--ink); text-decoration: none; box-shadow: var(--shadow-bubble); transition: transform var(--duration-base) var(--ease-spring); }
.idx-card:hover { transform: translateY(-6px) rotate(-0.6deg); color: var(--ink); }
.idx-card:active { transform: scale(0.97); }
`)}
<body>
<main class="idx" id="contenu">
  <div class="wrap">
    <img src="../../../design/assets/monogramme/cc-bulle.svg" alt="" width="72" height="72" style="border-radius:22px;box-shadow:var(--shadow-bubble)">
    <h1 class="h1" style="margin-top:var(--space-6)">Maquettes de la refonte</h1>
    <p class="lead">Étape 3. Deux pistes pour l'accueil ; les autres pages fonctionnent avec l'une comme avec l'autre. Textes en français (l'anglais arrive à l'intégration). Les visuels des projets sont des schémas provisoires, remplacés par les vraies captures à l'étape 4.</p>
    <div class="idx-grid">
${pages.map(([h, t, d, c]) => `      <a class="idx-card" href="${h}" style="--c:var(--${c})"><span class="h3">${t}</span><span>${d}</span></a>`).join('\n')}
    </div>
  </div>
</main>
</body>
</html>`);

console.log('maquettes générées');
