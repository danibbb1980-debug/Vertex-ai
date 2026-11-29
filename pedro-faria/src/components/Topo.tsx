import { useEffect, useRef, useState } from 'react'
import { CONFIG, linkWhatsApp, registroCompleto, temTexto, local } from '../config'
import { Articulacao, IconeWhatsApp, LinkExterno } from './ui'

const LINKS = [
  { href: '#atuacao', rotulo: 'Atuação', on: CONFIG.secoes.atuacao },
  { href: '#como-funciona', rotulo: 'Como funciona', on: CONFIG.secoes.comoFunciona },
  { href: '#agendar', rotulo: 'Agendar', on: CONFIG.secoes.agendar },
  { href: '#duvidas', rotulo: 'Dúvidas', on: CONFIG.secoes.duvidas },
  { href: '#contato', rotulo: 'Contato', on: CONFIG.secoes.contato },
].filter((l) => l.on)

export function FaixaRascunho() {
  if (!CONFIG.rascunho) return null
  return (
    <div className="fixed inset-x-0 top-0 z-[60] flex h-7 items-center justify-center border-b border-silver/15 bg-slate-ink px-4 text-center text-[0.72rem] leading-tight tracking-wide text-mist">
      Rascunho para avaliação. Informações sujeitas a confirmação.
    </div>
  )
}

export function Marca({ compacta = false }: { compacta?: boolean }) {
  return (
    <span className="flex flex-col leading-none">
      <span className={`font-serif ${compacta ? 'text-[1.3rem]' : 'text-[1.45rem]'} font-[450] tracking-[-0.01em] text-bone`}>
        {CONFIG.nome}
      </span>
      <span className="mt-1.5 text-[0.68rem] font-medium tracking-[0.12em] text-mist uppercase">{registroCompleto}</span>
    </span>
  )
}

export function Cabecalho() {
  const [solido, setSolido] = useState(false)
  const [aberto, setAberto] = useState(false)
  const botaoRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setSolido(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!aberto) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setAberto(false)
        botaoRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [aberto])

  const topo = CONFIG.rascunho ? 'top-7' : 'top-0'

  return (
    <header
      className={`fixed inset-x-0 ${topo} z-50 transition-colors duration-300 ${
        solido || aberto ? 'border-b border-silver/10 bg-slate/95 backdrop-blur-sm' : 'border-b border-transparent bg-transparent'
      }`}
    >
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[70] focus:bg-bone focus:px-4 focus:py-2 focus:text-slate"
      >
        Pular para o conteúdo
      </a>
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-6">
        <a href="#inicio" className="py-2">
          <Marca compacta />
        </a>
        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-8 text-[0.95rem] text-silver">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="py-3 transition-colors hover:text-bone">
                  {l.rotulo}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <LinkExterno href={linkWhatsApp()} className="btn btn-primario hidden !min-h-11 !px-4 !text-[0.9rem] sm:inline-flex">
            <IconeWhatsApp className="h-4 w-4" />
            Agendar pelo WhatsApp
          </LinkExterno>
          <button
            ref={botaoRef}
            type="button"
            className="inline-flex h-12 w-12 items-center justify-center rounded-[3px] border border-silver/25 text-bone lg:hidden"
            aria-expanded={aberto}
            aria-controls="menu-movel"
            onClick={() => setAberto((v) => !v)}
          >
            <span className="sr-only">{aberto ? 'Fechar menu' : 'Abrir menu'}</span>
            <span aria-hidden className="relative block h-3 w-5">
              <span className={`absolute left-0 h-px w-5 bg-current transition-transform duration-300 ${aberto ? 'top-1.5 rotate-45' : 'top-0'}`} />
              <span className={`absolute left-0 h-px w-5 bg-current transition-transform duration-300 ${aberto ? 'top-1.5 -rotate-45' : 'top-3'}`} />
            </span>
          </button>
        </div>
      </div>
      <nav
        id="menu-movel"
        aria-label="Menu"
        hidden={!aberto}
        className="border-t border-silver/10 bg-slate lg:hidden"
      >
        <ul className="wrap flex flex-col py-3">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setAberto(false)}
                className="flex min-h-12 items-center border-b border-silver/10 font-serif text-2xl text-bone"
              >
                {l.rotulo}
              </a>
            </li>
          ))}
          <li className="pt-5 pb-3">
            <LinkExterno href={linkWhatsApp()} className="btn btn-primario w-full">
              <IconeWhatsApp className="h-4 w-4" />
              Agendar pelo WhatsApp
            </LinkExterno>
          </li>
        </ul>
      </nav>
    </header>
  )
}

