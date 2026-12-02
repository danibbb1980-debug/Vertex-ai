import { useEffect, useState } from 'react'
import { CONFIG } from '../config'
import { BotaoWhatsapp, Imagem } from '../lib/ui'

const links = [
  { href: '#atendimento', rotulo: 'Atendimento', on: CONFIG.secoes.atendimento },
  { href: '#espaco', rotulo: 'O espaço', on: CONFIG.secoes.espaco },
  { href: '#como-funciona', rotulo: 'Como funciona', on: CONFIG.secoes.comoFunciona },
  { href: '#duvidas', rotulo: 'Dúvidas', on: CONFIG.secoes.duvidas },
  { href: '#contato', rotulo: 'Contato', on: CONFIG.secoes.contato },
  { href: '#agendar', rotulo: 'Agendar', on: CONFIG.secoes.agendar },
].filter((l) => l.on)

export function Marca({ tamanho = 'sm' }: { tamanho?: 'sm' | 'md' }) {
  return (
    <span className="flex flex-col leading-none">
      <span className={`font-script text-ouro ${tamanho === 'sm' ? 'text-[2.1rem]' : 'text-[2.75rem]'}`} style={{ lineHeight: 1 }}>Fluir</span>
      <span className="mt-0.5 font-display text-[.68rem] uppercase tracking-[.24em] text-agua">Pilates e Fisioterapia</span>
    </span>
  )
}

export function Faixa() {
  if (!CONFIG.rascunho) return null
  return (
    <div className="bg-carvao-2 px-4 py-1.5 text-center text-[.8125rem] text-[#C9C2B4]" role="note">
      Rascunho para avaliação. Informações sujeitas a confirmação.
    </div>
  )
}

export function Cabecalho() {
  const [aberto, setAberto] = useState(false)
  useEffect(() => {
    if (!aberto) return
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setAberto(false)
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [aberto])

  return (
    <header className="escuro sticky top-0 z-40 border-b border-white/10 bg-carvao text-marfim">
      <div className="mx-auto flex h-[4.5rem] max-w-[78rem] items-center justify-between gap-6 px-4 sm:px-6">
        <a href="#inicio" className="-my-1 rounded-sm py-1" aria-label="Fluir Pilates e Fisioterapia, voltar ao início">
          <Marca />
        </a>
        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-7 text-[.95rem]">
            {links.map((l) => (
              <li key={l.href}><a className="py-3 text-[#DAD3C6] hover:text-ouro" href={l.href}>{l.rotulo}</a></li>
            ))}
          </ul>
        </nav>
        <div className="hidden lg:block"><BotaoWhatsapp className="btn-ouro !min-h-[44px] !py-2 text-[.95rem]" /></div>
        <button
          type="button"
          className="flex min-h-12 min-w-12 items-center justify-center gap-2 rounded-full border border-white/25 px-4 text-sm lg:hidden"
          aria-expanded={aberto}
          aria-controls="menu-celular"
          onClick={() => setAberto((a) => !a)}
        >
          <span>{aberto ? 'Fechar' : 'Menu'}</span>
          <svg width="18" height="12" viewBox="0 0 18 12" aria-hidden="true" stroke="currentColor" strokeWidth="1.4">
            {aberto ? <path d="M3 1l12 10M15 1L3 11" /> : <path d="M0 2h18M6 10h12" />}
          </svg>
        </button>
      </div>
      <div id="menu-celular" hidden={!aberto} className="border-t border-white/10 lg:hidden">
        <nav aria-label="Menu do celular">
          <ul className="mx-auto max-w-[78rem] px-4 py-3 sm:px-6">
            {links.map((l) => (
              <li key={l.href} className="border-b border-white/10 last:border-0">
                <a className="flex min-h-12 items-center font-display text-2xl" href={l.href} onClick={() => setAberto(false)}>{l.rotulo}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

/** A órbita: elipse dourada que se desenha uma vez em volta do nome. */
function Orbita({ className = '' }: { className?: string }) {
  return (
    <svg className={`pointer-events-none absolute ${className}`} viewBox="0 0 600 300" preserveAspectRatio="none" aria-hidden="true" fill="none">
      <ellipse className="orbita-traco" cx="300" cy="150" rx="292" ry="138" transform="rotate(-6 300 150)" stroke="#B8923A" strokeWidth="1.3" pathLength={1} vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

export function Hero() {
  const f = CONFIG.fotos.studio
  return (
    <section id="inicio" aria-labelledby="titulo-inicio" className="escuro relative overflow-hidden bg-carvao text-marfim">
      <div className="mx-auto grid max-w-[78rem] gap-12 px-4 pb-0 pt-12 sm:px-6 md:pt-20 lg:grid-cols-12 lg:gap-8 lg:pb-24">
        <div className="lg:col-span-6 lg:pt-6">
          <p className="rotulo text-[#CFC6B5]">
            Pilates e Fisioterapia <span aria-hidden="true" className="text-ouro">·</span> Contagem - MG
          </p>
          <div className="relative mt-10 inline-block px-[7%] py-[4%] sm:mt-12">
            <Orbita className="-inset-x-[2%] -inset-y-[8%] h-[116%] w-[104%]" />
            <h1 id="titulo-inicio" className="relative font-script text-[clamp(7rem,30vw,11.5rem)] leading-[.95] text-ouro" style={{ fontFamily: 'var(--font-script)' }}>
              <span className="nome-mascara"><span>Fluir</span></span>
              <span className="sr-only"> Pilates e Fisioterapia na Arcádia, Contagem</span>
            </h1>
          </div>
          <p className="mt-6 font-display text-[1.05rem] uppercase tracking-[.28em] text-agua sm:text-[1.2rem]" aria-hidden="true">
            Pilates e Fisioterapia
          </p>
          <p className="mt-8 max-w-[30rem] text-[1.125rem] leading-relaxed text-[#DCD6CB]">
            Pilates e fisioterapia na Arcádia, em Contagem. Peça o seu horário pelo WhatsApp.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <BotaoWhatsapp />
            <a href="#atendimento" className="btn btn-fio-claro">Conhecer o atendimento</a>
          </div>
        </div>
        <figure className="relative -mx-4 sm:mx-0 lg:col-span-6 lg:mt-32">
          <div className="overflow-hidden sm:rounded-[18px]">
            <Imagem foto={f} prioridade sizes="(min-width: 1024px) 600px, 100vw" className="aspect-[4/3] w-full object-cover object-[58%_50%] lg:aspect-[4/3.4]" />
          </div>
          <figcaption className="px-4 pb-6 pt-3 text-[.8125rem] text-[#B9B2A5] sm:px-0">
            {f.legenda}, {CONFIG.endereco.complemento}, {CONFIG.endereco.edificio}
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
