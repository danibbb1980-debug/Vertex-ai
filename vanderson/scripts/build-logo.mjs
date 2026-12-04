// Gera o logo completo (monograma + nome em script convertido em curvas),
// o favicon e a imagem Open Graph. Rodar: npm run logo
import fs from 'node:fs';
import opentype from 'opentype.js';
import sharp from 'sharp';

const root = new URL('..', import.meta.url).pathname;
const read = (p) => fs.readFileSync(root + p);
const font = (p) => { const b = read(p); return opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength)); };
const script = font('node_modules/@fontsource/allura/files/allura-latin-400-normal.woff');
const sans = font('node_modules/@fontsource/hanken-grotesk/files/hanken-grotesk-latin-500-normal.woff');

function textPath(f, text, size, tracking = 0) {
  let x = 0; const parts = [];
  const glyphs = [...text].map((c) => f.charToGlyph(c));
  glyphs.forEach((g, i) => {
    parts.push(g.getPath(x, 0, size).toPathData(2));
    x += (g.advanceWidth / f.unitsPerEm) * size + tracking;
    if (i < glyphs.length - 1) x += (f.getKerningValue(g, glyphs[i + 1]) / f.unitsPerEm) * size;
  });
  return { d: parts.join(''), width: x - tracking };
}

const name = textPath(script, 'Vanderson Lopes', 120);
const sub = textPath(sans, 'NUTRICIONISTA CLÍNICO E ESPORTIVO', 22, 6.5);

const mono = read('brand/monograma.svg').toString();
const monoInner = mono.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');

// Composição: monograma centralizado em cima, nome, subtítulo
const W = Math.ceil(Math.max(name.width, sub.width) + 40);
const monoW = 300, monoH = 250;
const H = monoH + 150 + 50;
const nameY = monoH + 110, subY = nameY + 62;
const blue = '#6B9DB3', gold = '#A57A3A';
const full = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Vanderson Lopes, nutricionista clínico e esportivo">
<svg x="${(W - monoW) / 2}" y="0" width="${monoW}" height="${monoH}" viewBox="0 0 420 350">${monoInner}</svg>
<path fill="${blue}" transform="translate(${(W - name.width) / 2} ${nameY})" d="${name.d}"/>
<path fill="${gold}" transform="translate(${(W - sub.width) / 2} ${subY})" d="${sub.d}"/>
</svg>`;
fs.writeFileSync(root + 'brand/logo-completo.svg', full);

// Dados para o componente React
fs.writeFileSync(root + 'src/brand/wordmark.ts',
`// Gerado por scripts/build-logo.mjs (Allura e Hanken Grotesk convertidas em curvas)
export const nome = { d: ${JSON.stringify(name.d)}, width: ${name.width.toFixed(1)} };
export const subtitulo = { d: ${JSON.stringify(sub.d)}, width: ${sub.width.toFixed(1)} };
`);

// Favicon: só o monograma
fs.writeFileSync(root + 'public/favicon.svg', mono.replace('viewBox="0 0 420 350"', 'viewBox="0 -35 420 420"'));
await sharp(Buffer.from(mono.replace('viewBox="0 0 420 350"', 'viewBox="-20 -55 460 460"'))).resize(180, 180).flatten({ background: '#FAF7F2' }).png().toFile(root + 'public/apple-touch-icon.png');

// Open Graph 1200x630
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="#FAF7F2"/>
<g stroke="#B88A44" stroke-width="2">${Array.from({ length: 120 }, (_, i) => `<line x1="${i * 10 + 5}" y1="630" x2="${i * 10 + 5}" y2="${630 - (i % 10 === 0 ? 34 : i % 5 === 0 ? 22 : 12)}"/>`).join('')}</g>
<svg x="${(1200 - W * 0.82) / 2}" y="70" width="${W * 0.82}" height="${H * 0.82}" viewBox="0 0 ${W} ${H}">${full.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')}</svg>
</svg>`;
await sharp(Buffer.from(og)).png().toFile(root + 'public/og-image.png');
console.log('ok', W, H);
