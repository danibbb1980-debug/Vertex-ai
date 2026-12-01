import { useEffect, useRef, useState } from 'react'
import { CONFIG } from '../config'
import { BotaoWhats, Curvas, Imagem, Marca } from './ui'

const LINKS = [
  { href: '#atendimento', texto: 'Atendimento', secao: 'atendimento' },
  { href: '#clinica', texto: 'A clínica', secao: 'clinica' },
  { href: '#como-funciona', texto: 'Como funciona', secao: 'comoFunciona' },
  { href: '#duvidas', texto: 'Dúvidas', secao: 'duvidas' },
  { href: '#agendar', texto: 'Agendar', secao: 'agendar' },
  { href: '#contato', texto: 'Contato', secao: 'contato' },
] as const

export function Cabecalho() {
  const [rolou, setRolou] = useState(false)
  const [aberto, setAberto] = useState(false)
  const botaoRef = useRef<HTMLButtonElement>(null)
  const links = LINKS.filter((l) => CONFIG.secoes[l.secao])

  useEffect(() => {
    const aoRolar = () => setRolou(window.scrollY > 24)
    aoRolar()
    window.addEventListener('scroll', aoRolar, { passive: true })
    return () => window.removeEventListener('scroll', aoRolar)
  }, [])

  useEffect(() => {
    if (!aberto) return
    const esc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setAberto(false)
        botaoRef.current?.focus()
      }
    }
    document.addEventListener('keydown', esc)
    return () => document.removeEventListener('keydown', esc)
  }, [aberto])

  return (
    <header className="sticky top-0 z-40">
      {CONFIG.rascunho && (
        <p className="bg-profundo px-4 py-1.5 text-center text-[0.8125rem] leading-snug text-[#d9e8d1]">
          Rascunho para avaliação. Informações sujeitas a confirmação.
        </p>
      )}
      <div
        className={`transition-[background-color,box-shadow] duration-300 ${
          rolou || aberto ? 'bg-papel/95 shadow-[0_1px_0_var(--color-linha)] backdrop-blur-sm' : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <a href="#inicio" className="flex min-h-12 items-center rounded-md" aria-label="Fisiocorporis, voltar ao início">
            <Marca />
          </a>
          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="flex min-h-12 items-center rounded-md px-3 text-[0.95rem] font-medium text-tinta hover:text-floresta">
                    {l.texto}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="hidden lg:block">
            <BotaoWhats className="btn btn-principal !min-h-12 !px-5 !text-[0.95rem]" />
          </div>
          <button
            ref={botaoRef}
            type="button"
            className="flex h-12 w-12 items-center justify-center rounded-full text-floresta lg:hidden"
            aria-expanded={aberto}
            aria-controls="menu-movel"
            onClick={() => setAberto((v) => !v)}
          >
            <span className="sr-only">{aberto ? 'Fechar menu' : 'Abrir menu'}</span>
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              {aberto ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M3 8h18M3 16h12" />}
            </svg>
          </button>
        </div>
        <div id="menu-movel" hidden={!aberto} className="border-t border-linha bg-papel px-4 pb-6 pt-2 lg:hidden">
          <nav aria-label="Menu do celular">
            <ul>
              {links.map((l) => (
                <li key={l.href} className="border-b border-linha">
                  <a
                    href={l.href}
                    onClick={() => setAberto(false)}
                    className="flex min-h-14 items-center font-display text-2xl font-bold uppercase text-floresta"
                  >
                    {l.texto}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <BotaoWhats className="btn btn-principal mt-6 w-full" />
        </div>
      </div>
    </header>
  )
}

export function Hero() {
  const foto = CONFIG.fotoHero
  return (
    <section id="inicio" aria-labelledby="titulo-inicio" className="relative isolate overflow-hidden">
      <Curvas
        cor="#DCE8D4"
        semente={11}
        n={16}
        className="curvas-hero pointer-events-none absolute -right-[30%] -top-[20%] -z-10 h-[150%] w-[130%] lg:-right-[10%] lg:w-[90%]"
      />
      <div className="mx-auto grid max-w-[1240px] gap-10 px-4 pb-16 pt-8 sm:px-6 sm:pt-14 lg:grid-cols-12 lg:gap-6 lg:px-8 lg:pb-28 lg:pt-16">
        <div className="relative lg:col-span-7 lg:pt-10">
          <p className="rotulo text-musgo">
            Fisioterapia · Bairro {CONFIG.bairro} · <span className="whitespace-nowrap">{CONFIG.cidade} - {CONFIG.uf}</span>
          </p>
          <h1 id="titulo-inicio" className="display mt-5 text-[length:clamp(3.4rem,16vw,7rem)] text-floresta lg:text-[length:clamp(5rem,8.4vw,7.4rem)]">
            <span className="mascara">
              <span>{CONFIG.marca}</span>
            </span>
          </h1>
          <p className="mt-7 max-w-[34rem] text-[1.125rem] leading-[1.65] text-musgo sm:text-[1.1875rem]">
            Fisioterapia em ortopedia, neurologia, geriatria e facial. Atendimento de segunda a sexta, das 7h às 11h e das 14h às 18h.
            Peça o seu horário pelo WhatsApp.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <BotaoWhats />
            <a href="#clinica" className="btn btn-linha">
              Conhecer a clínica
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[420px] lg:col-span-5 lg:mx-0 lg:max-w-none lg:pl-10">
          {/* o arco do logo, grande, abraçando a clínica */}
          <svg
            viewBox="0 0 120 130"
            className="pointer-events-none absolute -left-[16%] -top-[6%] z-10 h-[112%] w-[128%] overflow-visible"
            aria-hidden="true"
            focusable="false"
          >
            <path
              className="arco-hero"
              pathLength={1}
              d="M50 16C18 34 6 78 26 108C44 132 86 134 116 116"
              fill="none"
              stroke="#6FA85A"
              strokeWidth="0.4"
              strokeLinecap="round"
            />
          </svg>
          {foto && (
            <figure className="foto-hero relative">
              <div className="aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[16px] bg-nevoa">
                <Imagem
                  src={foto.src}
                  alt={foto.alt}
                  largura={foto.largura}
                  altura={foto.altura}
                  sizes="(min-width: 1024px) 34vw, 70vw"
                  prioridade
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-3 text-sm text-musgo">{foto.legenda}</figcaption>
            </figure>
          )}
        </div>
      </div>
    </section>
  )
}
