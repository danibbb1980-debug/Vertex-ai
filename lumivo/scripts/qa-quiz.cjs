// QA do formulário em 390x844 com emulação mobile.
// Uso: npx wrangler dev --local --port 8787 (em outro terminal) e depois
//      node scripts/qa-quiz.cjs <pasta-para-capturas> [url]
const { chromium, devices } = require('playwright')
const S = process.argv[2]
const BASE = process.argv[3] || 'http://localhost:8787/'

const ok = (cond, msg) => console.log(`${cond ? 'OK  ' : 'FALHA'} ${msg}`)

;(async () => {
  const b = await chromium.launch()
  const ctx = await b.newContext({ ...devices['iPhone 13'], viewport: { width: 390, height: 844 } })
  const p = await ctx.newPage()
  const erros = []
  p.on('console', (m) => { if (['error', 'warning'].includes(m.type())) erros.push(m.text()) })
  p.on('pageerror', (e) => erros.push(String(e)))
  const leads = []
  p.on('request', (r) => { if (r.url().endsWith('/api/lead')) leads.push(JSON.parse(r.postData()).estagio) })
  let whats = null
  // simula a troca para o app: responde 204 depois de 1,2 s (o navegador fica na página)
  await p.route('https://wa.me/**', async (route) => { whats = route.request().url(); await new Promise((r) => setTimeout(r, 1200)); route.fulfill({ status: 204 }) })

  await p.goto(BASE)
  await p.waitForTimeout(1000)
  const legenda = () => p.$eval('.quiz legend, .quiz h2', (e) => e.textContent)
  const ativo = () => p.evaluate(() => document.activeElement?.getAttribute('name'))
  const botaoVisivel = () =>
    p.$eval('.quiz__continuar', (el) => {
      const r = el.getBoundingClientRect()
      const vv = window.visualViewport
      return r.top >= 0 && r.bottom <= (vv ? vv.height + vv.offsetTop : innerHeight) + 1
    })

  await p.tap('.hero__acoes .botao')
  await p.waitForTimeout(1300)
  ok((await legenda()).startsWith('Seu nome'), 'etapa 1: nome + negócio')
  await p.screenshot({ path: S + '/n0.png' })

  // obrigatórios vazios
  await p.tap('.quiz__continuar'); await p.waitForTimeout(400)
  ok((await p.$$('.campo__erro')).length === 2, 'nome e negócio vazios mostram 2 erros inline')
  await p.screenshot({ path: S + '/n1.png' })

  // Enter no 1º campo vai para o 2º; Enter no último avança
  await p.fill('input[name=nome]', 'Maria Souza'); await p.press('input[name=nome]', 'Enter')
  ok((await ativo()) === 'negocio', 'Enter no nome leva ao campo do negócio')
  await p.fill('input[name=negocio]', 'Clínica Bella'); await p.press('input[name=negocio]', 'Enter')
  await p.waitForTimeout(600)
  ok((await legenda()).startsWith('Seu WhatsApp'), 'Enter no último campo = Continuar')

  // teclado aberto: simula a área visível reduzida
  await p.setViewportSize({ width: 390, height: 420 })
  await p.focus('input[name=maps]'); await p.waitForTimeout(400)
  ok(await botaoVisivel(), 'com teclado (área de 420 px) o Continuar fica visível')
  await p.screenshot({ path: S + '/n2-teclado.png' })
  await p.setViewportSize({ width: 390, height: 844 })

  // erros: WhatsApp curto, Instagram com espaço, Maps sem http
  await p.fill('input[name=whatsapp]', '3599')
  await p.fill('input[name=instagram]', 'clinica bella')
  await p.fill('input[name=maps]', 'maps.google.com/x')
  await p.press('input[name=maps]', 'Enter'); await p.waitForTimeout(400)
  ok((await p.$$('.campo__erro')).length === 3, 'WhatsApp, Instagram e Maps inválidos: 3 erros')
  ok(leads.length === 0, 'nada é enviado ao servidor antes de passar da etapa do WhatsApp')
  await p.screenshot({ path: S + '/n3-erros.png' })

  await p.fill('input[name=whatsapp]', '35999998888')
  ok((await p.inputValue('input[name=whatsapp]')) === '(35) 99999-8888', 'máscara do WhatsApp')
  await p.fill('input[name=instagram]', 'clinicabella')
  await p.fill('input[name=cidade]', 'Campinas')
  await p.fill('input[name=maps]', 'https://maps.app.goo.gl/abc123')
  await p.press('input[name=maps]', 'Enter'); await p.waitForTimeout(700)
  ok((await legenda()) === 'Qual a sua área?', 'etapa 3: área')
  ok(leads.includes('contato'), 'lead gravado ao passar da etapa do WhatsApp')

  // Outra área abre o campo
  await p.tap('text=Outra área'); await p.waitForTimeout(700)
  ok(!!(await p.$('input[name=areaOutra]')), '"Outra área" abre o campo "Qual?"')
  await p.tap('.quiz__continuar'); await p.waitForTimeout(400)
  ok((await p.$$('.campo__erro')).length === 1, '"Qual?" vazio mostra erro')
  await p.screenshot({ path: S + '/n4-outra.png' })
  await p.fill('input[name=areaOutra]', 'Pet shop'); await p.press('input[name=areaOutra]', 'Enter'); await p.waitForTimeout(700)
  ok((await legenda()) === 'Você já tem site?', 'etapa 4: já tem site')

  await p.tap('text=Não tenho'); await p.waitForTimeout(1000)
  const linhas = await p.$$eval('.resumo__linha', (ls) => ls.map((l) => l.textContent))
  console.log('     resumo:', linhas.join(' | '))
  ok(linhas.includes('ÁreaOutra área (Pet shop)') && linhas.includes('CidadeCampinas') && linhas.some((l) => l.startsWith('Google Maps')), 'resumo com área digitada, cidade e Maps')
  await p.screenshot({ path: S + '/n5-resumo.png' })

  // voltar preserva; refazer volta ao início com os dados
  await p.tap('.resumo .botao--contorno'); await p.waitForTimeout(600)
  ok((await p.$eval('.opcao--marcada', (e) => e.textContent)) === 'Não tenho', 'Voltar preserva a resposta')
  await p.tap('.quiz__continuar'); await p.waitForTimeout(600)
  await p.tap('text=Refazer'); await p.waitForTimeout(600)
  ok((await p.inputValue('input[name=nome]')) === 'Maria Souza', 'Refazer volta à etapa 1 com os dados')
  await p.press('input[name=negocio]', 'Enter'); await p.waitForTimeout(600)
  await p.press('input[name=maps]', 'Enter'); await p.waitForTimeout(600)
  await p.tap('.quiz__continuar'); await p.waitForTimeout(600) // Outra área já preenchida
  await p.tap('.quiz__continuar'); await p.waitForTimeout(600) // já tem site
  ok((await legenda()) === 'Confira e envie', 'de volta ao resumo')

  // envio: celular navega na mesma aba (sem aba em branco)
  const paginas = ctx.pages().length
  await p.tap('.resumo__enviar')
  await p.waitForTimeout(150)
  const txt = await p.$eval('.resumo__enviar', (e) => e.textContent).catch(() => '(página trocou)')
  ok(txt.includes('Abrindo o WhatsApp'), `botão mostra estado de abertura: "${txt}"`)
  await p.waitForTimeout(600)
  ok(ctx.pages().length === paginas, 'nenhuma aba nova aberta')
  await p.waitForTimeout(2600)
  ok((await legenda().catch(() => '')).startsWith('Obrigado'), 'sem troca de app, mostra o agradecimento com o botão de novo')
  await p.screenshot({ path: S + '/n6-sucesso.png' })
  const msg = whats && decodeURIComponent(new URL(whats).searchParams.get('text'))
  console.log('     link:', whats && whats.split('?')[0])
  console.log('     mensagem:', msg)
  const esperado = 'Olá, sou Maria Souza, do Clínica Bella (Campinas). Área: Outra área (Pet shop). Site atual: Não tenho. Meu Instagram: @clinicabella. Google Maps: https://maps.app.goo.gl/abc123. Quero ver o rascunho do meu site.'
  ok(msg === esperado, 'mensagem no formato C5')
  ok(leads.includes('enviado'), `estágios enviados ao servidor: ${leads.join(', ')}`)
  console.log('erros de console:', JSON.stringify(erros))
  await b.close()
})()
