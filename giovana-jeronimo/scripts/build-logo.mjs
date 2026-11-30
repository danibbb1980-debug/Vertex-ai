// Gera a logo recriada em vetor (texto convertido em curvas) a partir de src/brand/mark.json.
// Saída: public/brand/*.svg  (rode: npm run logo)
import fs from 'node:fs';
import opentype from 'opentype.js';

const root = new URL('..', import.meta.url).pathname;
const mark = JSON.parse(fs.readFileSync(root + 'src/brand/mark.json', 'utf8'));
const serif = opentype.loadSync(root + 'node_modules/@fontsource/newsreader/files/newsreader-latin-500-normal.woff');
const sans = opentype.loadSync(root + 'node_modules/@fontsource/hanken-grotesk/files/hanken-grotesk-latin-600-normal.woff');

const C = { lavanda: '#8B90D6', rosa: '#C98FB0', creme: '#F6F1EA', cacau: '#4A362E' };

function textPath(font, text, x, y, size, tracking = 0) {
  let d = '', cx = x; const scale = size / font.unitsPerEm; const glyphs = font.stringToGlyphs(text);
  glyphs.forEach((g, i) => {
    d += g.getPath(cx, y, size).toPathData(2);
    cx += g.advanceWidth * scale + tracking;
    if (glyphs[i + 1]) cx += font.getKerningValue(g, glyphs[i + 1]) * scale;
  });
  return { d, width: cx - x - tracking };
}

function markEls(colors, ox = 0, oy = 0, s = 1) {
  const els = mark.parts.map((p) => {
    if (p.cx != null) return `<circle cx="${p.cx}" cy="${p.cy}" r="${p.r}" fill="${colors[p.fill]}"/>`;
    if (p.fill) return `<path d="${p.d}" fill="${colors[p.fill]}"/>`;
    return `<path d="${p.d}" fill="none" stroke="${colors[p.stroke]}" stroke-width="${p.width}" stroke-linecap="round" stroke-linejoin="round"/>`;
  }).join('');
  return `<g transform="translate(${ox} ${oy}) scale(${s})">${els}</g>`;
}

function horizontal(variant) {
  const dark = variant === 'escuro';
  const colors = { ...C, creme: dark ? C.cacau : C.creme };
  const nome = textPath(serif, 'Giovana Jeronimo', 150, 78, 66);
  const prof = textPath(sans, 'FISIOTERAPEUTA', 153, 112, 17, 7.2);
  const reg = textPath(sans, 'CREFITO 3/341507-F', 153, 140, 15, 1.2);
  const w = Math.ceil(150 + Math.max(nome.width, prof.width) + 12);
  const nomeCor = dark ? '#E7B9D3' : '#B06F95';
  const profCor = dark ? '#B9BCEB' : '#6E73C4';
  const regCor = dark ? C.creme : C.cacau;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} 160" width="${w * 3}" height="480" role="img" aria-label="Giovana Jeronimo, Fisioterapeuta, CREFITO 3/341507-F">
${markEls(colors, 4, 20, 1.08)}
<path d="${nome.d}" fill="${nomeCor}"/>
<path d="${prof.d}" fill="${profCor}"/>
<path d="${reg.d}" fill="${regCor}"/>
</svg>`;
}

const out = root + 'public/brand/';
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(out + 'logo-giovana-jeronimo.svg', horizontal('claro'));
fs.writeFileSync(out + 'logo-giovana-jeronimo-fundo-escuro.svg', horizontal('escuro'));
fs.writeFileSync(out + 'simbolo.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="480" height="480">${markEls(C)}</svg>`);
fs.writeFileSync(root + 'public/favicon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -4 128 128"><rect x="-4" y="-4" width="128" height="128" rx="28" fill="#F6F1EA"/>${markEls(C)}</svg>`);
console.log('logo ok');
