import { motion, useInView, useReducedMotion } from 'motion/react'
import { useRef, type ReactNode } from 'react'
import fotos from './fotos.gen.json'
import { CONFIG } from './config'

const FOTOS = fotos as Record<string, { w: number; h: number }>
export const temFoto = (nome: string) => Boolean(nome && FOTOS[nome])
export const listaFotos = () => Object.keys(FOTOS)

/** Foto otimizada; não renderiza nada se o arquivo não existir. */
export function Foto({
  nome,
  className = '',
  sizes = '(min-width: 1024px) 50vw, 100vw',
  prioridade = false,
  comLegenda = false,
}: {
  nome: string
  className?: string
  sizes?: string
  prioridade?: boolean
  /** Quando a figura já tem legenda visível, a imagem não repete o texto. */
  comLegenda?: boolean
}) {
  const f = FOTOS[nome]
  if (!f) return null
  const alt = comLegenda ? '' : CONFIG.legendas[nome] ?? 'Foto do espaço da FisioEquilíbrio'
  return (
    <img
      src={`/fotos/${nome}-640.webp`}
      srcSet={`/fotos/${nome}-640.webp 640w, /fotos/${nome}-1200.webp 1200w`}
      sizes={sizes}
      width={f.w}
      height={f.h}
      alt={alt}
      loading={prioridade ? 'eager' : 'lazy'}
      fetchPriority={prioridade ? 'high' : 'auto'}
      decoding="async"
      className={`block w-full object-cover ${className}`}
    />
  )
}

/** Pequeno arco duplo (azul e dourado) que se desenha uma vez sob os títulos. */
export function ArcoDuplo({ claro = false }: { claro?: boolean }) {
  const ref = useRef<SVGSVGElement>(null)
  const visto = useInView(ref, { once: true, margin: '0px 0px -15% 0px' })
  const reduz = useReducedMotion()
  const estado = { strokeDashoffset: reduz || visto ? 0 : 1 }
  const t = (d: number) => (reduz ? { duration: 0 } : { duration: 0.9, delay: d, ease: [0.65, 0, 0.35, 1] as const })
  return (
    <svg ref={ref} width="64" height="18" viewBox="0 0 64 18" fill="none" aria-hidden="true" className="mt-4 block">
      <motion.path
        d="M2 4 C 10 18, 46 20, 62 6"
        stroke={claro ? '#9cc3cc' : 'var(--color-petroleo)'}
        strokeWidth="1.6"
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray="1"
        initial={{ strokeDashoffset: reduz ? 0 : 1 }}
        animate={estado}
        transition={t(0)}
      />
      <motion.path
        d="M6 12 C 18 2, 44 0, 60 12"
        stroke={claro ? 'var(--color-dourado-claro)' : 'var(--color-dourado)'}
        strokeWidth="1.6"
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray="1"
        initial={{ strokeDashoffset: reduz ? 0 : 1 }}
        animate={estado}
        transition={t(0.15)}
      />
    </svg>
  )
}

/** Título de seção com revelação por linha (máscara). */
export function Titulo({
  id,
  linhas,
  rotulo,
  claro = false,
  className = '',
}: {
  id: string
  linhas: string[]
  rotulo?: string
  claro?: boolean
  className?: string
}) {
  const ref = useRef<HTMLHeadingElement>(null)
  const visto = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const reduz = useReducedMotion()
  return (
    <div className={className}>
      {rotulo && (
        <p className={`rotulo mb-5 ${claro ? 'text-dourado-claro' : 'text-dourado'}`} style={{ color: claro ? undefined : '#77591c' }}>
          {rotulo}
        </p>
      )}
      <h2 ref={ref} id={id} className={`display text-[2.35rem] sm:text-5xl lg:text-[3.6rem] ${claro ? 'text-marfim' : 'text-petroleo'}`}>
        {linhas.map((l, i) => (
          <span key={i} className="mascara">
            <motion.span
              className="block"
              initial={{ y: reduz ? 0 : '105%' }}
              animate={{ y: reduz || visto ? 0 : '105%' }}
              transition={reduz ? { duration: 0 } : { duration: 0.8, delay: i * 0.09, ease: [0.22, 1, 0.36, 1] }}
            >
              {l}
            </motion.span>
          </span>
        ))}
      </h2>
      <ArcoDuplo claro={claro} />
    </div>
  )
}

export function IconeWhats({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91A9.85 9.85 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23a8.2 8.2 0 0 1 8.23 8.24c0 4.54-3.7 8.23-8.23 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.7-.81-.22-.08-.39-.12-.55.13-.17.24-.64.8-.78.97-.15.16-.29.18-.54.06a6.7 6.7 0 0 1-3.37-2.95c-.25-.44.25-.41.72-1.36.08-.16.04-.3-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.66.31c-.22.25-.86.84-.86 2.05s.88 2.38 1 2.54c.13.17 1.74 2.65 4.2 3.72 1.56.67 2.17.73 2.95.62.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  )
}

export function Secao({
  id,
  rotuloId,
  children,
  className = '',
}: {
  id: string
  rotuloId: string
  children: ReactNode
  className?: string
}) {
  return (
    <section id={id} aria-labelledby={rotuloId} className={className}>
      {children}
    </section>
  )
}
