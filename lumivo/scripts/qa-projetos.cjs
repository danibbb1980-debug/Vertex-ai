// QA da página /projetos/. Uso: `npm run dev:worker` em outro terminal e depois
//   node scripts/qa-projetos.cjs <pasta-para-capturas>
// fbevents.js é simulado (a rede pode não alcançar a Meta): cada evento vira um GET em facebook.com/tr.
const { chromium } = require('playwright')
const S = process.argv[2]
const BASE = 'http://localhost:8787'
const ok = (c, m) => console.log(`${c ? 'OK  ' : 'FALHA'} ${m}`)
const HOSTS_PROJETOS = /vercel\.app|dillioadvogados|diegosilvaadvocacia/
const FB = `(function(){var f=window.fbq,id=null;function enviar(ev,d){var q=new URLSearchParams({id:id,ev:ev});if(d)for(var k in d)q.set('cd['+k+']',d[k]);new Image().src='https://www.facebook.com/tr/?'+q}
f.callMethod=function(){var a=[].slice.call(arguments);if(a[0]==='init')id=a[1];else if(a[0]==='track'||a[0]==='trackCustom')enviar(a[1],a[2])};var fila=f.queue;f.queue=[];fila.forEach(function(a){f.callMethod.apply(null,a)})})();`

async function contexto(b, opts) {
  const ctx = await b.newContext(opts)
  const eventos = []
  const pedidosProjetos = []
  await ctx.route(/facebook\.(com|net)/, (r) => {
    const u = r.request().url()
    if (u.includes('fbevents')) return r.fulfill({ contentType: 'text/javascript', body: FB })
    if (u.includes('/tr')) eventos.push(Object.fromEntries(new URL(u).searchParams))
    r.fulfill({ status: 200, body: '' })
  })
  ctx.on('request', (r) => { if (HOSTS_PROJETOS.test(r.url())) pedidosProjetos.push(r.url()) })
  return { ctx, eventos, pedidosProjetos }
}

