// Gera a marca redesenhada (SVG vetorial), favicons, imagem OG e a foto otimizada.
// Uso: npm run assets
import opentype from 'opentype.js';
import sharp from 'sharp';
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';

const BORDO = '#4A1128';
const ROSA = '#9B4865';
const NUDE = '#CDB3A7';
const MARFIM = '#F8F2ED';

const fontDir = 'node_modules/@fontsource';
const serif = opentype.parse(readFileSync(`${fontDir}/newsreader/files/newsreader-latin-400-italic.woff`).buffer);
const sans = opentype.parse(readFileSync(`${fontDir}/hanken-grotesk/files/hanken-grotesk-latin-500-normal.woff`).buffer);

// Figura: cabeça, braço erguido, tronco em arco, perna dobrada, folhas e a coluna em pontos.
// Coordenadas num quadro de 600 x 800, redesenhadas a partir do logo de referência.
function figura(cor = BORDO, corDestaque = ROSA) {
  const pontos = [
    [292, 214, 6, 1], [281, 241, 8, 0], [270, 273, 12, 1], [264, 317, 16, 0], [272, 366, 16, 1],
    [291, 405, 13, 0], [315, 440, 11, 1], [339, 470, 9, 0], [358, 496, 7, 1], [375, 521, 5, 0],
  ];
  return `
  <circle cx="205" cy="120" r="47" fill="${cor}"/>
  <path d="M214 206 C262 132 340 70 444 26 C352 96 292 158 258 226 Z" fill="${cor}"/>
  <path d="M232 182 C162 232 140 334 186 432 C252 566 372 654 492 730 C392 642 300 548 246 444 C206 368 204 280 252 212 Z" fill="${cor}"/>
  <path d="M96 440 C140 418 194 428 226 462 C192 470 170 490 164 518 C176 568 222 600 288 618 C204 616 140 576 128 522 C120 486 112 462 96 440 Z" fill="${cor}"/>
  <path d="M38 380 C76 358 112 368 136 402 C96 414 62 404 38 380 Z" fill="${corDestaque}"/>
  <path d="M104 336 C140 346 162 372 162 408 C128 396 108 370 104 336 Z" fill="${corDestaque}"/>
  ${pontos.map(([x, y, r, alt]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${alt ? cor : corDestaque}"/>`).join('')}`;
}

function texto(font, str, x, y, size, opts = {}) {
  const p = font.getPath(str, x, y, size, { kerning: true, letterSpacing: opts.ls ?? 0, features: { liga: true } });
  return p.toPathData(2);
}
function largura(font, str, size, ls = 0) {
  return font.getAdvanceWidth(str, size, { kerning: true, letterSpacing: ls });
}

function logo({ tagline, cor = BORDO, corTag = '#7A5560', destaque = ROSA }) {
  const nomeSize = 300;
  const nome = 'Patrícia Fernandes';
  const wNome = largura(serif, nome, nomeSize);
  const curta = tagline.length < 16;
  const tagSize = curta ? 78 : 62;
  const ls = curta ? 0.6 : 0.32;
  const wTag = largura(sans, tagline, tagSize, ls);
  const xNome = 560;
  const largura_total = Math.ceil(xNome + Math.max(wNome, wTag) + 40);
  const xTag = xNome + (wNome - wTag) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${largura_total} 800" role="img" aria-labelledby="t">
<title id="t">Patrícia Fernandes</title>
<g>${figura(cor, destaque)}</g>
<path d="${texto(serif, nome, xNome, 470, nomeSize)}" fill="${cor}"/>
<path d="${texto(sans, tagline, xTag, 640, tagSize, { ls })}" fill="${corTag}"/>
</svg>`;
}

const marca = (cor = BORDO, destaque = ROSA) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="20 0 500 760" role="img" aria-label="Patrícia Fernandes"><g>${figura(cor, destaque)}</g></svg>`;

mkdirSync('public/marca', { recursive: true });
mkdirSync('public/fotos', { recursive: true });

// Marca redesenhada, fiel ao logo da clínica (inclui a frase do logo original).
writeFileSync('public/marca/logo-patricia-fernandes.svg', logo({ tagline: 'FISIOTERAPIA ESPECIALIZADA' }));
// Variante usada no site, sem a palavra pendente de confirmação.
writeFileSync('public/marca/logo-fisioclinica.svg', logo({ tagline: 'FISIOCLÍNICA' }));
writeFileSync('public/marca/logo-fisioclinica-claro.svg', logo({ tagline: 'FISIOCLÍNICA', cor: MARFIM, corTag: NUDE, destaque: '#D9A3B2' }));
writeFileSync('public/marca/simbolo.svg', marca());
writeFileSync('public/favicon.svg', marca());

// Favicon PNG / apple-touch: símbolo sobre marfim.
const simboloBuf = Buffer.from(marca());
for (const [nome, size, pad] of [['apple-touch-icon.png', 180, 22], ['favicon-32.png', 32, 2], ['icon-512.png', 512, 70]]) {
  const inner = await sharp(simboloBuf, { density: 400 }).resize(size - pad * 2, size - pad * 2, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: MARFIM } }).composite([{ input: inner, gravity: 'center' }]).png().toFile(`public/${nome}`);
}

// PNG da marca para pré-visualização e entrega.
await sharp(Buffer.from(readFileSync('public/marca/logo-patricia-fernandes.svg')), { density: 200 })
  .resize({ width: 2400 }).flatten({ background: NUDE }).png().toFile('public/marca/logo-patricia-fernandes.png');
await sharp(Buffer.from(readFileSync('public/marca/logo-fisioclinica.svg')), { density: 200 })
  .resize({ width: 2400 }).flatten({ background: MARFIM }).png().toFile('public/marca/logo-fisioclinica.png');

// Foto da Patrícia: recorte do print (área da imagem, sem a barra do celular).
const foto = sharp('referencias/foto-patricia-print.png').extract({ left: 0, top: 681, width: 1170, height: 1170 });
const fotoBuf = await foto.toBuffer();
// Retrato vertical centrado no rosto, para a seção "A clínica".
const retrato = sharp(fotoBuf).extract({ left: 175, top: 20, width: 810, height: 1080 });
const retratoBuf = await retrato.toBuffer();
for (const w of [480, 760]) {
  await sharp(retratoBuf).resize({ width: w }).avif({ quality: 55 }).toFile(`public/fotos/patricia-${w}.avif`);
  await sharp(retratoBuf).resize({ width: w }).webp({ quality: 78 }).toFile(`public/fotos/patricia-${w}.webp`);
}

// Imagem Open Graph 1200x630: marca + foto.
const ogFoto = await sharp(fotoBuf).resize(560, 630, { fit: 'cover', position: 'centre' }).toBuffer();
const ogLogo = await sharp(Buffer.from(logo({ tagline: 'FISIOCLÍNICA' })), { density: 150 }).resize({ width: 560 }).png().toBuffer();
const ogTexto = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="640" height="630">
<path d="${texto(sans, 'SÃO JOÃO DA BOA VISTA - SP', 40, 470, 22, { ls: 0.2 })}" fill="#5E4A4F"/>
<path d="${texto(serif, 'Fisioterapia e Pilates terapêutico', 40, 530, 34)}" fill="${BORDO}"/></svg>`);
await sharp({ create: { width: 1200, height: 630, channels: 3, background: MARFIM } })
  .composite([
    { input: ogFoto, left: 640, top: 0 },
    { input: ogLogo, left: 40, top: 150 },
    { input: ogTexto, left: 0, top: 0 },
  ])
  .jpeg({ quality: 82 }).toFile('public/og.jpg');

console.log('assets gerados');
