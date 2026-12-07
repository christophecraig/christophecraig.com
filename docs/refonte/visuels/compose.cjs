const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
// Usage : RAW=/dossier/des/captures/brutes/ node docs/refonte/visuels/compose.cjs
// Le dossier RAW contient <slug>-ordinateur.png (1440 px @2x) et <slug>-mobile.png (390 px @3x).
const path = require('path');
const R = (process.env.RAW || path.join(require('os').tmpdir(), 'raw')).replace(/\/?$/, '/');
const repo = path.resolve(__dirname, '../../..') + '/';
const items = [['chez-dub', 'block-pink', 'chezdub.fr'], ['apprentis-agris', 'block-lilac', 'apprentisagris.demainjeseraipaysan.fr'], ['carnet-nz', 'block-lilac', 'nz-journal.netlify.app']];
(async () => {
  const b = await chromium.launch({ proxy: { server: process.env.HTTPS_PROXY } });
  const p = await b.newPage({ viewport: { width: 1200, height: 750 }, deviceScaleFactor: 2 });
  for (const [slug, c, url] of items) {
    const q = new URLSearchParams({ d: 'file://' + R + slug + '-ordinateur.png', m: 'file://' + R + slug + '-mobile.png', c, url });
    await p.goto('file://' + repo + 'docs/refonte/visuels/scene.html?' + q, { waitUntil: 'networkidle' });
    await p.evaluate(() => Promise.all([...document.images].map(i => i.decode())));
    const out = R + slug + '-scene.png';
    await p.screenshot({ path: out });
    for (const [src, dst] of [[out, `src/assets/projets/${slug}-scene.jpg`], [R + slug + '-ordinateur.png', `src/assets/captures/${slug}-ordinateur.jpg`], [R + slug + '-mobile.png', `src/assets/captures/${slug}-mobile.jpg`]])
      execFileSync('python3', ['-c', 'import sys;from PIL import Image;Image.open(sys.argv[1]).convert("RGB").save(sys.argv[2],quality=90,optimize=True,progressive=True)', src, repo + dst]);
    console.log(slug, 'ok');
  }
  await b.close();
})();
