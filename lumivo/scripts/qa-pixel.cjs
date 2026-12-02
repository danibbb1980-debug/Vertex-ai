// QA do Pixel da Meta. Uso (com `npm run dev:worker` rodando em :8787):
//   node scripts/qa-pixel.cjs vazio   → build com META_PIXEL_ID vazio: nenhuma requisição à Meta
//   node scripts/qa-pixel.cjs teste   → build com ID de teste: conta PageView, Contact e Lead
// A rede deste ambiente não alcança a Meta: fbevents.js é substituído por um simulado que transmite
// cada evento como GET em facebook.com/tr (mesmo formato de parâmetros do Pixel real).
const { chromium } = require('playwright')
const MODO = process.argv[2]
const BASE = 'http://localhost:8787/'
const ok = (c, m) => console.log(`${c ? 'OK  ' : 'FALHA'} ${m}`)

const FBEVENTS_SIMULADO = `(function(){var f=window.fbq,id=null;
function enviar(ev,dados){var q=new URLSearchParams({id:id,ev:ev});if(dados)for(var k in dados)q.set('cd['+k+']',dados[k]);new Image().src='https://www.facebook.com/tr/?'+q}
f.callMethod=function(){var a=[].slice.call(arguments);if(a[0]==='init')id=a[1];else if(a[0]==='track'||a[0]==='trackCustom')enviar(a[1],a[2])};
var fila=f.queue;f.queue=[];fila.forEach(function(a){f.callMethod.apply(null,a)})})();`

