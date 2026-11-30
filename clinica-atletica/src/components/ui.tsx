import { useEffect, useRef, useState, type ReactNode } from 'react'
import { IconWhatsApp } from './Brand'
import { waLink } from '../config'

/** Marca "is-in" quando o elemento entra na viewport (uma vez). */
export function useInView<T extends Element>(threshold = 0.35) {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || inView) return
    if (!('IntersectionObserver' in window)) return setInView(true)
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true)
          io.disconnect()
        }
      },
      { threshold },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [inView, threshold])
  return [ref, inView] as const
}

/**
 * Título de seção com os dois únicos mecanismos recorrentes do site:
 * (a) revelação por linha (máscara) e (b) o corte diagonal dourado que se desenha.
 */
export function SectionTitle({
  id,
  rotulo,
  linhas,
  as: Tag = 'h2',
  className = '',
}: {
  id?: string
  rotulo?: string
  linhas: ReactNode[]
  as?: 'h2' | 'h3'
  className?: string
}) {
  const [ref, inView] = useInView<HTMLDivElement>()
  return (
    <div ref={ref} className={`stitle ${inView ? 'is-in' : ''} ${className}`}>
      {rotulo && <p className="label">{rotulo}</p>}
      <Tag id={id} className="stitle__h">
        {linhas.map((l, i) => (
          <span className="mask-line" key={i}>
            <span style={{ transitionDelay: `${i * 90}ms` }}>{l}</span>
          </span>
        ))}
      </Tag>
      <svg className="cut-stroke" viewBox="0 0 120 12" aria-hidden="true" preserveAspectRatio="none">
        <path d="M0 11 L8 1 L120 1" pathLength={1} />
      </svg>
    </div>
  )
}

export function WaButton({
  msg,
  children = 'Agendar pelo WhatsApp',
  variant = 'solid',
  className = '',
}: {
  msg?: string
  children?: ReactNode
  variant?: 'solid' | 'line' | 'light'
  className?: string
}) {
  return (
    <a className={`btn btn--${variant} ${className}`} href={waLink(msg)} target="_blank" rel="noopener noreferrer">
      <IconWhatsApp className="btn__icon" />
      <span>{children}</span>
    </a>
  )
}
