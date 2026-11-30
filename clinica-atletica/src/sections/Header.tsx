import { useEffect, useRef, useState } from 'react'
import { CONFIG, waLink } from '../config'
import { IconWhatsApp, Mark } from '../components/Brand'

const LINKS = [
  { href: '#atuacao', label: 'Atuação', on: CONFIG.secoes.atuacao },
  { href: '#clinica', label: 'A clínica', on: CONFIG.secoes.clinica },
  { href: '#duvidas', label: 'Dúvidas', on: CONFIG.secoes.duvidas },
  { href: '#contato', label: 'Contato', on: CONFIG.secoes.contato },
  { href: '#profissionais', label: 'Para profissionais', on: CONFIG.secoes.profissionais },
].filter((l) => l.on)

export function Header() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const btnRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        btnRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    document.body.classList.add('no-scroll')
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.classList.remove('no-scroll')
    }
  }, [open])

  return (
    <header className={`header ${solid || open ? 'header--solid' : ''}`}>
      <div className="wrap header__in">
        <a href="#topo" className="header__brand" aria-label="Clínica Atlética, voltar ao início">
          <Mark className="header__mark" />
          <span className="header__name">ATLÉTICA</span>
        </a>
        <nav aria-label="Principal" className="header__nav">
          <ul>
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <a className="btn btn--solid btn--sm header__cta" href={CONFIG.secoes.agendar ? '#agendar' : waLink()}>
          <IconWhatsApp className="btn__icon" />
          <span>Agendar pelo WhatsApp</span>
        </a>
        <button
          ref={btnRef}
          className="header__toggle"
          aria-expanded={open}
          aria-controls="menu-movel"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? 'Fechar menu' : 'Abrir menu'}</span>
          <span className={`burger ${open ? 'burger--x' : ''}`} aria-hidden="true">
            <i />
            <i />
          </span>
        </button>
      </div>
      <div id="menu-movel" className={`mobile-menu ${open ? 'is-open' : ''}`} hidden={!open}>
        <ul>
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            </li>
          ))}
          {CONFIG.secoes.agendar && (
            <li>
              <a href="#agendar" onClick={() => setOpen(false)}>
                Solicitar agendamento
              </a>
            </li>
          )}
        </ul>
        <a className="btn btn--solid" href={waLink()} target="_blank" rel="noopener noreferrer">
          <IconWhatsApp className="btn__icon" />
          <span>Agendar pelo WhatsApp</span>
        </a>
      </div>
    </header>
  )
}
