// QA das capturas reais na home (Tecnologia e "3 telas"). Uso: `npm run dev:worker` e depois
//   node scripts/qa-vitrine.cjs <pasta-para-capturas>
const { chromium } = require('playwright')
const S = process.argv[2]
const BASE = 'http://localhost:8787/'
const ok = (c, m) => console.log(`${c ? 'OK  ' : 'FALHA'} ${m}`)

;(async () => {
  const b = await chromium.launch()
  for (const [w, h] of [[390, 844], [768, 1024], [1440, 900]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h } })
    await ctx.route(/facebook/, (r) => r.abort())
    const p = await ctx.newPage()
    const imgs = []
    p.on('request', (r) => { const m = r.url().match(/tropical-superfoods-(desktop|tablet|celular)\.webp/); if (m) imgs.push(m[1]) })
    const erros = []
    p.on('pageerror', (e) => erros.push(String(e)))
    await p.goto(BASE, { waitUntil: 'networkidle' })
    await p.evaluate(() => { window.__cls = 0; new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value }).observe({ type: 'layout-shift', buffered: true }) })
    // loading="lazy": o Chrome adianta imagens a ~1250-2500 px da tela; o que importa é não baixar tablet/celular
    ok(imgs.every((x) => x === 'desktop'), `${w}px: na primeira tela, no máximo a captura desktop (${imgs.join(',') || 'nenhuma'})`)

    // Seção A
    await p.$eval('#tecnologia .notebook', (e) => e.scrollIntoView({ block: 'center' })); await p.waitForTimeout(1600)
    const a = await p.$eval('.notebook__captura', (img) => {
      const r = img.getBoundingClientRect(); const t = img.parentElement.getBoundingClientRect()
      return { carregada: img.complete && img.naturalWidth > 0, dentro: r.left >= t.left - 1 && r.right <= t.right + 1 && r.top >= t.top - 1 && r.bottom <= t.bottom + 1, legenda: document.querySelector('.vitrine__legenda').textContent }
    })
    ok(a.carregada && a.dentro, `${w}px: notebook com a captura real, dentro da moldura`)
    ok(a.legenda.includes('Projeto real: Tropical Superfoods') && a.legenda.includes('Ver projetos'), `${w}px: legenda "${a.legenda}"`)
    await p.screenshot({ path: `${S}/vit-${w}-a.png` })

    // Seção B
    await p.$eval('.telas__palco', (e) => e.scrollIntoView({ block: 'center' })); await p.waitForTimeout(1200)
    ok(JSON.stringify([...new Set(imgs)]) === '["desktop"]', `${w}px: só a captura desktop baixada até aqui (${[...new Set(imgs)].join(',')})`)
    const dentro = () => p.$eval('.dispositivo__captura', (img) => { const r = img.getBoundingClientRect(); const t = img.closest('.dispositivo').getBoundingClientRect(); return img.complete && img.naturalWidth > 0 && r.left >= t.left - 1 && r.right <= t.right + 1 && r.bottom <= t.bottom + 1 })
    ok(await dentro(), `${w}px: desktop dentro da moldura`)
    await p.screenshot({ path: `${S}/vit-${w}-b-desktop.png` })
    for (const d of ['tablet', 'celular']) {
      await p.click(`.chip[data-d="${d}"]`); await p.waitForTimeout(1300)
      const leg = await p.$eval('.telas__legenda', (e) => e.textContent)
      ok((await dentro()) && leg === `Tropical Superfoods · ${d === 'tablet' ? 'Tablet' : 'Celular'}`, `${w}px: ${d} com a captura certa e rótulo "${leg}"`)
      await p.screenshot({ path: `${S}/vit-${w}-b-${d}.png` })
    }
    ok(imgs.filter((x) => x === 'tablet').length === 1 && imgs.filter((x) => x === 'celular').length === 1, `${w}px: tablet e celular baixados só ao escolher, uma vez cada`)
    // teclado
    await p.focus('.chip[data-d="celular"]'); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(900)
    ok((await p.$eval('.chip--ativo', (e) => e.dataset.d)) === 'desktop' && (await p.evaluate(() => document.activeElement.dataset.d)) === 'desktop', `${w}px: seta → do teclado troca para desktop e move o foco`)
    const ao = await p.$eval('.telas__ao-vivo', (a) => [a.href, a.target, a.rel].join(' '))
    ok(ao === 'https://tropical-superfoods-nicolasdev.vercel.app/ _blank noopener noreferrer', `${w}px: "Ver ao vivo" em nova aba`)
    ok((await p.evaluate(() => document.documentElement.scrollWidth)) === w, `${w}px: sem rolagem horizontal`)
    const cls = await p.evaluate(() => window.__cls)
    ok(cls < 0.02, `${w}px: CLS ${cls.toFixed(4)}`)
    ok(erros.length === 0, `${w}px: sem erros de JS`)
    await ctx.close()
  }

  // preload ao passar o mouse
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } })
  await ctx.route(/facebook/, (r) => r.abort())
  const p = await ctx.newPage()
  const imgs = []
  p.on('request', (r) => { const m = r.url().match(/tropical-superfoods-(desktop|tablet|celular)\.webp/); if (m) imgs.push(m[1]) })
  await p.goto(BASE); await p.waitForTimeout(500)
  await p.$eval('.telas__palco', (e) => e.scrollIntoView({ block: 'center' })); await p.waitForTimeout(800)
  await p.hover('.chip[data-d="tablet"]'); await p.waitForTimeout(500)
  ok(imgs.includes('tablet') && !imgs.includes('celular'), 'passar o mouse em "Tablet" pré-carrega só o tablet')
  await ctx.close()

  // movimento reduzido: troca sem morph
  const r = await b.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' })
  const q = await r.newPage()
  await q.goto(BASE); await q.$eval('.telas__palco', (e) => e.scrollIntoView({ block: 'center' })); await q.waitForTimeout(600)
  await q.click('.chip[data-d="celular"]')
  // sem morph = a moldura nunca fica distorcida por transform (tamanho medido = tamanho real);
  // a regra global de movimento reduzido só deixa uma transição curta de 150 ms
  let semMorph = true
  for (let t = 0; t < 6; t++) {
    await q.waitForTimeout(40)
    const [medido, real] = await q.$eval('.dispositivo', (e) => [e.getBoundingClientRect().width, parseFloat(getComputedStyle(e).width)])
    if (Math.abs(medido - real) > 2) semMorph = false
  }
  ok(semMorph, 'movimento reduzido: troca sem morph (sem transform na moldura)')
  await r.close()
  await b.close()
})()
