// Typographie française : espace fine insécable avant ? ! ; : » et après «, pour éviter
// qu'un signe se retrouve seul en début de ligne. Appliquée au HTML généré des pages /fr/,
// dans le texte uniquement (jamais dans les balises, les scripts, les styles ni le code).
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const NNBSP = ' ';
const fixText = (t) => t.replace(/ ([?!;:»])/g, `${NNBSP}$1`).replace(/« /g, `«${NNBSP}`);

export function fixFrench(html) {
  return html.replace(/(<(script|style|pre|code|textarea)\b[\s\S]*?<\/\2>)|(<[^>]*>)|([^<]+)/g, (m, raw, _t, tag, text) => (text ? fixText(text) : m));
}

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (e.name.endsWith('.html')) yield p;
  }
}

export default function typoFr() {
  return {
    name: 'typo-fr',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = join(fileURLToPath(dir), 'fr');
        let n = 0;
        for await (const file of walk(root)) {
          const html = await readFile(file, 'utf8');
          const out = fixFrench(html);
          if (out !== html) { await writeFile(file, out); n++; }
        }
        logger.info(`espaces fines insécables ajoutées dans ${n} page(s)`);
      },
    },
  };
}
