import './projetos.css'
import { projetos, dominio, type Projeto } from '../projects'
import { guardarUtms } from '../analytics/utm'
import { iniciarPixel, rastrearClique } from '../analytics/pixel'

guardarUtms()
iniciarPixel()

const $ = <T extends Element>(sel: string, raiz: ParentNode = document) => raiz.querySelector<T>(sel)!
const total = projetos.length
const num = (i: number) => String(i + 1).padStart(2, '0')
const reduzido = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* ---------- Baralho ---------- */
const baralho = $<HTMLElement>('.pj-baralho')
const cartas = Array.from(document.querySelectorAll<HTMLLIElement>('.pj-carta'))
const anuncio = $<HTMLElement>('#pj-anuncio')
const contador = $<HTMLElement>('.pj-contador__atual')
const nome = $<HTMLElement>('.pj-nome')
const desc = $<HTMLElement>('.pj-desc')
const tags = $<HTMLUListElement>('.pj-tags')
const botaoVer = $<HTMLButtonElement>('.pj-ver')
let ativo = 0

function preencherTags(ul: HTMLUListElement, p: Projeto) {
  ul.replaceChildren(...p.etiquetas.map((t) => Object.assign(document.createElement('li'), { textContent: t })))
}

/** Posição de cada carta em relação à ativa: 0 frente, 1 e 2 atrás, "saiu" é a que acabou de virar. */
function posicionar() {
  cartas.forEach((c, i) => {
    const d = (i - ativo + total) % total
    const pos = d === 0 ? '0' : d === 1 ? '1' : d === 2 ? '2' : d === total - 1 ? 'saiu' : 'fundo'
    c.dataset.pos = pos
    const frente = d === 0
    c.toggleAttribute('inert', !frente)
    if (frente) c.removeAttribute('aria-hidden')
    else c.setAttribute('aria-hidden', 'true')
    const btn = c.querySelector('button')!
    if (frente) btn.removeAttribute('tabindex')
    else btn.tabIndex = -1
  })
  const p = projetos[ativo]
  contador.textContent = num(ativo)
  nome.textContent = p.nome
  desc.textContent = p.descricao
  preencherTags(tags, p)
  anuncio.textContent = `Projeto ${ativo + 1} de ${total}: ${p.nome}`
}

function ir(dir: number) {
  ativo = (ativo + dir + total) % total
  posicionar()
}

document.querySelectorAll<HTMLButtonElement>('.pj-nav__btn').forEach((b) => b.addEventListener('click', () => ir(Number(b.dataset.dir))))

baralho.addEventListener('keydown', (e) => {
  if (e.target instanceof HTMLElement && e.target.closest('.pj-folha')) return
  if (e.key === 'ArrowRight') { e.preventDefault(); ir(1) }
  if (e.key === 'ArrowLeft') { e.preventDefault(); ir(-1) }
})

// Swipe com Pointer Events (o scroll vertical da página continua livre: touch-action: pan-y)
const pilha = $<HTMLElement>('.pj-cartas')
let inicioX = 0
let inicioY = 0
let arrastou = false
pilha.addEventListener('pointerdown', (e) => {
  inicioX = e.clientX
  inicioY = e.clientY
  arrastou = false
})
pilha.addEventListener('pointerup', (e) => {
  const dx = e.clientX - inicioX
  const dy = e.clientY - inicioY
  if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
    arrastou = true
    ir(dx < 0 ? 1 : -1)
  }
})

/* ---------- Folha do projeto ---------- */
const folha = $<HTMLDialogElement>('.pj-folha')
const folhaNum = $<HTMLElement>('.pj-folha__num')
const folhaNome = $<HTMLElement>('.pj-folha__nome')
const seg = $<HTMLElement>('.pj-seg')
const tela = $<HTMLElement>('.pj-tela')
const carregando = $<HTMLElement>('.pj-carregando')
const alternativa = $<HTMLElement>('.pj-alternativa')
const linkAlternativa = $<HTMLAnchorElement>('.pj-alternativa__link')
const url = $<HTMLInputElement>('.pj-barra__url')
const novaAba = $<HTMLAnchorElement>('.pj-folha__nova-aba')
let iframe: HTMLIFrameElement | null = null
let espera = 0
let gatilho: HTMLElement | null = null

