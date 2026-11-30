// Injeta o HTML estático do app em dist/index.html (melhora FCP/LCP e leitura sem JS).
import fs from 'node:fs';
const root = new URL('..', import.meta.url).pathname;
const { render } = await import(root + 'dist-ssr/entry-server.js');
const file = root + 'dist/index.html';
const html = fs.readFileSync(file, 'utf8');
if (!html.includes('<div id="root"></div>')) throw new Error('marcador #root não encontrado');
let out = html.replace('<div id="root"></div>', `<div id="root">${render()}</div>`);
// CSS crítico: o CSS inteiro é pequeno (~8 KB gzip), então vai inline e deixa de bloquear a renderização.
out = out.replace(/<link rel="stylesheet" crossorigin href="(\/assets\/[^"]+\.css)">/, (_, href) => {
  const css = fs.readFileSync(root + 'dist' + href, 'utf8');
  return `<style>${css}</style>`;
});
fs.writeFileSync(file, out);
fs.rmSync(root + 'dist-ssr', { recursive: true, force: true });
console.log('prerender ok');
