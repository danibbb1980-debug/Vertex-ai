// Gera o HTML da página no build, para o conteúdo aparecer antes do JavaScript.
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
const { render } = await import('../dist-ssr/entry-server.js');
const html = readFileSync('dist/index.html', 'utf8').replace('<div id="root"></div>', `<div id="root">${render()}</div>`);
// CSS embutido no HTML: elimina a requisição que bloqueia a renderização.
const final = html.replace(/<link rel="stylesheet" crossorigin href="(\/assets\/[^"]+\.css)">/, (_, href) =>
  `<style>${readFileSync('dist' + href, 'utf8')}</style>`);
writeFileSync('dist/index.html', final);
rmSync('dist-ssr', { recursive: true, force: true });
console.log('prerender ok');
