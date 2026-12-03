/**
 * Pixel da Meta: único ponto de carga do site.
 * - Só carrega se META_PIXEL_ID (src/config.ts) estiver preenchido.
 * - fbevents.js entra depois do load, quando o navegador está ocioso (não bloqueia a renderização).
 * - autoConfig desligado: sem detecção automática de botões/formulários nem correspondência avançada automática.
 * - Eventos: PageView, Contact (clique em link do WhatsApp), CliqueRascunho (personalizado: botão
 *   "Quero ver meu rascunho"), VerProjeto (personalizado: abrir um projeto em /projetos/, com o id)
 *   e Lead (formulário gravado com sucesso). Nada pessoal.
 */
import { META_PIXEL_ID } from '../config'

type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void
  queue: unknown[][]
  push: Fbq
  loaded: boolean
  version: string
}

declare global {
  interface Window {
    fbq?: Fbq
    _fbq?: Fbq
  }
}

const ativo = () => /^\d{6,20}$/.test(META_PIXEL_ID)

/** Fila oficial do snippet da Meta: os eventos esperam o script chegar. */
function criarFila(): Fbq {
  const fila = function (...args: unknown[]) {
    if (fila.callMethod) fila.callMethod(...args)
    else fila.queue.push(args)
  } as Fbq
  fila.push = fila
  fila.loaded = true
  fila.version = '2.0'
  fila.queue = []
  return fila
}

function carregarScript() {
  const s = document.createElement('script')
  s.async = true
  s.src = 'https://connect.facebook.net/en_US/fbevents.js'
  document.head.appendChild(s)
}

const WHATSAPP = /^https?:\/\/(wa\.me|api\.whatsapp\.com)\//i

/** Local do clique, sem dado pessoal: hero, header, menu, cta, formulario, rodape. */
export function localDoClique(el: Element) {
  const marcado = el.closest<HTMLElement>('[data-local]')
  if (marcado?.dataset.local) return marcado.dataset.local
  if (el.closest('.quiz')) return 'formulario'
  if (el.closest('.menu')) return 'menu'
  if (el.closest('header')) return 'header'
  if (el.closest('footer')) return 'rodape'
  if (el.closest('#contato')) return 'cta'
  if (el.closest('#topo')) return 'hero'
  return 'pagina'
}

/** Um listener delegado no documento para todos os links do WhatsApp. */
function aoClicar(e: MouseEvent) {
  const alvo = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>('a[href]') : null
  if (!alvo || !WHATSAPP.test(alvo.href)) return
  rastrear('Contact', { content_name: localDoClique(alvo) })
}

export function iniciarPixel() {
  if (!ativo() || window.fbq) return
  const fbq = criarFila()
  window.fbq = fbq
  window._fbq = fbq
  fbq('set', 'autoConfig', false, META_PIXEL_ID)
  fbq('init', META_PIXEL_ID)
  fbq('track', 'PageView')
  document.addEventListener('click', aoClicar, true)

  const depoisDoLoad = () => {
    const ocioso = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => void }).requestIdleCallback
    if (ocioso) ocioso(carregarScript, { timeout: 3000 })
    else window.setTimeout(carregarScript, 1)
  }
  if (document.readyState === 'complete') depoisDoLoad()
  else window.addEventListener('load', depoisDoLoad, { once: true })
}

/** Evento personalizado (trackCustom) com o local do botão, sem dados pessoais. */
export function rastrearClique(evento: 'CliqueRascunho' | 'VerProjeto', local: string) {
  if (!ativo() || !window.fbq) return
  window.fbq('trackCustom', evento, { content_name: local })
}

export function rastrear(evento: 'Contact' | 'Lead', params?: { content_name: string }) {
  if (!ativo() || !window.fbq) return
  if (params) window.fbq('track', evento, params)
  else window.fbq('track', evento)
}
