#!/usr/bin/env node
// Génère design/tokens.css et design/gallery.html depuis design/tokens.json et design/components/*.
// Usage : pnpm design:build   (aucune dépendance)
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const t = JSON.parse(readFileSync(join(root, 'tokens.json'), 'utf8'));

// ---- tokens.css ----
const ref = (v) => (/^\{(.+)\}$/.test(v) ? `var(--${v.slice(1, -1)})` : v);
const out = [`/* ${t.name} — generated from tokens.json */`, ':root, [data-theme="light"] {'];
for (const c of t.color.tokens) out.push(`  --${c.name}: ${ref(c.value)};`);
for (const s of t.shadow.tokens) out.push(`  --${s.name}: ${s.value};`);
out.push('}', ':root {');
for (const fam of ['spacing', 'radius', 'layout', 'duration']) for (const s of t[fam].tokens) out.push(`  --${s.name}: ${s.value};`);
for (const [k, v] of Object.entries(t.type.families)) out.push(`  --font-${k}: ${v};`);
out.push('}');
for (const g of t.type.groups) {
  for (const s of g.styles) {
    const p = [`font-family: var(--font-${s.family ?? g.family})`, `font-size: ${s.fontSize}`, `line-height: ${s.lineHeight}`, `font-weight: ${s.fontWeight}`];
    if (s.letterSpacing) p.push(`letter-spacing: ${s.letterSpacing}`);
    out.push(`.${s.name} { ${p.join('; ')}; }`);
  }
}
writeFileSync(join(root, 'tokens.css'), out.join('\n') + '\n');

// ---- gallery.html ----
const compDir = join(root, 'components');
const comps = readdirSync(compDir, { withFileTypes: true }).filter((d) => d.isDirectory() && existsSync(join(compDir, d.name, 'preview.html'))).map((d) => d.name).sort();
const sections = comps.map((name) => {
  const html = readFileSync(join(compDir, name, 'preview.html'), 'utf8').replaceAll('../../assets/', 'assets/');
  return `<section class="g-item" id="${name}">\n  <h2 class="g-title"><a href="components/${name}/README.md">${name}</a></h2>\n  <div class="g-frame">\n${html}  </div>\n</section>`;
});
const gallery = `<!doctype html>
<!-- Généré par design/scripts/build.mjs — ne pas modifier à la main. -->
<html lang="fr" data-theme="light">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${t.name} — composants</title>
<link rel="icon" href="assets/monogramme/cc-ondes.svg">
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="components/bundle.css">
<style>
  .g-wrap { max-width: var(--container); margin: 0 auto; padding: var(--space-12) var(--space-8); }
  .g-item { margin-bottom: var(--space-12); }
  .g-title { font: 600 12px/16px var(--font-sans); letter-spacing: .08em; text-transform: uppercase; color: var(--ink-muted); margin: 0 0 var(--space-3); }
  .g-title a { color: inherit; }
  .g-frame { border: 1px solid var(--line); border-radius: var(--radius-md); overflow: hidden; background: var(--surface); }
</style>
</head>
<body>
<main class="g-wrap">
  <h1 class="h1">${t.name}</h1>
  <p class="lead" style="color:var(--ink-muted)">Composants de référence. Règles : <a class="cc-link" href="README.md">README.md</a>.</p>
${sections.join('\n')}
</main>
</body>
</html>
`;
writeFileSync(join(root, 'gallery.html'), gallery);
console.log(`tokens.css + gallery.html (${comps.length} composants)`);
