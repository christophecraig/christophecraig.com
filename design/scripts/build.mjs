#!/usr/bin/env node
// Génère design/tokens.css et design/gallery.html depuis design/tokens.json et design/components/*.
// Usage : pnpm design:build   (aucune dépendance)
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const t = JSON.parse(readFileSync(join(root, 'tokens.json'), 'utf8'));
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const md = (s) => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>');

// ---- contrastes WCAG ----
const colors = Object.fromEntries(t.color.tokens.map((c) => [c.name, c.value]));
const lum = (hex) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const ratio = (a, b) => {
  const [x, y] = [lum(colors[a]), lum(colors[b])].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};

// ---- tokens.css ----
const out = [`/* ${t.name} ${t.version} · généré depuis tokens.json par scripts/build.mjs : ne pas modifier à la main */`, ':root {'];
for (const c of t.color.tokens) out.push(`  --${c.name}: ${c.value};`);
for (const fam of ['shadow', 'spacing', 'radius', 'layout', 'duration', 'easing']) for (const s of t[fam].tokens) out.push(`  --${s.name}: ${s.value};`);
for (const [k, v] of Object.entries(t.type.families)) out.push(`  --font-${k}: ${v};`);
out.push('}');
for (const g of t.type.groups) {
  for (const s of g.styles) {
    const p = [`font-family: var(--font-${s.family ?? g.family})`, `font-size: ${s.fontSize}`, `line-height: ${s.lineHeight}`, `font-weight: ${s.fontWeight}`];
    if (s.letterSpacing) p.push(`letter-spacing: ${s.letterSpacing}`);
    out.push(`.${s.name} { ${p.join('; ')}; }`);
  }
}
out.push('@media (prefers-reduced-motion: reduce) {', '  :root { --duration-fast: 0ms; --duration-base: 0ms; --duration-slow: 0ms; }', '}');
writeFileSync(join(root, 'tokens.css'), out.join('\n') + '\n');

// ---- gallery.html ----
const fontsUrl = 'https://fonts.googleapis.com/css2?' + [...t.type.candidates.map((c) => c.google), 'Nunito:wght@400..800', 'JetBrains+Mono:wght@400'].map((f) => 'family=' + f).join('&') + '&display=swap';

const swatches = t.color.tokens.map((c) => {
  const onDark = lum(c.value) < 0.2;
  return `<li class="g-swatch"><span class="g-chip" style="background:var(--${c.name});color:var(--${onDark ? 'ink-inverse' : 'ink'})">${esc(c.label)}</span><b>${c.name}</b><span class="small">${c.value}</span><span class="small g-usage">${md(c.usage)}</span></li>`;
}).join('\n');

const pairs = t.color.pairs.map(([fg, bg]) => {
  const r = ratio(fg, bg);
  const ok = fg.startsWith('line') || fg === 'focus' ? r >= 3 : r >= 4.5;
  return `<tr><td><span class="g-pair" style="background:var(--${bg});color:var(--${fg})">Aa</span></td><td class="g-pairname"><code>${fg}</code> <span>sur</span> <code>${bg}</code></td><td class="g-num">${r.toFixed(2)}:1</td><td>${ok ? 'AA' : '<strong>Échec</strong>'}</td></tr>`;
}).join('\n');

const candidates = t.type.candidates.map((c, i) => `<article class="g-font${i === 0 ? ' g-font--pick' : ''}" style="--f:${esc(c.family)};--w:${c.weight};--ls:${c.letterSpacing};${c.variation ? `--v:${esc(c.variation)}` : ''}">
  <p class="label g-font-name">${esc(c.name)}${i === 0 ? ' · retenue' : ' · écartée'}</p>
  <p class="g-font-hero">Je transforme le code que personne n'ose toucher en produit qui avance.</p>
  <p class="g-font-h2">Ce que je peux faire pour vous</p>
  <p class="g-font-stat">350+ <span>2015</span></p>
  <p class="small">${esc(c.verdict)}</p>
</article>`).join('\n');

