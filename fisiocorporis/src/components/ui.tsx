import { useEffect, useRef, useState, type ReactNode } from 'react'
import { waLink } from '../config'

/* ---------- visibilidade (dispara uma vez) ---------- */
export function useVisivel<T extends Element>(margem = '0px 0px -12% 0px') {
  const ref = useRef<T>(null)
  const [visivel, setVisivel] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || visivel) return
    if (!('IntersectionObserver' in window)) return setVisivel(true)
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisivel(true)
          io.disconnect()
        }
      },
      { rootMargin: margem },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [margem, visivel])
  return [ref, visivel] as const
}

/* ---------- símbolo da marca (vetor redesenhado a partir do material) ---------- */
export function Simbolo({ className = '', cor = '#1F5F2E', recorte = '#FBFCF9' }: { className?: string; cor?: string; recorte?: string }) {
  return (
    <svg viewBox="0 0 120 130" className={className} fill={cor} aria-hidden="true" focusable="false">
      <path d="M46 38C22 54 12 84 30 106C48 128 84 128 108 113C84 121 56 120 40 102C26 86 28 58 46 38Z" />
      <path d="M38 50C44 24 64 6 86 6C96 6 100 16 101 30C99 18 94 9 85 9C66 9 48 26 40 51Z" />
      <path d="M43 47C49 31 62 20 78 17C64 22 53 33 45 48Z" />
      <circle cx="64" cy="31" r="9" />
      <path d="M47 60C45 51 52 46 63 45C80 43.5 96 43 110 43.4L110 45C94 45.6 80 47 67 50C59 52 53 55 50 62C48.5 62.5 47.4 61.5 47 60Z" />
      <path d="M60 51L71 49.5L75 105L63 105Z" />
      <path d="M72 76C79 74.2 87 73.8 95 74.2L95 75.8C87 76 79 77 72.5 79Z" />
      <path d="M63.4 55L64.6 55L70.6 102L69.4 102Z" fill={recorte} />
    </svg>
  )
}

export function Marca({ claro = false, className = '' }: { claro?: boolean; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Simbolo
        className="h-10 w-auto shrink-0"
        cor={claro ? '#FBFCF9' : '#1F5F2E'}
        recorte={claro ? '#12391F' : '#FBFCF9'}
      />
      <span
        className={`font-display text-[1.55rem] font-extrabold uppercase leading-none tracking-[0.01em] ${claro ? 'text-papel' : 'text-floresta'}`}
      >
        Fisiocorporis
      </span>
    </span>
  )
}

