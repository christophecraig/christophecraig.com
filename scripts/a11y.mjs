// Audit d'accessibilité du site construit (dist/) : axe-core, critères WCAG 2.2 A et AA
// (socle du RGAA 4), sur chaque page du sitemap, à 390px et à 1440px.
// Vérifie aussi que le mode sombre forcé de Chromium ne repeint pas le site (opt-out « only light »).
// Usage : pnpm build && pnpm test:a11y
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { join, extname } from 'node:path';
import { chromium } from 'playwright';
import { AxeBuilder } from '@axe-core/playwright';
import sharp from 'sharp';

// Exécutée dans la page : contraste WCAG de chaque sélecteur contre le premier fond plein de ses ancêtres.
function contrastCheck(selectors) {
  const rgb = (c) => { const m = c.match(/[\d.]+/g)?.map(Number) ?? [0, 0, 0, 0]; return { r: m[0], g: m[1], b: m[2], a: m[3] ?? 1 }; };
  const lin = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
  const lum = (c) => 0.2126 * lin(c.r) + 0.7152 * lin(c.g) + 0.0722 * lin(c.b);
  const over = (top, bottom) => ({ r: top.r * top.a + bottom.r * (1 - top.a), g: top.g * top.a + bottom.g * (1 - top.a), b: top.b * top.a + bottom.b * (1 - top.a), a: 1 });
  const out = [];
  for (const sel of selectors) {
    const el = document.querySelector(sel);
    if (!el || !el.textContent.trim()) continue;
    const cs = getComputedStyle(el);
    if (cs.visibility === 'hidden' || +cs.opacity === 0) continue;
    const layers = [];
    for (let n = el; n; n = n.parentElement) { const c = rgb(getComputedStyle(n).backgroundColor); if (c.a > 0) { layers.push(c); if (c.a === 1) break; } }
    let bg = { r: 255, g: 255, b: 255, a: 1 };
    for (const c of layers.reverse()) bg = over(c, bg);
    const fg = over(rgb(cs.color), bg);
    const [l1, l2] = [lum(fg), lum(bg)].sort((a, b) => b - a);
    const ratio = (l1 + 0.05) / (l2 + 0.05);
    const size = parseFloat(cs.fontSize), bold = +cs.fontWeight >= 700;
    const need = size >= 24 || (bold && size >= 18.66) ? 3 : 4.5;
    if (ratio < need) out.push({ target: [sel], failureSummary: `\n${ratio.toFixed(2)}:1 au lieu de ${need}:1 (texte ${cs.color} sur ${`rgb(${Math.round(bg.r)}, ${Math.round(bg.g)}, ${Math.round(bg.b)})`})` });
  }
  return out;
}

const DIST = new URL('../dist/', import.meta.url).pathname;
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif', '.woff2': 'font/woff2', '.woff': 'font/woff', '.xml': 'application/xml', '.json': 'application/json', '.pdf': 'application/pdf', '.ico': 'image/x-icon' };

const server = createServer(async (req, res) => {
  let p = join(DIST, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  try { if ((await stat(p)).isDirectory()) p = join(p, 'index.html'); } catch { /* 404 plus bas */ }
  try { const body = await readFile(p); res.writeHead(200, { 'content-type': TYPES[extname(p)] ?? 'application/octet-stream' }); res.end(body); }
  catch { res.writeHead(404); res.end('404'); }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const origin = `http://127.0.0.1:${server.address().port}`;

const sitemap = await readFile(join(DIST, 'sitemap-0.xml'), 'utf8');
const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
if (!paths.length) throw new Error('Sitemap vide : lancer pnpm build avant.');

let failures = 0;
const browser = await chromium.launch();
for (const width of [390, 1440]) {
  // Mouvement réduit : les apparitions (cc-reveal) sont visibles d'emblée, axe mesure le rendu final.
  const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
  for (const path of paths) {
    const page = await context.newPage();
    await page.goto(origin + path, { waitUntil: 'networkidle' });
    const { violations, incomplete } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    // axe ne tranche pas le contraste d'un texte posé sur un dégradé, une image ou sous un pseudo-élément :
    // on le recalcule contre la couleur de fond pleine la plus proche (textures et décors ignorés).
    const unsure = incomplete.find((v) => v.id === 'color-contrast')?.nodes.map((n) => n.target[0]) ?? [];
    const recheck = await page.evaluate(contrastCheck, unsure);
    if (recheck.length) violations.push({ id: 'color-contrast (recalculé)', impact: 'serious', help: 'Contraste insuffisant sur fond texturé ou en dégradé', nodes: recheck });
    for (const v of violations) {
      failures += v.nodes.length;
      console.error(`\n✗ ${path} @${width}px · ${v.id} (${v.impact}) : ${v.help}`);
      for (const n of v.nodes.slice(0, 8)) console.error(`    ${n.target.join(' ')}\n      ${n.failureSummary?.split('\n').slice(1).join(' ').trim()}`);
    }
    await page.close();
  }
  await context.close();
}
await browser.close();

// Mode sombre forcé (Chrome « Auto Dark ») : la page doit garder son fond crème.
const dark = await chromium.launch({ args: ['--enable-features=WebContentsForceDark'] });
const dpage = await dark.newPage({ colorScheme: 'dark' });
await dpage.goto(origin + paths[0], { waitUntil: 'networkidle' });
const bg = await dpage.screenshot({ clip: { x: 2, y: 300, width: 1, height: 1 } });
await dark.close();
const px = (await sharp(bg).raw().toBuffer()).subarray(0, 3);
if ((px[0] + px[1] + px[2]) / 3 < 128) { failures++; console.error(`\n✗ Mode sombre forcé : le fond de ${paths[0]} est repeint en sombre (rgb ${px.join(', ')}).`); }

server.close();
console.log(`\n${paths.length} pages × 2 largeurs auditées.`);
if (failures) { console.error(`${failures} problème(s) d'accessibilité.`); process.exit(1); }
console.log('Accessibilité : aucun problème détecté par axe (WCAG 2.2 A/AA).');
