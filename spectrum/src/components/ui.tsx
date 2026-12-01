import { useEffect, useRef, useState, type ReactNode } from 'react'
import { waLink } from '../config'

/** Marca o elemento como visível uma única vez (para revelações e anéis dos títulos). */
export function useInViewOnce<T extends Element>(margin = '0px 0px -12% 0px') {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) return setInView(true)
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true)
          io.disconnect()
        }
      },
      { rootMargin: margin },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [margin])
  return { ref, inView }
}

/** Título de seção: linhas reveladas por máscara + pequeno anel que se desenha. */
export function SectionTitle({
  id,
  lines,
  dark = false,
  size = 'lg',
}: {
  id: string
  lines: string[]
  dark?: boolean
  size?: 'lg' | 'md'
}) {
  const { ref, inView } = useInViewOnce<HTMLHeadingElement>()
  return (
    <div className={`flex items-start gap-3 ${inView ? 'is-in' : ''}`}>
      <svg className="title-ring mt-[0.55em] shrink-0" width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
        <circle
          cx="10"
          cy="10"
          r="8"
          fill="none"
          stroke={dark ? '#27BFCB' : '#16808B'}
          strokeWidth="1.5"
          pathLength={1}
          transform="rotate(-90 10 10)"
        />
      </svg>
      <h2
        ref={ref}
        id={id}
        className={`display ${size === 'lg' ? 'text-[2.4rem] sm:text-[3.2rem] lg:text-[4rem]' : 'text-[2rem] sm:text-[2.5rem]'} ${
          dark ? 'text-white' : 'text-deep'
        }`}
      >
        {lines.map((l) => (
          <span className="reveal-line" key={l}>
            <span>{l}</span>
          </span>
        ))}
      </h2>
    </div>
  )
}

export function ChatIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M20.5 11.6a8.4 8.4 0 0 1-12.3 7.4L3.5 20.5l1.6-4.5A8.4 8.4 0 1 1 20.5 11.6Z" />
      <path d="M9 9.4c0 3 2.6 5.6 5.6 5.6l1.1-1.4-1.9-.9-.8.8a4.4 4.4 0 0 1-2.5-2.5l.8-.8-.9-1.9L9 9.4Z" />
    </svg>
  )
}

export function BtnRing() {
  return (
    <svg className="btn-ring h-3.5 w-3.5" viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="10" r="7.5" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="30 17.1" />
    </svg>
  )
}

export function WhatsButton({
  children = 'Agendar pelo WhatsApp',
  variant = 'primary',
  text,
  className = '',
}: {
  children?: ReactNode
  variant?: 'primary' | 'ghost'
  text?: string
  className?: string
}) {
  return (
    <a
      href={waLink(text)}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn ${variant === 'primary' ? 'btn-primary' : 'btn-ghost'} ${className}`}
    >
      <ChatIcon />
      <span>{children}</span>
      <span className="sr-only"> (abre o WhatsApp em nova aba)</span>
    </a>
  )
}