;(async () => {
  const b = await chromium.launch()
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } })
  const meta = []
  const eventos = []
  const erros = []
  const pedidosLead = []
  await ctx.route(/facebook\.(com|net)/, (route) => {
    const u = route.request().url()
    meta.push(u)
    if (u.includes('fbevents.js')) return route.fulfill({ contentType: 'text/javascript', body: FBEVENTS_SIMULADO })
    if (u.includes('/tr')) {
      const q = new URL(u).searchParams
      eventos.push({ ev: q.get('ev'), t: Date.now(), params: Object.fromEntries(q) })
      return route.fulfill({ status: 200, contentType: 'image/gif', body: '' })
    }
    route.abort()
  })
  await ctx.route('https://wa.me/**', (r) => r.fulfill({ status: 200, contentType: 'text/html', body: '<html style="background:#08070A"></html>' }))
  const p = await ctx.newPage()
  p.on('console', (m) => { if (['error', 'warning'].includes(m.type())) erros.push(m.text()) })
  p.on('pageerror', (e) => erros.push(String(e)))
  p.on('response', (r) => { if (r.url().endsWith('/api/lead')) pedidosLead.push({ t: Date.now(), status: r.status(), corpo: JSON.parse(r.request().postData()) }) })

  await p.goto(BASE + '?utm_source=meta&utm_medium=cpc&utm_campaign=site&utm_content=teste1')
  await p.waitForTimeout(2500)

  if (MODO === 'vazio') {
    ok(meta.length === 0, `nenhuma requisição à Meta (${meta.length})`)
    ok((await p.evaluate(() => typeof window.fbq)) === 'undefined', 'fbq não existe')
    console.log('erros de console:', JSON.stringify(erros))
    await b.close()
    return
  }

  const conta = (ev) => eventos.filter((e) => e.ev === ev).length
  ok(conta('PageView') === 1, `PageView uma vez por página (${conta('PageView')})`)
  ok(meta.filter((u) => u.includes('fbevents.js')).length === 1, 'fbevents.js carregado uma vez')
  ok(await p.evaluate(() => sessionStorage.getItem('lumivo_utm') === JSON.stringify({ utm_source: 'meta', utm_medium: 'cpc', utm_campaign: 'site', utm_content: 'teste1' })), 'UTMs guardados na sessão')

  // CliqueRascunho: botão do hero e do cartão final, uma vez por clique
  for (const [sel, local] of [['.hero__acoes .botao', 'hero'], ['#contato .botao--primario', 'cta']]) {
    const antes = conta('CliqueRascunho')
    await p.click(sel); await p.waitForTimeout(1300)
    const ult = eventos.filter((e) => e.ev === 'CliqueRascunho').at(-1)
    ok(conta('CliqueRascunho') === antes + 1 && ult.params['cd[content_name]'] === local && !!(await p.$('.quiz')), `CliqueRascunho uma vez (${local}) e o formulário abriu`)
    await p.click('.quiz__fechar'); await p.waitForTimeout(500)
  }
  await p.click('.hamburguer'); await p.waitForTimeout(900)
  await p.click('.menu .botao--primario'); await p.waitForTimeout(1300)
  ok(eventos.at(-1).ev === 'CliqueRascunho' && eventos.at(-1).params['cd[content_name]'] === 'menu', 'CliqueRascunho pelo menu (menu)')
  await p.click('.quiz__fechar'); await p.waitForTimeout(500)

  // Contact: link do rodapé e link do cartão final, em nova aba
  for (const [sel, local] of [['footer a[href*="wa.me"]', 'rodape'], ['#contato a[href*="wa.me"]', 'cta']]) {
    const antes = conta('Contact')
    const [aba] = await Promise.all([ctx.waitForEvent('page'), p.click(sel)])
    await p.waitForTimeout(300)
    const ult = eventos.filter((e) => e.ev === 'Contact').at(-1)
    ok(conta('Contact') === antes + 1 && ult.params['cd[content_name]'] === local, `Contact uma vez no clique (${local}) e o WhatsApp abriu em nova aba: ${aba.url().split('?')[0]}`)
    await aba.close()
  }
  ok(conta('PageView') === 1, 'cliques não repetem o PageView')

  // Formulário com o servidor falhando: sem Lead
  await p.evaluate(() => scrollTo(0, 0))
  const preencher = async () => {
    await p.click('.hero__acoes .botao'); await p.waitForTimeout(1300)
    await p.fill('input[name=nome]', 'Maria Souza'); await p.fill('input[name=negocio]', 'Clínica Bella'); await p.press('input[name=negocio]', 'Enter'); await p.waitForTimeout(600)
    await p.fill('input[name=whatsapp]', '35999998888'); await p.fill('input[name=instagram]', 'clinicabella'); await p.press('input[name=maps]', 'Enter'); await p.waitForTimeout(700)
    await p.click('text=Estética e beleza'); await p.waitForTimeout(900)
    await p.click('text=Não tenho'); await p.waitForTimeout(900)
  }
  await p.route('**/api/lead', (r) => r.fulfill({ status: 500, body: '' }))
  await preencher()
  const leadsAntes = conta('Lead')
  const [aba1] = await Promise.all([ctx.waitForEvent('page'), p.click('.resumo__enviar')])
  await p.waitForTimeout(1200)
  ok(conta('Lead') === leadsAntes, 'servidor com erro 500: Lead NÃO dispara')
  await aba1.close()
  await p.click('.quiz__fechar'); await p.waitForTimeout(500)
  await p.unroute('**/api/lead')

  // Formulário com o servidor respondendo: Lead depois da resposta
  await preencher()
  const [aba2] = await Promise.all([ctx.waitForEvent('page'), p.click('.resumo__enviar')])
  await p.waitForTimeout(1500)
  const lead = eventos.filter((e) => e.ev === 'Lead')
  const resp = pedidosLead.filter((x) => x.corpo.estagio === 'enviado' && x.status < 300).at(-1)
  ok(lead.length === 1, `Lead uma vez com o servidor ok (${lead.length})`)
  ok(resp && lead[0] && lead[0].t >= resp.t, 'Lead disparou depois da resposta positiva do servidor')
  ok(aba2.url().startsWith('https://wa.me/'), 'WhatsApp abriu em nova aba')
  const textoWa = decodeURIComponent(new URL(aba2.url()).searchParams.get('text'))
  ok(!/utm|meta|cpc/i.test(textoWa), 'UTMs fora da mensagem do WhatsApp')
  ok(resp && resp.corpo.utm_source === 'meta' && resp.corpo.utm_content === 'teste1', 'UTMs enviados ao /api/lead')

  // Nenhum dado pessoal nos eventos
  const tudo = JSON.stringify(eventos.map((e) => e.params))
  ok(!/Maria|Souza|Cl%C3%ADnica|Clínica|Bella|99999|3599|clinicabella|@|gmail|lumivoweb\.com/i.test(tudo), 'nenhum nome, telefone, e-mail ou texto do formulário nos eventos')
  const tipos = [...new Set(eventos.map((e) => e.ev))].sort().join(',')
  ok(tipos === 'CliqueRascunho,Contact,Lead,PageView', `só os 4 eventos previstos (${tipos})`)
  ok(conta('CliqueRascunho') === 5, `CliqueRascunho = cliques no botão (5): ${conta('CliqueRascunho')}`)
  console.log('eventos:', eventos.map((e) => e.ev + (e.params['cd[content_name]'] ? `(${e.params['cd[content_name]']})` : '')).join(', '))
  console.log('ids do pixel:', [...new Set(eventos.map((e) => e.params.id))].join(', '))
  console.log('parâmetros enviados:', [...new Set(eventos.flatMap((e) => Object.keys(e.params)))].join(', '))
  console.log('erros de console:', JSON.stringify(erros))
  await b.close()
})()
