import { useRef, type ReactNode } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { CONFIG, waLink } from '../config'

/* ---------- Marca: círculo azul-petróleo, arco verde que apoia um ponto ---------- */
export function Simbolo({ size = 40, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <circle cx="32" cy="32" r="30" fill="#1B5468" />
      <path d="M13 29c3 17 35 17 38 0" fill="none" stroke="#8CC63F" strokeWidth="5" strokeLinecap="round" />
      <circle cx="32" cy="29" r="6.5" fill="#8CC63F" />
    </svg>
  )
}

export function Marca({ claro = false }: { claro?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <Simbolo size={42} />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[1.45rem] font-light tracking-[-0.01em] ${claro ? 'text-white' : 'text-petroleo'}`}>
          {CONFIG.marca.nome}
        </span>
        <span className={`mt-1 font-display text-[0.68rem] tracking-[0.32em] ${claro ? 'text-limao' : 'text-oliva'}`}>
          {CONFIG.marca.descritor}
        </span>
      </span>
    </span>
  )
}

/* ---------- Pequeno arco com ponto que se desenha sob cada título ---------- */
export function ArcoPequeno({ ativo, escuro = false }: { ativo: boolean; escuro?: boolean }) {
  const reduz = useReducedMotion()
  const mostrar = reduz || ativo
  return (
    <svg width="76" height="22" viewBox="0 0 76 22" aria-hidden="true" className="mt-4 block overflow-visible">
      <motion.path
        d="M2 4 Q38 30 74 4"
        fill="none"
        stroke={escuro ? '#B8CFCB' : '#1B5468'}
        strokeWidth="1.5"
        strokeLinecap="round"
        initial={reduz ? false : ({ pathLength: 0 } as any)}
        animate={({ pathLength: mostrar ? 1 : 0 } as any)}
        transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
      />
      <motion.circle
        cx="38" cy="10" r="4" fill="#8CC63F"
        initial={reduz ? false : { opacity: 0, y: -8 }}
        animate={mostrar ? { opacity: 1, y: 0 } : { opacity: 0, y: -8 }}
        transition={{ delay: reduz ? 0 : 0.75, duration: 0.4, ease: 'easeOut' }}
      />
    </svg>
  )
}

/* ---------- Título de seção: revelação por linha (máscara) + arco ---------- */
export function TituloSecao({
  id, linhas, escuro = false, className = '',
}: { id: string; linhas: string[]; escuro?: boolean; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null)
  const visto = useInView(ref, { once: true, margin: '0px 0px -15% 0px' })
  const reduz = useReducedMotion()
  return (
    <div className={className}>
      <h2
        id={id}
        ref={ref}
        className={`font-display text-[2.35rem] font-light leading-[1.04] tracking-[-0.025em] sm:text-5xl lg:text-[3.6rem] ${escuro ? 'text-white' : 'text-petroleo'}`}
      >
        {linhas.map((l, i) => (
          <span key={i} className="block overflow-hidden pb-[0.08em]">
            <motion.span
              className="block"
              initial={reduz ? false : { y: '105%' }}
              animate={reduz || visto ? { y: '0%' } : { y: '105%' }}
              transition={{ duration: 0.8, delay: i * 0.09, ease: [0.22, 1, 0.36, 1] }}
            >
              {l}
            </motion.span>
          </span>
        ))}
      </h2>
      <ArcoPequeno ativo={visto} escuro={escuro} />
    </div>
  )
}

/* ---------- Ícone do WhatsApp (traço fino, único ícone recorrente) ---------- */
export function IconeWa({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3.5 20.5l1.3-4.1A8.5 8.5 0 1 1 8 19.4z" />
      <path d="M9 8.6c.2-.5.5-.6.8-.6h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .5-.1.6l-.5.6c-.1.1-.2.3-.1.5.6 1.1 1.5 2 2.6 2.6.2.1.4 0 .5-.1l.6-.6c.2-.2.4-.2.6-.1l1.6.8c.2.1.3.3.3.5v.4c0 .4-.2.8-.6 1-1 .5-2.4.3-4-.7-1.7-1-2.9-2.5-3.5-3.9-.4-1-.4-1.9.1-2.8z" />
    </svg>
  )
}

type BotaoProps = { href: string; children: ReactNode; variante?: 'cheio' | 'linha' | 'claro' | 'linhaClara'; externo?: boolean; className?: string; ariaLabel?: string }
export function Botao({ href, children, variante = 'cheio', externo = false, className = '', ariaLabel }: BotaoProps) {
  const base = 'group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full px-6 font-display text-[1rem] tracking-[0.01em] transition-[background-color,color,border-color] duration-200'
  const v = {
    cheio: 'bg-petroleo text-white hover:bg-petroleo-fundo',
    linha: 'border border-petroleo/40 text-petroleo hover:border-petroleo hover:bg-white/60',
    claro: 'bg-white text-petroleo-fundo hover:bg-faixa',
    linhaClara: 'border border-white/40 text-white hover:border-limao',
  }[variante]
  return (
    <a href={href} className={`${base} ${v} ${className}`} aria-label={ariaLabel}
      {...(externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {children}
    </a>
  )
}

export function BotaoWa({ variante = 'cheio', texto = 'Agendar pelo WhatsApp', className = '' }: { variante?: BotaoProps['variante']; texto?: string; className?: string }) {
  return (
    <Botao href={waLink()} externo variante={variante} className={className} ariaLabel={`${texto} (abre o WhatsApp em nova aba)`}>
      <IconeWa />
      {texto}
    </Botao>
  )
}

/* ---------- Foto responsiva (renderiza nada se o caminho estiver vazio) ---------- */
export function Foto({ src, alt, w, h, className = '', posicao = 'center', prioridade = false, sizes = '(min-width: 1024px) 40vw, 100vw' }: {
  src: string; alt: string; w: number; h: number; className?: string; posicao?: string; prioridade?: boolean; sizes?: string
}) {
  if (!src) return null
  return (
    <picture>
      <source type="image/webp" srcSet={`${src}-640.webp 640w, ${src}.webp ${w}w`} sizes={sizes} />
      <img
        src={`${src}.jpg`} alt={alt} width={w} height={h}
        loading={prioridade ? 'eager' : 'lazy'} decoding="async"
        {...(prioridade ? { fetchpriority: 'high' } : {})}
        className={`h-full w-full object-cover ${className}`} style={{ objectPosition: posicao }}
      />
    </picture>
  )
}
