// Génère le CV en PDF au build (SPEC § 9 : pas de window.print()).
// Contenu : src/data/cv.ts. Couleurs : design/tokens.json. Polices : @fontsource (WOFF).
import PDFDocument from 'pdfkit';
import { createRequire } from 'node:module';
import tokens from '../../design/tokens.json';
import { cv } from '../data/cv';
import { MAIL, LINKEDIN, GITHUB, type Lang } from '../i18n/ui';

const require = createRequire(import.meta.url);
const font = (pkg: string, file: string) => require.resolve(`@fontsource/${pkg}/files/${file}`);
// La flèche n'existe pas dans le sous-ensemble latin de Nunito : tiret demi-cadratin pour les périodes.
const noArrow = (s: string) => s.replace(' → ', ' – ');
const color = (name: string) => tokens.color.tokens.find((t: { name: string }) => t.name === name)!.value;

export function cvPdf(lang: Lang): Promise<Buffer> {
  const c = cv[lang];
  const ink = color('ink'), muted = color('ink-muted'), accent = color('accent'), line = color('line'), lemon = color('block-lemon');
  const doc = new PDFDocument({
    size: 'A4', margins: { top: 46, bottom: 46, left: 50, right: 50 },
    info: { Title: `${c.name} · CV`, Author: c.name, Subject: c.headline },
    lang: lang === 'fr' ? 'fr-FR' : 'en-GB',
  });
  doc.registerFont('display', font('unbounded', 'unbounded-latin-700-normal.woff'));
  doc.registerFont('body', font('nunito', 'nunito-latin-400-normal.woff'));
  doc.registerFont('bold', font('nunito', 'nunito-latin-700-normal.woff'));
  doc.registerFont('black', font('nunito', 'nunito-latin-800-normal.woff'));

  const W = doc.page.width - 100;
  const chunks: Buffer[] = [];
  doc.on('data', (b: Buffer) => chunks.push(b));
  const done = new Promise<Buffer>((resolve) => doc.on('end', () => resolve(Buffer.concat(chunks))));

  const heading = (text: string) => {
    if (doc.y > doc.page.height - 120) doc.addPage();
    doc.moveDown(0.6).font('display').fontSize(12.5).fillColor(accent).text(text);
    doc.moveDown(0.3);
  };

  // En-tête
  doc.font('display').fontSize(24).fillColor(ink).text(c.name);
  doc.moveDown(0.15).font('black').fontSize(12.5).text(c.headline);
  doc.moveDown(0.2).font('body').fontSize(9.5).fillColor(muted).text(c.location);
  // Coordonnées cliquables (une zone de lien par segment).
  const contacts: [string, string][] = [
    [MAIL, `mailto:${MAIL}`],
    ['christophecraig.com', 'https://christophecraig.com'],
    [LINKEDIN.replace('https://www.', ''), LINKEDIN],
    [GITHUB.replace('https://', ''), GITHUB],
  ];
  contacts.forEach(([label, link], i) => {
    const last = i === contacts.length - 1;
    doc.text(label, { link, continued: !last });
    if (!last) doc.text(' · ', { link: null, continued: true });
  });

  // Profil, sur un aplat citron
  doc.moveDown(0.7);
  const pTop = doc.y;
  const pH = doc.font('body').fontSize(10.5).heightOfString(c.profile, { width: W - 24 }) + 18;
  doc.roundedRect(50, pTop, W, pH, 10).fill(lemon);
  doc.fillColor(ink).text(c.profile, 62, pTop + 9, { width: W - 24, lineGap: 1.5 });
  doc.x = 50; doc.y = pTop + pH;

  heading(c.labels.experience);
  c.jobs.forEach((j, i) => {
    if (doc.y > doc.page.height - 110) doc.addPage();
    if (i > 0) { doc.moveTo(50, doc.y).lineTo(50 + W, doc.y).lineWidth(0.6).strokeColor(line).stroke(); doc.moveDown(0.4); }
    doc.font('bold').fontSize(11).fillColor(ink).text(j.title, 50, doc.y, { width: W });
    doc.font('body').fontSize(9.5).fillColor(muted).text(noArrow(j.when));
    if (j.context) doc.moveDown(0.15).fontSize(9.5).text(j.context, { width: W });
    doc.moveDown(0.2);
    j.items.forEach((it) => {
      const y = doc.y;
      doc.font('body').fontSize(10).fillColor(ink).text('•', 54, y);
      doc.x = 66;
      if (it.lead) doc.font('bold').text(it.lead, 66, y, { continued: true, width: W - 16 }).font('body').text(it.text, { lineGap: 1 });
      else doc.text(it.text, 66, y, { width: W - 16, lineGap: 1 });
      doc.moveDown(0.15);
    });
    doc.x = 50;
    doc.moveDown(0.4);
  });

  heading(c.labels.skills);
  doc.font('body').fontSize(9.5).fillColor(muted).text(c.skillsIntro, 50, doc.y, { width: W });
  doc.moveDown(0.2);
  c.skills.forEach((g) => {
    doc.font('bold').fontSize(10).fillColor(ink).text(`${g.level}${lang === 'fr' ? ' : ' : ': '}`, { continued: true }).font('body').text(g.items.join(', '));
  });

  heading(c.labels.education);
  c.education.forEach((e) => {
    doc.font('bold').fontSize(10).fillColor(ink).text(e.title, 50, doc.y, { width: W });
    doc.font('body').fontSize(9.5).fillColor(muted).text(e.detail).moveDown(0.2);
  });

  heading(c.labels.languages);
  c.languages.forEach((l) => {
    doc.font('bold').fontSize(10).fillColor(ink).text(`${l.name}${lang === 'fr' ? ' : ' : ': '}`, 50, doc.y, { continued: true, width: W }).font('body').text(l.level);
  });

  doc.end();
  return done;
}