/* ---------- curvas de nível (textura em fio, determinística) ---------- */
function aleatorio(semente: number) {
  let s = semente
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

export function gerarCurvas(n: number, semente: number, cx = 500, cy = 500, r0 = 60, passo = 46) {
  const rnd = aleatorio(semente)
  const harm = Array.from({ length: 4 }, (_, k) => ({ a: 0.05 + rnd() * 0.08 / (k + 1), f: rnd() * Math.PI * 2, k: k + 2 }))
  const caminhos: string[] = []
  for (let i = 0; i < n; i++) {
    const r = r0 + i * passo
    const pts: [number, number][] = []
    const N = 72
    for (let j = 0; j < N; j++) {
      const t = (j / N) * Math.PI * 2
      let m = 1
      for (const h of harm) m += h.a * Math.sin(h.k * t + h.f + i * 0.13)
      pts.push([cx + Math.cos(t) * r * m * 1.18, cy + Math.sin(t) * r * m * 0.86])
    }
    let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`
    for (let j = 0; j < N; j++) {
      const p0 = pts[(j - 1 + N) % N], p1 = pts[j], p2 = pts[(j + 1) % N], p3 = pts[(j + 2) % N]
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
      const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
      d += `C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`
    }
    caminhos.push(d + 'Z')
  }
  return caminhos
}

export function Curvas({ className = '', cor, semente = 7, n = 12, viewBox = '0 0 1000 1000' }: { className?: string; cor: string; semente?: number; n?: number; viewBox?: string }) {
  const [caminhos] = useState(() => gerarCurvas(n, semente))
  return (
    <svg viewBox={viewBox} className={className} aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid slice">
      <g fill="none" stroke={cor} strokeWidth="1.2" vectorEffect="non-scaling-stroke">
        {caminhos.map((d, i) => (
          <path key={i} d={d} vectorEffect="non-scaling-stroke" />
        ))}
      </g>
    </svg>
  )
}

/* ---------- título de seção: revelação por linha + arco que se desenha ---------- */
export function TituloSecao({
  linhas,
  id,
  claro = false,
  className = '',
  rotulo,
}: {
  linhas: string[]
  id: string
  claro?: boolean
  className?: string
  rotulo?: string
}) {
  const [ref, visivel] = useVisivel<HTMLDivElement>()
  return (
    <div ref={ref} className={`${visivel ? 'visivel' : ''} ${className}`}>
      {rotulo && <p className={`rotulo mb-5 ${claro ? 'text-[#b9dba9]' : 'text-musgo'}`}>{rotulo}</p>}
      <h2 id={id} className={`titulo-secao ${claro ? 'text-papel' : 'text-floresta'}`}>
        {linhas.map((l) => (
          <span key={l} className="linha-titulo">
            <span>{l}</span>
          </span>
        ))}
      </h2>
      <svg className="arco-titulo mt-5 h-5 w-28" viewBox="0 0 112 20" aria-hidden="true" focusable="false">
        <path d="M2 4C22 18 70 20 110 6" pathLength={1} fill="none" stroke={claro ? '#9CCB86' : '#6FA85A'} strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  )
}

/* ---------- ícones (traço fino) ---------- */
export function IconeWhats({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M3.5 20.5l1.2-4.1A8.6 8.6 0 1 1 8 19.6Z" />
      <path d="M9.2 8.4c.2-.5.7-.6 1-.4l.8 1.6c.1.3 0 .6-.2.8l-.5.5c.5 1.1 1.4 2 2.5 2.5l.5-.5c.2-.2.5-.3.8-.2l1.6.8c.3.2.3.7-.1 1-.6.6-1.5.9-2.3.6-2-.7-3.6-2.3-4.3-4.3-.3-.8 0-1.7.2-2.4Z" />
    </svg>
  )
}

export function IconeSeta() {
  return (
    <svg viewBox="0 0 22 14" className="h-3.5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true" focusable="false">
      <path className="seta-arco" d="M1 12C6 3 14 2 21 6" pathLength={30} />
    </svg>
  )
}

export function BotaoWhats({
  children = 'Agendar pelo WhatsApp',
  mensagem,
  className = 'btn btn-principal',
  rotuloAcessivel,
}: {
  children?: ReactNode
  mensagem?: string
  className?: string
  rotuloAcessivel?: string
}) {
  return (
    <a
      href={waLink(mensagem)}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={rotuloAcessivel ?? (typeof children === 'string' ? `${children} (abre em nova aba)` : undefined)}
    >
      <IconeWhats />
      <span>{children}</span>
    </a>
  )
}

export function Imagem({
  src,
  alt,
  largura,
  altura,
  sizes,
  className = '',
  prioridade = false,
}: {
  src: string
  alt: string
  largura: number
  altura: number
  sizes: string
  className?: string
  prioridade?: boolean
}) {
  return (
    <img
      src={`${src}-960.webp`}
      srcSet={`${src}-480.webp 480w, ${src}-960.webp 960w`}
      sizes={sizes}
      alt={alt}
      width={largura}
      height={altura}
      loading={prioridade ? 'eager' : 'lazy'}
      decoding="async"
      // @ts-expect-error atributo válido em HTML, ainda sem tipo no React 18
      fetchpriority={prioridade ? 'high' : 'auto'}
      className={className}
    />
  )
}
