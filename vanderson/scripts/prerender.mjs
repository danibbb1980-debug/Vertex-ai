// Gera o HTML estático da página (melhor LCP e conteúdo visível sem JS).
import fs from 'node:fs';
const root = new URL('..', import.meta.url).pathname;
const { render } = await import(root + 'dist-ssr/entry-server.js');
const file = root + 'dist/index.html';
const html = fs.readFileSync(file, 'utf8').replace('<div id="root"></div>', `<div id="root">${render()}</div>`);
fs.writeFileSync(file, html);
fs.rmSync(root + 'dist-ssr', { recursive: true, force: true });
console.log('pré-renderizado');
