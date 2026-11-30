import type { ReactNode } from 'react'
import { linkWhatsapp } from '../config'

export function IconeWhatsapp({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`icone ${className}`} aria-hidden="true" focusable="false" fill="none"
      stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3.5 20.5l1.3-4.1a8.5 8.5 0 1 1 3.1 3l-4.4 1.1z" />
      <path d="M9.2 8.4c.2-.5.5-.6.9-.6h.5c.2 0 .4.1.5.4l.7 1.7c.1.2 0 .5-.1.6l-.5.6c-.1.2-.1.4 0 .6.6 1 1.4 1.8 2.4 2.4.2.1.4.1.6 0l.6-.5c.2-.1.4-.2.6-.1l1.7.7c.3.1.4.3.4.5v.5c0 .4-.2.7-.6.9-.6.3-1.3.4-2 .2-2.4-.7-4.4-2.7-5.1-5.1-.2-.7-.1-1.4.2-2z" />
    </svg>
  )
}

type BotaoWaProps = {
  children?: ReactNode
  variante?: 'solido' | 'contorno' | 'claro'
  mensagem?: string
  className?: string
}

export function BotaoWhatsapp({ children = 'Agendar pelo WhatsApp', variante = 'solido', mensagem, className = '' }: BotaoWaProps) {
  return (
    <a
      className={`botao botao--${variante} ${className}`}
      href={linkWhatsapp(mensagem)}
      target="_blank"
      rel="noopener noreferrer"
    >
      <IconeWhatsapp />
      <span>{children}</span>
      <span className="sr-only"> (abre o WhatsApp em nova aba)</span>
    </a>
  )
}

export function BotaoLink({ href, children, variante = 'contorno', externo, className = '' }: {
  href: string
  children: ReactNode
  variante?: 'solido' | 'contorno' | 'claro' | 'texto'
  externo?: boolean
  className?: string
}) {
  return (
    <a
      className={`botao botao--${variante} ${className}`}
      href={href}
      {...(externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      <span>{children}</span>
      {externo && <span className="sr-only"> (abre em nova aba)</span>}
    </a>
  )
}