const typeScale = t.type.groups.flatMap((g) => g.styles.map((s) => `<tr><td><code>.${s.name}</code><br><span class="small">${esc(s.fontSize)}</span></td><td><p class="${s.name} g-sample">${esc(s.sample)}</p><p class="small">${md(s.usage)}</p></td></tr>`)).join('\n');
const radii = t.radius.tokens.map((r) => `<li><span class="g-shape" style="border-radius:var(--${r.name})"></span><b>${r.name}</b><span class="small">${r.value} · ${md(r.usage)}</span></li>`).join('\n');
const shadows = t.shadow.tokens.map((s) => `<li><span class="g-shape g-shape--light" style="box-shadow:var(--${s.name})"></span><b>${s.name}</b><span class="small">${md(s.usage)}</span></li>`).join('\n');
const motion = [...t.duration.tokens, ...t.easing.tokens].map((m) => `<li><b>${m.name}</b> <code>${esc(m.value)}</code><br><span class="small">${md(m.usage)}</span></li>`).join('\n');

const compDir = join(root, 'components');
const comps = readdirSync(compDir, { withFileTypes: true }).filter((d) => d.isDirectory() && existsSync(join(compDir, d.name, 'preview.html'))).map((d) => d.name).sort();
const sections = comps.map((name) => {
  const html = readFileSync(join(compDir, name, 'preview.html'), 'utf8').replaceAll('../../assets/', 'assets/');
  return `<section class="g-item" id="${name}">\n  <h3 class="h3 g-title"><a href="components/${name}/README.md">${name}</a></h3>\n  <div class="g-frame">\n${html}  </div>\n</section>`;
});