function mostrarAlternativa(endereco: string) {
  carregando.hidden = true
  alternativa.hidden = false
  linkAlternativa.href = endereco
  iframe?.remove()
  iframe = null
}

function carregar(p: Projeto, endereco: string) {
  window.clearTimeout(espera)
  url.value = dominio(endereco)
  novaAba.href = endereco
  alternativa.hidden = true
  if (!p.abreEmIframe) {
    mostrarAlternativa(endereco)
    return
  }
  carregando.hidden = false
  if (!iframe) {
    iframe = document.createElement('iframe')
    iframe.className = 'pj-iframe'
    iframe.setAttribute('loading', 'lazy')
    iframe.referrerPolicy = 'no-referrer'
    iframe.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-forms allow-popups')
    iframe.addEventListener('load', () => {
      // ignora o about:blank inicial: só o site de verdade tira o "Abrindo o site"
      if (!iframe || !iframe.getAttribute('src')) return
      window.clearTimeout(espera)
      carregando.hidden = true
    })
  }
  iframe.title = `Site ${p.nome} ao vivo`
  iframe.src = endereco
  // o endereço vem antes de entrar no DOM, para não carregar uma página vazia antes
  if (!iframe.isConnected) tela.prepend(iframe)
  // sem evento load em ~6 s: provavelmente bloqueado ou muito lento
  espera = window.setTimeout(() => mostrarAlternativa(endereco), 6000)
}

function abrir(origem: HTMLElement) {
  const p = projetos[ativo]
  gatilho = origem
  folhaNum.textContent = num(ativo)
  folhaNome.textContent = p.nome
  $<HTMLElement>('.pj-folha__contador').textContent = `${num(ativo)} / ${String(total).padStart(2, '0')}`
  $<HTMLElement>('.pj-folha__info-nome').textContent = p.nome
  $<HTMLElement>('.pj-folha__desc').textContent = p.descricao
  preencherTags($<HTMLUListElement>('.pj-folha__tags'), p)

  // seletor segmentado (projetos com mais de uma página)
  seg.replaceChildren()
  seg.hidden = p.paginas.length < 2
  p.paginas.forEach((pg, i) => {
    const b = document.createElement('button')
    b.type = 'button'
    b.className = 'pj-seg__btn'
    b.textContent = pg.rotulo
    b.setAttribute('aria-pressed', String(i === 0))
    b.addEventListener('click', () => {
      seg.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)))
      carregar(p, pg.url)
    })
    seg.append(b)
  })

  document.documentElement.classList.add('travado')
  folha.showModal()
  carregar(p, p.paginas[0].url)
  rastrearClique('VerProjeto', p.id)
}

function aoFechar() {
  window.clearTimeout(espera)
  iframe?.remove() // libera a memória do site carregado
  iframe = null
  document.documentElement.classList.remove('travado')
  gatilho?.focus()
}

botaoVer.addEventListener('click', () => abrir(botaoVer))
cartas.forEach((c) =>
  c.querySelector('button')!.addEventListener('click', (e) => {
    if (arrastou) { arrastou = false; e.preventDefault(); return }
    abrir(e.currentTarget as HTMLElement)
  }),
)
$<HTMLButtonElement>('.pj-fechar').addEventListener('click', () => folha.close())
$<HTMLButtonElement>('.pj-barra__recarregar').addEventListener('click', () => {
  const p = projetos[ativo]
  const atual = p.paginas.find((pg) => dominio(pg.url) === url.value)?.url ?? p.paginas[0].url
  if (iframe) iframe.remove()
  iframe = null
  carregar(p, atual)
})
folha.addEventListener('close', aoFechar)
// clique no fundo escurecido (desktop) fecha
folha.addEventListener('click', (e) => {
  if (e.target === folha && window.matchMedia('(min-width: 1024px)').matches) folha.close()
})

if (reduzido()) document.documentElement.classList.add('sem-movimento')
posicionar()
