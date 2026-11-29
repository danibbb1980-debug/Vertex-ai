// Gera o HTML estático da página (melhor LCP e conteúdo legível sem JS).
import { readFileSync, writeFileSync, rmSync } from 'node:fs'
const { render } = await import('./dist-ssr/entry-server.js')
const arquivo = 'dist/index.html'
const html = readFileSync(arquivo, 'utf8').replace('<div id="root"></div>', `<div id="root">${render()}</div>`)
// CSS crítico inline: remove o bloqueio de renderização da folha de estilo
const css = html.match(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/)
const final = css
  ? html.replace(css[0], `<style>${readFileSync('dist' + css[1], 'utf8')}</style>`)
  : html
writeFileSync(arquivo, final)
rmSync('dist-ssr', { recursive: true, force: true })
console.log('prerender ok')
