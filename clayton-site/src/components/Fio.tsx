import { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { m as motion, useReducedMotion } from 'motion/react'

const EASE = [0.65, 0, 0.25, 1] as const

/**
 * Assinatura do site: o fio da continuidade.
 * Um fio dourado se desenha uma única vez da esquerda para a direita, atrás do nome,
 * e termina num ponto que assenta. O caminho é calculado em pixels reais (sem distorção).
 */
export function NomeComFio({ nome }: { nome: string }) {
  const reduz = useReducedMotion()
  const boxRef = useRef<HTMLSpanElement>(null)
  const [dim, setDim] = useState<{ w: number; h: number; ext: number } | null>(null)

  useLayoutEffect(() => {
    const el = boxRef.current
    if (!el) return
    const medir = () => {
      const r = el.getBoundingClientRect()
      // largura real do nome = borda direita da palavra mais longa (o bloco pode ocupar a coluna toda)
      const palavras = Array.from(el.querySelectorAll<HTMLElement>('[data-palavra]'))
      const direita = palavras.length ? Math.max(...palavras.map((p) => p.getBoundingClientRect().right)) : r.right
      setDim({ w: direita - r.left + 14, h: r.height, ext: Math.max(r.left, 0) + 4 })
    }
    medir()
    const ro = new ResizeObserver(medir)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const palavras = nome.split(' ')

  let d = ''
  if (dim) {
    const { w, h, ext } = dim
    const total = w + ext
    const y0 = h * 0.62
    const y1 = h * 0.5
    // começa fora da coluna (borda da tela) e ondula levemente até o fim do nome
    d = `M 0 ${y0} C ${total * 0.22} ${y0 + h * 0.06}, ${total * 0.38} ${h * 0.36}, ${total * 0.56} ${h * 0.46} S ${total * 0.86} ${h * 0.6}, ${total} ${y1}`
  }

  return (
    <span ref={boxRef} className="relative inline-block">
      {dim && (
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute top-0 overflow-visible"
          style={{ left: -dim.ext, width: dim.w + dim.ext, height: dim.h }}
          viewBox={`0 0 ${dim.w + dim.ext} ${dim.h}`}
        >
          <motion.path
            d={d}
            fill="none"
            stroke="var(--color-ouro)"
            strokeWidth={1.25}
            strokeLinecap="round"
            initial={reduz ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.8, ease: EASE, delay: 0.25 }}
          />
          <motion.circle
            cx={dim.w + dim.ext}
            cy={dim.h * 0.5}
            r={5}
            fill="var(--color-ouro)"
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            initial={reduz ? false : { scale: 0, opacity: 0, y: -6 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ delay: 1.95, type: 'spring', stiffness: 260, damping: 14 }}
          />
        </svg>
      )}
      <span className="relative">
        {palavras.map((p, i) => (
          <Fragment key={p + i}>
          <span className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom">
            <motion.span
              data-palavra
              className="inline-block"
              initial={reduz ? false : { y: '108%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1], delay: 0.15 + i * 0.12 }}
            >
              {p}
            </motion.span>
          </span>
          {i < palavras.length - 1 && ' '}
          </Fragment>
        ))}
      </span>
    </span>
  )
}

/** Mecanismo recorrente: um pequeno fio com ponto que se desenha sob o título ao entrar na tela. */
export function FioPequeno({ claro = false, className = '' }: { claro?: boolean; className?: string }) {
  const reduz = useReducedMotion()
  const ref = useRef<SVGSVGElement>(null)
  const [visto, setVisto] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || reduz) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisto(true)
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -15% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [reduz])
  const ativo = reduz || visto
  const cor = claro ? 'var(--color-ouro)' : 'var(--color-ouro-texto)'
  return (
    <svg ref={ref} aria-hidden="true" viewBox="0 0 88 12" className={`h-3 w-[88px] overflow-visible ${className}`}>
      <motion.path
        d="M1 7 C 20 9, 34 3, 52 5 S 70 8, 78 6"
        fill="none"
        stroke={cor}
        strokeWidth="1.2"
        strokeLinecap="round"
        initial={reduz ? false : { pathLength: 0 }}
        animate={{ pathLength: ativo ? 1 : 0 }}
        transition={{ duration: 0.9, ease: EASE }}
      />
      <motion.circle
        cx="83"
        cy="6"
        r="2.6"
        fill={cor}
        initial={reduz ? false : { opacity: 0 }}
        animate={{ opacity: ativo ? 1 : 0 }}
        transition={{ delay: 0.8, duration: 0.3 }}
      />
    </svg>
  )
}

export function Titulo({
  children,
  id,
  claro = false,
  className = '',
}: {
  children: React.ReactNode
  id?: string
  claro?: boolean
  className?: string
}) {
  return (
    <div className={className}>
      <h2
        id={id}
        className={`text-[clamp(2.25rem,4.6vw,3.6rem)] leading-[1.02] tracking-[-0.02em] font-[420] ${claro ? 'text-marfim' : 'text-marinho'}`}
      >
        {children}
      </h2>
      <FioPequeno claro={claro} className="mt-4" />
    </div>
  )
}
