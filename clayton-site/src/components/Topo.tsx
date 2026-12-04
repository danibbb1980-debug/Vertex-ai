import { useEffect, useRef, useState } from 'react'
import { CONFIG, linkWhatsapp } from '../config'
import { IconeWhatsapp } from './Icones'

const LINKS: { href: string; rotulo: string; ligado: boolean }[] = [
  { href: '#atuacao', rotulo: 'Atuação', ligado: CONFIG.secoes.atuacao && CONFIG.areas.length > 0 },
  { href: '#sobre', rotulo: 'Sobre', ligado: CONFIG.secoes.sobre },
  { href: '#como-funciona', rotulo: 'Como funciona', ligado: CONFIG.secoes.comoFunciona && CONFIG.etapas.length > 0 },
  { href: '#duvidas', rotulo: 'Dúvidas', ligado: CONFIG.secoes.duvidas && CONFIG.duvidas.length > 0 },
  { href: '#agendar', rotulo: 'Solicitar conversa', ligado: CONFIG.secoes.agendar && !!CONFIG.whatsapp },
  { href: '#contato', rotulo: 'Contato', ligado: CONFIG.secoes.contato },
]

export function Topo() {
  const [rolou, setRolou] = useState(false)
  const [aberto, setAberto] = useState(false)
  const botaoRef = useRef<HTMLButtonElement>(null)
  const links = LINKS.filter((l) => l.ligado)

  useEffect(() => {
    const onScroll = () => setRolou(window.scrollY > 24)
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

  const wa = linkWhatsapp()
  const solido = rolou || aberto

  return (
    <div className="fixed inset-x-0 top-0 z-50">
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-[60] focus:rounded-md focus:bg-marfim focus:px-4 focus:py-3 focus:text-marinho">
        Ir para o conteúdo
      </a>
      {CONFIG.rascunho && (
        <p className="bg-areia text-marinho text-center text-[0.78rem] leading-tight px-4 py-1.5 border-b border-marinho/10">
          Rascunho para avaliação. Informações sujeitas a confirmação.
        </p>
      )}
      <header
        className={`transition-[background-color,box-shadow] duration-300 ${
          solido ? 'bg-marinho shadow-[0_1px_0_rgb(214_189_138/0.22)]' : 'bg-transparent'
        }`}
      >
        <div className="wrap flex h-[72px] items-center justify-between gap-6">
          <a href="#inicio" className="shrink-0" aria-label={`${CONFIG.marca.nome}, voltar ao início`}>
            <img src={CONFIG.marca.logoClaro} alt="" width={935} height={220} className="h-[38px] w-auto sm:h-[44px]" />
          </a>
          <nav aria-label="Principal" className="hidden xl:block">
            <ul className="flex items-center gap-7 text-[0.95rem] text-marfim/90">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="py-3 hover:text-ouro-claro transition-colors">
                    {l.rotulo}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            {wa && (
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-ouro hidden sm:inline-flex">
                <IconeWhatsapp className="size-[18px]" />
                Agendar conversa
              </a>
            )}
            <button
              ref={botaoRef}
              type="button"
              className="xl:hidden inline-flex size-12 items-center justify-center rounded-lg text-marfim hover:bg-white/5"
              aria-expanded={aberto}
              aria-controls="menu-celular"
              onClick={() => setAberto((v) => !v)}
            >
              <span className="sr-only">{aberto ? 'Fechar menu' : 'Abrir menu'}</span>
              <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                {aberto ? (
                  <path d="M6 6l12 12M18 6L6 18" />
                ) : (
                  <>
                    <path d="M4 8h16" />
                    <path d="M4 16h11" />
                    <circle cx="19" cy="16" r="1.3" fill="currentColor" stroke="none" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>
        <nav id="menu-celular" aria-label="Menu" hidden={!aberto} className="xl:hidden border-t border-white/10 bg-marinho">
          <ul className="wrap py-3">
            {links.map((l) => (
              <li key={l.href} className="border-b border-white/8 last:border-0">
                <a
                  href={l.href}
                  onClick={() => setAberto(false)}
                  className="flex min-h-[52px] items-center font-serif text-[1.45rem] text-marfim hover:text-ouro-claro"
                >
                  {l.rotulo}
                </a>
              </li>
            ))}
            {wa && (
              <li className="pt-4 pb-2">
                <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-ouro w-full">
                  <IconeWhatsapp className="size-[18px]" />
                  Agendar conversa pelo WhatsApp
                </a>
              </li>
            )}
          </ul>
        </nav>
      </header>
    </div>
  )
}

/** Botão flutuante discreto (desktop) e barra fixa (celular). */
export function WhatsappFixo() {
  const wa = linkWhatsapp()
  if (!wa) return null
  return (
    <>
      <a
        href={wa}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 hidden md:inline-flex size-14 items-center justify-center rounded-full bg-marinho-2 text-ouro-claro shadow-[0_6px_20px_rgb(18_35_59/0.28)] ring-1 ring-ouro/50 hover:bg-marinho transition-colors"
      >
        <IconeWhatsapp className="size-6" />
        <span className="sr-only">Agendar conversa pelo WhatsApp</span>
      </a>
      <div className="fixed inset-x-0 bottom-0 z-40 md:hidden border-t border-ouro/30 bg-marinho/97 px-4 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))]">
        <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-ouro w-full">
          <IconeWhatsapp className="size-[18px]" />
          Agendar conversa pelo WhatsApp
        </a>
      </div>
    </>
  )
}
