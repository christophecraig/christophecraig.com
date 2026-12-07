// Images Open Graph (1200 × 630) générées au build, une par page (SPEC § 13).
// satori dessine la carte en SVG avec les polices du site, sharp la convertit en PNG.
// Couleurs lues dans design/tokens.json ; aucune valeur inventée. Chemins relatifs à la racine du dépôt (cwd du build).
import satori from 'satori';
import sharp from 'sharp';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createRequire } from 'node:module';
import tokens from '../../design/tokens.json';

const require = createRequire(import.meta.url);
const fontFile = (pkg: string, file: string) => readFileSync(require.resolve(`@fontsource/${pkg}/files/${file}`));
const fonts = [
  { name: 'Unbounded', data: fontFile('unbounded', 'unbounded-latin-700-normal.woff'), weight: 700 as const, style: 'normal' as const },
  { name: 'Nunito', data: fontFile('nunito', 'nunito-latin-700-normal.woff'), weight: 700 as const, style: 'normal' as const },
  { name: 'Nunito', data: fontFile('nunito', 'nunito-latin-800-normal.woff'), weight: 800 as const, style: 'normal' as const },
];
const color = (name: string) => tokens.color.tokens.find((t: { name: string }) => t.name === name)!.value;
const monogram = `data:image/svg+xml;base64,${readFileSync(join(process.cwd(), 'design/assets/monogramme/cc-bulle.svg')).toString('base64')}`;

type El = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, children?: unknown, extra: Record<string, unknown> = {}): El =>
  ({ type, props: { style, children, ...extra } });

export interface OgCard { eyebrow: string; title: string; color: string; scene?: string }

export async function ogPng({ eyebrow, title, color: block, scene }: OgCard): Promise<Buffer> {
  const sceneData = scene ? `data:image/jpeg;base64,${(await sharp(scene).resize(560).jpeg({ quality: 82 }).toBuffer()).toString('base64')}` : undefined;
  const titleSize = title.length > 70 ? 50 : title.length > 45 ? 58 : 68;
  const tree = h('div', { width: 1200, height: 630, boxSizing: 'border-box', display: 'flex', background: color('surface'), padding: 56, fontFamily: 'Nunito', color: color('ink') }, [
    h('div', { display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flex: 1, paddingRight: 40 }, [
      h('div', { display: 'flex', alignItems: 'center', gap: 16, fontSize: 28, fontWeight: 800 }, [
        h('img', { width: 56, height: 56, borderRadius: 18 }, undefined, { src: monogram, width: 56, height: 56 }),
        h('span', { fontFamily: 'Unbounded', fontWeight: 700, fontSize: 28, letterSpacing: -0.5 }, 'Christophe Craig'),
      ]),
      h('div', { display: 'flex', flexDirection: 'column', gap: 18 }, [
        h('div', { fontSize: 26, fontWeight: 800, color: color('ink-muted') }, eyebrow),
        h('div', { fontFamily: 'Unbounded', fontWeight: 700, fontSize: titleSize, lineHeight: 1.08, letterSpacing: -1.5 }, title),
      ]),
      h('div', { fontSize: 24, fontWeight: 700, color: color('accent') }, 'christophecraig.com'),
    ]),
    h('div', { width: 400, height: 518, display: 'flex', alignItems: 'center', justifyContent: sceneData ? 'flex-start' : 'center', background: color(block), borderRadius: 48, overflow: 'hidden' },
      sceneData
        ? h('img', { width: 560, height: 350, marginLeft: 48, borderRadius: 16 }, undefined, { src: sceneData, width: 560, height: 350 })
        : h('img', { width: 180, height: 180, borderRadius: 56 }, undefined, { src: monogram, width: 180, height: 180 })),
  ]);
  const svg = await satori(tree as never, { width: 1200, height: 630, fonts });
  return sharp(Buffer.from(svg)).png({ compressionLevel: 9, palette: false }).toBuffer();
}
