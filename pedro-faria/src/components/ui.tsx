import { m as motion, useInView, useReducedMotion } from 'motion/react'
import { useRef, type ReactNode } from 'react'

const EXPO_OUT = [0.19, 1, 0.22, 1] as const

/**
 * Título de seção com revelação por linha (máscara) e o fio de luz que se
 * desenha sob ele ao entrar na viewport. Adaptado do "Text Reveal (Mask)"
 * do 21st.dev (soralabs): linhas explícitas em vez de medição, sem stagger por palavra.
 */
export function TituloSecao({
  id,
  linhas,
  rotulo,
  as: Tag = 'h2',
  className = '',
  claro = false,
  semFio = false,
}: {
  id?: string
  linhas: string[]
  rotulo?: string
  as?: 'h2' | 'h3'
  className?: string
  claro?: boolean
  semFio?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const visto = useInView(ref, { once: true, margin: '0px 0px -15% 0px' })
  const reduzir = useReducedMotion()
  const animar = !reduzir

  return (
    <div ref={ref}>
      {rotulo && (
        <p className={`rotulo mb-5 ${claro ? 'text-steel' : 'text-pine-light'}`}>{rotulo}</p>
      )}
      <Tag id={id} className={className}>
        {linhas.map((linha, i) => (
          <span key={i} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
            <motion.span
              className="block"
              initial={animar ? { y: '105%' } : false}
              animate={animar ? (visto ? { y: '0%' } : { y: '105%' }) : undefined}
              transition={{ duration: 0.9, ease: EXPO_OUT, delay: i * 0.09 }}
            >
              {linha}
              {i < linhas.length - 1 ? ' ' : ''}
            </motion.span>
          </span>
        ))}
      </Tag>
      {!semFio && (
        <motion.div
          aria-hidden
          className="fio mt-7 w-40 origin-left md:w-56"
          initial={animar ? { scaleX: 0 } : false}
          animate={animar ? (visto ? { scaleX: 1 } : { scaleX: 0 }) : undefined}
          transition={{ duration: 1.2, ease: [0.65, 0, 0.35, 1], delay: 0.25 }}
        />
      )}
    </div>
  )
}

/** Silhueta estilizada da articulação do joelho (fêmur, patela, tíbia, fíbula), só traço. */
export function Articulacao({ className = '', traco = 1.4 }: { className?: string; traco?: number }) {
  return (
    <svg
      viewBox="0 0 400 640"
      fill="none"
      stroke="currentColor"
      strokeWidth={traco}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {/* fêmur */}
      <path d="M150 0 C156 90 158 170 152 236 C147 284 150 318 178 340 C206 360 252 358 278 338 C300 320 302 290 286 270 C270 250 252 244 246 226 C238 168 240 86 246 0" />
      <path d="M176 342 C190 330 214 326 232 336" opacity=".6" />
      {/* patela */}
      <path d="M300 236 C318 244 326 276 320 306 C314 330 298 340 288 332 C280 300 282 262 300 236 Z" />
      {/* tíbia */}
      <path d="M150 392 C182 378 246 376 290 392 C292 410 280 424 262 434 C252 500 250 570 252 640" />
      <path d="M150 392 C150 412 164 428 182 438 C188 500 188 570 184 640" />
      <path d="M176 402 C204 396 238 396 266 404" opacity=".5" />
      {/* fíbula */}
      <path d="M286 446 C298 450 302 462 296 474 C292 530 292 590 296 640" opacity=".7" />
      <path d="M276 470 C276 530 276 590 280 640" opacity=".45" />
    </svg>
  )
}

export function IconeWhatsApp({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false" fill="currentColor">
      <path d="M12.04 2C6.58 2 2.15 6.43 2.15 11.89c0 1.75.46 3.45 1.32 4.95L2 22l5.3-1.39a9.86 9.86 0 0 0 4.73 1.2h.01c5.46 0 9.89-4.43 9.89-9.89 0-2.64-1.03-5.12-2.9-6.99A9.82 9.82 0 0 0 12.04 2Zm0 18.13h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.15.83.84-3.07-.2-.31a8.2 8.2 0 0 1-1.26-4.37c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.24-8.22 8.24Zm4.52-6.16c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.13-.56-1.35-.76-1.85-.2-.48-.41-.42-.56-.43h-.48a.92.92 0 0 0-.66.31c-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.13.16 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29Z" />
    </svg>
  )
}

export function IconeInstagram({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function LinkExterno({
  href,
  children,
  className = '',
  ...rest
}: {
  href: string
  children: ReactNode
  className?: string
  'aria-label'?: string
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} {...rest}>
      {children}
    </a>
  )
}