const gallery = `<!doctype html>
<!-- Généré par design/scripts/build.mjs : ne pas modifier à la main. -->
<html lang="fr" data-theme="light">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Charte v2 Christophe Craig</title>
<meta name="color-scheme" content="light">
<link rel="icon" href="assets/monogramme/cc-bulle.svg">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${fontsUrl}">
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="components/bundle.css">
<style>
  /* VOICE  personnel et joyeux, sans perdre le sérieux d'un dev senior
     IDEA   une basket en velours côtelé : empeigne pastel, semelle crème, coutures
     PICTURE le monogramme bulle et les blocs pastel en grand dès l'ouverture
     COLOUR crème, blocs pastel, encre vert-noir, velours forêt + citron
     TYPE   Unbounded (titres, à valider) + Nunito
     LAYOUT bandes pleine largeur, contenu 1240px, une colonne sur mobile */
  html { color-scheme: light; background: var(--surface); }
  body { margin: 0; background: var(--surface); color: var(--ink); font: 400 18px/1.6 var(--font-sans); overflow-x: clip; }
  *, *::before, *::after { box-sizing: border-box; min-width: 0; }
  a { color: var(--accent); text-underline-offset: 3px; }
  :focus-visible { outline: 3px solid var(--focus); outline-offset: 2px; }
  code { font: 400 0.85em var(--font-mono); background: var(--surface-sunk); padding: 1px 6px; border-radius: 6px; overflow-wrap: anywhere; }
  .g-wrap { max-width: var(--container); margin: 0 auto; padding: 0 var(--space-8); }
  .g-band { padding: var(--space-24) 0; }
  .g-band + .g-band { padding-top: 0; }
  .g-head { background: var(--surface-deep); color: var(--ink-inverse); padding: var(--space-24) 0 var(--space-32); position: relative; background-image: repeating-linear-gradient(90deg, rgba(255,255,255,0.035) 0 3px, transparent 3px 9px); }
  .g-head .h1 { margin: 0 0 var(--space-4); max-width: 14ch; }
  .g-head .lead { max-width: 52ch; margin: 0; }
  .g-head a { color: var(--accent-inverse); }
  .g-hero { display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr); gap: var(--space-12); align-items: center; }
  .g-blobs { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--space-4); }
  .g-blobs span { aspect-ratio: 1; border-radius: var(--radius-xl); box-shadow: var(--shadow-bubble); }
  .g-blobs img { grid-column: 2; grid-row: 2; width: 100%; height: auto; border-radius: var(--radius-xl); box-shadow: var(--shadow-bubble); }
  .g-wave { display: block; width: 100%; height: 48px; margin-top: -47px; position: relative; }
  .g-h2 { margin: 0 0 var(--space-4); }
  .g-intro { max-width: var(--measure); color: var(--ink-muted); margin: 0 0 var(--space-12); }
  .g-swatches { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: var(--space-6); }
  .g-swatch { display: grid; gap: var(--space-1); }
  .g-chip { display: flex; align-items: flex-end; height: 120px; padding: var(--space-4); border-radius: var(--radius-lg); box-shadow: var(--shadow-bubble); font: 700 17px/1.2 var(--font-sans); }
  .g-swatch b { margin-top: var(--space-2); font: 700 15px/1.3 var(--font-mono); }
  .g-usage { color: var(--ink-muted); }
  .g-table-wrap { overflow-x: auto; margin-top: var(--space-12); background: var(--surface-raised); border-radius: var(--radius-lg); padding: var(--space-6); box-shadow: var(--shadow-md); }
  table { border-collapse: collapse; width: 100%; font-size: 16px; }
  td { padding: var(--space-2) var(--space-3); border-bottom: 1px solid var(--line); vertical-align: middle; }
  tr:last-child td { border-bottom: 0; }
  .g-num { text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; font-weight: 700; }
  .g-pair { display: inline-grid; place-items: center; width: 56px; height: 40px; border-radius: var(--radius-sm); font: 800 18px var(--font-sans); border: 1px solid var(--line); }
  .g-fonts { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--space-6); }
  .g-font { background: var(--surface-raised); border-radius: var(--radius-lg); padding: var(--space-8); box-shadow: var(--shadow-md); display: flex; flex-direction: column; gap: var(--space-4); }
  .g-font--pick { background: var(--block-lemon); box-shadow: var(--shadow-bubble); }
  .g-font p { margin: 0; }
  .g-font-name { font: 700 14px var(--font-sans); color: var(--ink-muted); }
  .g-font--pick .g-font-name { color: var(--ink); }
  .g-font-hero, .g-font-h2, .g-font-stat { font-family: var(--f); font-weight: var(--w); letter-spacing: var(--ls); font-variation-settings: var(--v, normal); line-height: 1.05; text-wrap: balance; }
  .g-font-hero { font-size: clamp(28px, 2.6vw, 38px); }
  .g-font-h2 { font-size: 24px; }
  .g-font-stat { font-size: 52px; }
  .g-font-stat span { color: var(--ink-muted); margin-left: var(--space-3); }
  .g-sample { margin: 0 0 var(--space-1); overflow-wrap: anywhere; }
  .g-shapes { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: var(--space-8); }
  .g-shapes li { display: grid; gap: var(--space-1); }
  .g-shape { display: block; height: 120px; background: var(--block-sky); margin-bottom: var(--space-3); }
  .g-shape--light { background: var(--surface-raised); border-radius: var(--radius-lg); }
  .g-motion { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: var(--space-12); align-items: start; }
  .g-motion ul { margin: 0; padding-left: var(--space-6); display: grid; gap: var(--space-3); }
  .g-demo { display: grid; gap: var(--space-6); }
  .g-item { margin-bottom: var(--space-12); }
  .g-title { margin: 0 0 var(--space-3); }
  .g-title a { color: inherit; }
  .g-frame { border-radius: var(--radius-xl); background: var(--surface-sunk); padding: var(--space-12) var(--space-8); }
  .g-mono { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: var(--space-12); align-items: center; }
  .g-mono > img { width: 160px; height: 160px; }
  .g-mono-sizes { display: flex; gap: var(--space-6); align-items: end; margin-top: var(--space-6); }
  .g-foot { background: var(--surface-deep); color: var(--ink-inverse); padding: var(--space-12) 0; }
  .g-foot a { color: var(--accent-inverse); }
  @media (max-width: 900px) { .g-fonts, .g-motion, .g-hero { grid-template-columns: minmax(0, 1fr); } }
  .g-pairname code { white-space: nowrap; }
  @media (max-width: 640px) { .g-table-wrap { padding: var(--space-4); } .g-pairname code { font-size: 12px; } .g-pairname span { display: block; font-size: 13px; color: var(--ink-muted); } .g-pair { width: 44px; } .g-scale tr, .g-scale td { display: block; } .g-scale td { border: 0; padding: var(--space-1) 0; } .g-scale tr { padding: var(--space-3) 0; border-bottom: 1px solid var(--line); } }
  @media (max-width: 640px) { .g-wrap { padding: 0 var(--space-4); } .g-band { padding: var(--space-16) 0; } .g-head { padding: var(--space-16) 0 var(--space-24); } .g-mono { grid-template-columns: minmax(0, 1fr); } .g-font { padding: var(--space-6); } }
</style>
</head>
<body>
<header class="g-head">
  <div class="g-wrap g-hero">
    <div>
      <p class="label" style="color:var(--accent-inverse)">Charte ${esc(t.version)} · validée</p>
      <h1 class="h1">Crème, pastel et velours.</h1>
      <p class="lead">La nouvelle charte de christophecraig.com : fond crème, blocs pastel, gros arrondis et animations à ressort. Règles complètes dans le <a href="README.md">README</a>.</p>
    </div>
    <div class="g-blobs" aria-hidden="true">
      <span style="background:var(--block-forest)"></span><span style="background:var(--block-sky)"></span><span style="background:var(--block-pink)"></span>
      <span style="background:var(--block-lilac)"></span><img src="assets/monogramme/cc-bulle.svg" alt=""><span style="background:var(--block-lemon)"></span>
    </div>
  </div>
</header>
<svg class="g-wave" viewBox="0 0 1440 48" preserveAspectRatio="none" aria-hidden="true"><path d="M0 24 C 120 0, 240 0, 360 24 S 600 48, 720 24 S 960 0, 1080 24 S 1320 48, 1440 24 V48 H0Z" fill="var(--surface)"/></svg>
<main>
<section class="g-band"><div class="g-wrap">
  <h2 class="h2 g-h2">Palette</h2>
  <p class="g-intro">Un fond crème, cinq blocs pastel qui portent chacun un projet, une encre vert-noir pour le texte. Le vert velours et le citron servent aux moments forts : pied de page, bande de preuves, actions.</p>
  <ul class="g-swatches">
${swatches}
  </ul>
  <div class="g-table-wrap"><table><tbody>
${pairs}
  </tbody></table></div>
</div></section>
<section class="g-band"><div class="g-wrap">
  <h2 class="h2 g-h2">Typographies comparées</h2>
  <p class="g-intro">Trois polices de titrage arrondies, toutes gratuites, sur le titre retenu pour le hero. Le texte courant est en Nunito, arrondi lui aussi, très lisible.</p>
  <div class="g-fonts">
${candidates}
  </div>
</div></section>
<section class="g-band"><div class="g-wrap">
  <h2 class="h2 g-h2">Échelle typographique</h2>
  <div class="g-table-wrap" style="margin-top:0"><table class="g-scale"><tbody>
${typeScale}
  </tbody></table></div>
</div></section>
<section class="g-band"><div class="g-wrap">
  <h2 class="h2 g-h2">Formes et ombres</h2>
  <p class="g-intro">Des arrondis généreux et des ombres douces, superposées et teintées de vert. Le relief « bulle » ajoute un reflet clair en haut et une ombre en bas.</p>
  <ul class="g-shapes">
${radii}
  </ul>
  <ul class="g-shapes" style="margin-top:var(--space-12)">
${shadows}
  </ul>
</div></section>
<section class="g-band"><div class="g-wrap g-motion">
  <div>
    <h2 class="h2 g-h2">Animations</h2>
    <p class="g-intro" style="margin-bottom:var(--space-6)">Pressez les cartes et les boutons : ils s'écrasent comme une bulle puis rebondissent. Les sections apparaissent avec un ressort. Tout s'arrête si le système demande moins d'animations.</p>
    <ul>
${motion}
    </ul>
  </div>
  <div class="g-demo">
    <a class="cc-case" href="#" style="--case:var(--block-pink)" onclick="return false"><span class="cc-case-media" aria-hidden="true" style="aspect-ratio:16/7"></span><span class="cc-case-body"><span class="h3">Pressez-moi</span><span class="small">Effet bulle : écrasement puis rebond.</span></span></a>
    <button class="cc-btn cc-btn--secondary" type="button" id="replay">Rejouer l'apparition</button>
    <div class="cc-reveal is-in" id="reveal-demo" style="background:var(--block-lilac);border-radius:var(--radius-xl);padding:var(--space-8)"><p class="h3" style="margin:0">J'arrive avec un ressort.</p></div>
  </div>
</div></section>
<section class="g-band"><div class="g-wrap">
  <h2 class="h2 g-h2">Monogramme</h2>
  <div class="g-mono">
    <img src="assets/monogramme/cc-bulle.svg" alt="Monogramme CC bulle">
    <div>
      <p class="g-intro" style="margin-bottom:0">Deux « c » épais et arrondis qui se chevauchent comme deux bulles, crème et citron sur le vert velours. C'est le logo et le favicon du site. Dans l'en-tête, il est toujours suivi du nom « Christophe Craig » en toutes lettres.</p>
      <div class="g-mono-sizes"><img src="assets/monogramme/cc-bulle.svg" alt="" width="64" height="64"><img src="assets/monogramme/cc-bulle.svg" alt="" width="32" height="32"><img src="assets/monogramme/cc-bulle.svg" alt="" width="16" height="16"></div>
    </div>
  </div>
</div></section>
<section class="g-band"><div class="g-wrap">
  <h2 class="h2 g-h2">Composants de base</h2>
  <p class="g-intro">Les premières briques. Les autres composants (en-tête, hero, pied de page…) arrivent avec les maquettes.</p>
${sections.join('\n')}
</div></section>
</main>
<footer class="g-foot"><div class="g-wrap"><p class="small" style="margin:0">Charte ${esc(t.version)} · générée par <code style="background:transparent;color:inherit">pnpm design:build</code> · <a href="CHANGELOG.md">Historique</a></p></div></footer>
<script>
{
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: 0.15 });
  document.querySelectorAll('.cc-reveal:not(.is-in)').forEach((el) => io.observe(el));
  const demo = document.getElementById('reveal-demo');
  document.getElementById('replay').addEventListener('click', () => { demo.classList.remove('is-in'); void demo.offsetWidth; requestAnimationFrame(() => demo.classList.add('is-in')); });
}
</script>
</body>
</html>
`;
writeFileSync(join(root, 'gallery.html'), gallery);
const bad = t.color.pairs.filter(([fg, bg]) => ratio(fg, bg) < (fg.startsWith('line') || fg === 'focus' ? 3 : 4.5));
console.log(`tokens.css + gallery.html (${comps.length} composants)` + (bad.length ? ` · CONTRASTE INSUFFISANT : ${bad.map((p) => p.join(' sur ')).join(', ')}` : ' · contrastes conformes'));
if (bad.length) process.exitCode = 1;