/** Silhueta da articulação com deslocamento lento ao mover o mouse (máx. 12 px, só pointer: fine). */
function ArticulacaoParallax() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const fino = window.matchMedia('(pointer: fine)').matches
    const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fino || reduzir) return
    let alvoX = 0,
      alvoY = 0,
      x = 0,
      y = 0,
      raf = 0,
      visivel = true
    const io = new IntersectionObserver(([e]) => {
      visivel = e.isIntersecting
      if (visivel && !raf) raf = requestAnimationFrame(passo)
    })
    io.observe(el)
    const onMove = (e: PointerEvent) => {
      alvoX = (e.clientX / window.innerWidth - 0.5) * 24
      alvoY = (e.clientY / window.innerHeight - 0.5) * 24
      if (visivel && !raf) raf = requestAnimationFrame(passo)
    }
    function passo() {
      x += (alvoX - x) * 0.04
      y += (alvoY - y) * 0.04
      el!.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`
      raf = visivel && (Math.abs(alvoX - x) > 0.05 || Math.abs(alvoY - y) > 0.05) ? requestAnimationFrame(passo) : 0
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [])
  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute inset-0 will-change-transform">
      <Articulacao
        traco={1.1}
        className="absolute -right-[18%] top-[6%] h-[118%] text-silver/[0.09] sm:-right-[6%] lg:right-[3%] lg:top-[-2%] lg:h-[112%]"
      />
    </div>
  )
}

export function Hero() {
  const p = CONFIG.profissional
  return (
    <section
      id="inicio"
      aria-labelledby="titulo-hero"
      className="grao relative isolate overflow-clip bg-[linear-gradient(172deg,#5b6178_-30%,#2a3148_18%,#12182a_62%,#0d1220_100%)]"
    >
      <ArticulacaoParallax />
      <div className="wrap relative grid min-h-[100svh] items-end gap-10 pb-16 pt-40 md:pb-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.62fr)] lg:items-center lg:pt-32">
        <div className="max-w-3xl">
          <p className="rotulo hero-depois mb-7 text-silver/80">
            Fisioterapia <span aria-hidden>·</span> {local}
          </p>
          <h1
            id="titulo-hero"
            className="text-[clamp(3.6rem,14.5vw,8.4rem)] font-[420] leading-[0.92] tracking-[-0.035em] text-bone [font-variation-settings:'opsz'_72]"
          >
            <span className="hero-mask">
              <span>Dr. Pedro</span>
            </span>{' '}
            <span className="hero-mask">
              <span>Faria</span>
            </span>
          </h1>
          <div className="hero-fio-wrap mt-8 max-w-xl">
            <div aria-hidden className="fio hero-fio" />
          </div>
          <p className="hero-acende mt-5 text-[0.8rem] font-medium tracking-[0.16em] text-silver uppercase">
            {registroCompleto}
          </p>
          <div className="hero-depois">
            <p className="mt-8 max-w-xl font-serif text-[clamp(1.55rem,3.6vw,2.2rem)] font-[380] leading-[1.15] tracking-[-0.01em] text-bone">
              {CONFIG.assinatura}
            </p>
            <p className="mt-4 max-w-md text-silver">
              Fisioterapia em {CONFIG.cidade}, com atendimento individual. Peça o seu horário pelo WhatsApp.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <LinkExterno href={linkWhatsApp()} className="btn btn-primario">
                <IconeWhatsApp className="h-5 w-5" />
                Agendar pelo WhatsApp
              </LinkExterno>
              {CONFIG.secoes.atuacao && (
                <a href="#atuacao" className="btn btn-linha">
                  Conhecer a atuação
                </a>
              )}
            </div>
          </div>
        </div>

        {temTexto(p.foto) && (
          <figure className="hero-depois relative order-first mx-0 w-28 justify-self-start sm:w-36 lg:order-none lg:w-full lg:max-w-[23rem] lg:justify-self-end">
            <div className="relative aspect-square">
              <div aria-hidden className="absolute -inset-3 rounded-full border border-silver/20 lg:-inset-5" />
              <img
                src={p.foto}
                srcSet={p.fotoPequena ? `${p.fotoPequena} 288w, ${p.foto} 560w` : undefined}
                sizes="(min-width: 1024px) 368px, (min-width: 640px) 144px, 112px"
                alt={p.fotoAlt}
                width={560}
                height={560}
                fetchPriority="high"
                decoding="async"
                className="relative h-full w-full rounded-full object-cover [filter:saturate(.82)_contrast(1.02)]"
              />
            </div>
            <figcaption className="sr-only">
              {p.nome}, {p.titulo}, {p.registro}
            </figcaption>
          </figure>
        )}
      </div>
    </section>
  )
}
