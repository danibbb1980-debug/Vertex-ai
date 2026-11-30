import { useEffect, useState } from 'react'
import { CONFIG } from '../config'
import { MarcaTipografica } from './Marca'
import { BotaoLink, BotaoWhatsapp } from './Botoes'

const LINKS = [
  { href: '#atendimento', rotulo: 'Atendimento', on: CONFIG.secoes.atendimento },
  { href: '#clinica', rotulo: 'A clínica', on: CONFIG.secoes.clinica },
  { href: '#como-funciona', rotulo: 'Como funciona', on: CONFIG.secoes.comoFunciona },
  { href: '#duvidas', rotulo: 'Dúvidas', on: CONFIG.secoes.duvidas },
  { href: '#agendar', rotulo: 'Agendar', on: CONFIG.secoes.agendar },
  { href: '#contato', rotulo: 'Contato', on: CONFIG.secoes.contato },
].filter((l) => l.on)

export function Cabecalho() {
  const [rolou, setRolou] = useState(false)
  const [aberto, setAberto] = useState(false)

  useEffect(() => {
    const onScroll = () => setRolou(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!aberto) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setAberto(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [aberto])

  return (
    <div className={`topo ${rolou || aberto ? 'topo--solido' : ''}`}>
      {CONFIG.rascunho && (
        <p className="rascunho" role="note">
          Rascunho para avaliação. Informações sujeitas a confirmação.
        </p>
      )}
      <header className="cabecalho envelope">
        <a href="#inicio" className="cabecalho__marca">
          <MarcaTipografica />
        </a>
        <nav aria-label="Principal" className="cabecalho__nav">
          <ul>
            {LINKS.map((l) => (
              <li key={l.href}><a href={l.href}>{l.rotulo}</a></li>
            ))}
          </ul>
        </nav>
        <BotaoWhatsapp className="cabecalho__cta" />
        <button
          type="button"
          className="cabecalho__menu"
          aria-expanded={aberto}
          aria-controls="menu-celular"
          onClick={() => setAberto((v) => !v)}
        >
          <span className="sr-only">{aberto ? 'Fechar menu' : 'Abrir menu'}</span>
          <span className={`hamburguer ${aberto ? 'is-open' : ''}`} aria-hidden="true"><i /><i /></span>
        </button>
      </header>
      <nav id="menu-celular" aria-label="Menu" className="menu-celular" hidden={!aberto}>
        <ul className="envelope">
          {LINKS.map((l) => (
            <li key={l.href}><a href={l.href} onClick={() => setAberto(false)}>{l.rotulo}</a></li>
          ))}
          <li><BotaoWhatsapp className="botao--largo" /></li>
        </ul>
      </nav>
    </div>
  )
}

/** O fio: linha esmeralda que se enrola uma vez em torno do eixo dourado. */
function Fio() {
  return (
    <svg viewBox="0 0 60 320" className="fio" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid meet">
      <line className="fio__eixo" pathLength={1} x1="30" y1="4" x2="30" y2="316"
        stroke="var(--c-dourado)" strokeWidth="1.25" strokeLinecap="round" />
      <path className="fio__linha" pathLength={1} d="M30 10 C 60 52, 60 112, 30 160 C 0 208, 0 268, 30 306"
        fill="none" stroke="var(--c-esmeralda)" strokeWidth="1.5" strokeLinecap="round" />
      <circle className="fio__ponto" cx="30" cy="306" r="3.2" fill="var(--c-esmeralda)" />
    </svg>
  )
}

export function Hero() {
  const forte = CONFIG.marca.linhaForte.split(' ')
  return (
    <section id="inicio" className="hero" aria-labelledby="titulo-hero">
      <div className="envelope hero__grade">
        <p className="hero__eyebrow">
          {[...CONFIG.marca.descritor, CONFIG.marca.cidade].map((t, i) => (
            <span key={t} className="hero__item">{i > 0 && <span aria-hidden="true"> · </span>}{t}</span>
          ))}
        </p>

        <div className="hero__nome">
          <Fio />
          <h1 id="titulo-hero" className="hero__h1">
            <span className="hero__leve">{CONFIG.marca.linhaLeve}</span>{' '}
            {forte.map((p, i) => (
              <span className="mascara hero__forte" key={p}>
                <span className="mascara__interno hero__sobe" style={{ animationDelay: `${700 + i * 140}ms` }}>{p}</span>{' '}
              </span>
            ))}
          </h1>
        </div>

        <div className="hero__apoio">
          <p className="hero__sub">
            Atendimento com hora marcada, de segunda a sexta. Peça o seu horário pelo WhatsApp.
          </p>
          <div className="acoes">
            <BotaoWhatsapp />
            <BotaoLink href="#clinica">Conhecer a clínica</BotaoLink>
          </div>
        </div>
      </div>
    </section>
  )
}