;(async () => {
  const b = await chromium.launch()
  const { ctx, eventos, pedidosProjetos } = await contexto(b, { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true })
  const p = await ctx.newPage()
  const erros = []
  p.on('console', (m) => { if (['error', 'warning'].includes(m.type())) erros.push(m.text()) })
  p.on('pageerror', (e) => erros.push(String(e)))

  await p.goto(BASE + '/projetos/', { waitUntil: 'networkidle' })
  await p.waitForTimeout(1200)
  await p.screenshot({ path: S + '/pj-390-0.png' })
  ok((await p.$$('iframe')).length === 0 && pedidosProjetos.length === 0, 'nenhum iframe nem pedido aos sites antes do toque')
  const cont = () => p.$eval('.pj-contador__atual', (e) => e.textContent)
  const total = await p.$$eval('.pj-carta', (c) => c.length)
  ok((await p.$eval('.pj-contador', (e) => e.textContent.replace(/\s+/g, ' ').trim())) === `01 / ${String(total).padStart(2, '0')}`, `contador usa o total real (${total})`)

  // CLS ao trocar de cartão
  await p.evaluate(() => { window.__cls = 0; new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value }).observe({ type: 'layout-shift', buffered: false }) })
  await p.click('.pj-nav__btn[data-dir="1"]'); await p.waitForTimeout(280)
  await p.screenshot({ path: S + '/pj-390-transicao.png' })
  await p.waitForTimeout(600)
  ok((await cont()) === '02' && (await p.$eval('.pj-nome', (e) => e.textContent)) === 'Ecomorada', 'seta "próximo" leva ao 02 Ecomorada')
  await p.screenshot({ path: S + '/pj-390-1.png' })

  // swipe (pointer events)
  await p.$eval('.pj-cartas', (e) => e.scrollIntoView({ block: 'center' })); await p.waitForTimeout(200)
  const box = await p.$eval('.pj-cartas', (e) => { const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 } })
  await p.mouse.move(box.x + 80, box.y); await p.mouse.down(); await p.mouse.move(box.x - 60, box.y, { steps: 6 }); await p.mouse.up()
  await p.waitForTimeout(800)
  ok((await cont()) === '03', 'swipe para a esquerda avança (03)')
  // teclado
  await p.focus('.pj-baralho'); await p.keyboard.press('ArrowLeft'); await p.waitForTimeout(800)
  ok((await cont()) === '02', 'seta do teclado volta (02)')
  ok((await p.$eval('#pj-anuncio', (e) => e.textContent)).startsWith('Projeto 2 de'), 'contador anunciado: "Projeto 2 de N"')
  const cls = await p.evaluate(() => window.__cls)
  ok(cls < 0.01, `sem CLS ao trocar de cartão (${cls.toFixed(4)})`)

  // abre Ecomorada com Enter no botão "Toque pra ver"
  await p.focus('.pj-ver'); await p.keyboard.press('Enter'); await p.waitForTimeout(250)
  ok(await p.$eval('.pj-folha', (d) => d.open), 'Enter em "Toque pra ver" abre a folha')
  ok(!(await p.$eval('.pj-carregando', (e) => e.hidden)) || (await p.$$('iframe')).length === 1, 'estado "Abrindo o site" exibido até o load')
  await p.screenshot({ path: S + '/pj-390-abrindo.png' })
  const attrs = await p.$eval('.pj-iframe', (f) => [f.getAttribute('loading'), f.referrerPolicy, f.getAttribute('sandbox'), f.title, f.src])
  console.log('     iframe:', attrs.join(' | '))
  ok(attrs[0] === 'lazy' && attrs[1] === 'no-referrer' && attrs[2] === 'allow-scripts allow-same-origin allow-forms allow-popups' && attrs[3].includes('Ecomorada'), 'atributos do iframe')
  ok(await p.evaluate(() => document.documentElement.classList.contains('travado')), 'rolagem do fundo travada')
  await p.waitForFunction(() => document.querySelector('.pj-carregando').hidden, null, { timeout: 15000 }).catch(() => {})
  ok(await p.$eval('.pj-carregando', (e) => e.hidden), '"Abrindo o site" some no evento load')
  await p.waitForTimeout(1500)
  await p.screenshot({ path: S + '/pj-390-folha.png' })
  // seletor segmentado
  ok(!(await p.$eval('.pj-seg', (e) => e.hidden)), 'Ecomorada mostra o seletor INÍCIO | KIT GARNET')
  await p.click('.pj-seg__btn:nth-child(2)'); await p.waitForTimeout(300)
  ok((await p.inputValue('.pj-barra__url')) === 'ecomorada-lancamento.vercel.app/kit-garnet' && (await p.$eval('.pj-iframe', (f) => f.src)).includes('kit-garnet'), 'Kit Garnet troca a URL do iframe e a barra de endereço')
  await p.waitForTimeout(3000)
  await p.screenshot({ path: S + '/pj-390-kit.png' })
  // ESC fecha, remove o iframe e devolve o foco
  await p.keyboard.press('Escape'); await p.waitForTimeout(400)
  ok(!(await p.$eval('.pj-folha', (d) => d.open)) && (await p.$$('iframe')).length === 0, 'ESC fecha e remove o iframe')
  ok((await p.evaluate(() => document.activeElement?.className)) === 'pj-ver', 'foco volta ao botão que abriu')
  ok(!(await p.evaluate(() => document.documentElement.classList.contains('travado'))), 'rolagem destravada')

  // site que bloqueia iframe: "Abrir site" desde o início
  const idxDiego = await p.$$eval('.pj-carta img', (is) => is.findIndex((i) => i.alt.includes('Diego')))
  while ((await cont()) !== String(idxDiego + 1).padStart(2, '0')) { await p.click('.pj-nav__btn[data-dir="1"]'); await p.waitForTimeout(700) }
  await p.click('.pj-carta[data-pos="0"] .pj-carta__btn'); await p.waitForTimeout(500)
  ok(!(await p.$eval('.pj-alternativa', (e) => e.hidden)) && (await p.$$('iframe')).length === 0, 'Diego Silva: sem iframe, botão "Abrir site" visível')
  ok((await p.$eval('.pj-alternativa__link', (a) => [a.href, a.target, a.rel].join(' '))) === 'https://diegosilvaadvocacia.adv.br/ _blank noopener noreferrer', '"Abrir site" em nova aba com noopener')
  await p.screenshot({ path: S + '/pj-390-bloqueado.png' })
  await p.click('.pj-fechar'); await p.waitForTimeout(400)
  ok(!(await p.$eval('.pj-folha', (d) => d.open)), 'botão X fecha')

  // Pixel
  const ver = eventos.filter((e) => e.ev === 'VerProjeto')
  ok(ver.length === 2 && ver[0]['cd[content_name]'] === 'ecomorada' && ver[1]['cd[content_name]'] === 'diego-silva-advocacia', `VerProjeto uma vez por abertura (${ver.map((e) => e['cd[content_name]']).join(', ')})`)
  ok(eventos.filter((e) => e.ev === 'PageView').length === 1, 'PageView uma vez')
  ok([...new Set(eventos.flatMap((e) => Object.keys(e)))].join(',') === 'id,ev,cd[content_name]' || eventos.every((e) => Object.keys(e).every((k) => ['id', 'ev', 'cd[content_name]'].includes(k))), 'eventos só com id, ev e content_name')
  console.log('     eventos:', eventos.map((e) => e.ev + (e['cd[content_name]'] ? `(${e['cd[content_name]']})` : '')).join(', '))
  const errosReais = erros.filter((e) => !/frame|X-Frame|ERR_|cloudflareinsights|cdn\.jsdelivr|cdnjs/.test(e))
  console.log('     console:', errosReais.length ? JSON.stringify(errosReais) : 'sem erros da página (avisos vindos dos sites dentro do iframe ignorados: ' + (erros.length - errosReais.length) + ')')
  await ctx.close()

  // 768 e 1440
  for (const [w, h] of [[768, 1024], [1440, 900]]) {
    const c = await contexto(b, { viewport: { width: w, height: h } })
    const q = await c.ctx.newPage()
    await q.goto(BASE + '/projetos/', { waitUntil: 'networkidle' }); await q.waitForTimeout(900)
    const sw = await q.evaluate(() => document.documentElement.scrollWidth)
    ok(sw === w, `${w}px sem rolagem horizontal`)
    await q.screenshot({ path: `${S}/pj-${w}-0.png` })
    await q.click('.pj-ver'); await q.waitForTimeout(4500)
    await q.screenshot({ path: `${S}/pj-${w}-folha.png` })
    await c.ctx.close()
  }

  // movimento reduzido
  const r = await contexto(b, { viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' })
  const q = await r.ctx.newPage()
  await q.goto(BASE + '/projetos/'); await q.waitForTimeout(600)
  const tr = await q.$$eval('.pj-carta', (cs) => cs.map((c) => getComputedStyle(c).transform))
  ok(tr.every((t) => t === 'none'), 'movimento reduzido: sem rotação 3D')
  ok((await q.$eval('.pj-seta path', (e) => getComputedStyle(e).animationName)) === 'none', 'movimento reduzido: seta sem animação')
  await r.ctx.close()
  await b.close()
})()
