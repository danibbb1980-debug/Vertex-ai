import { CONFIG } from '../config'

type CaduceuProps = {
  className?: string
  /** "cor": esmeralda + raio dourado (logo). "traco": uma cor só, para textura tom sobre tom. */
  variante?: 'cor' | 'traco'
  espessura?: number
}

/** Caduceu redesenhado em traço fino: haste, asas, duas serpentes em S e o raio no centro. */
export function Caduceu({ className, variante = 'cor', espessura = 1.6 }: CaduceuProps) {
  const traco = variante === 'cor' ? 'var(--c-esmeralda)' : 'currentColor'
  const raio = variante === 'cor' ? 'var(--c-dourado)' : 'none'
  return (
    <svg
      viewBox="0 0 48 80"
      className={className}
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke={traco}
      strokeWidth={espessura}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* haste */}
      <circle cx="24" cy="6" r="2.4" />
      <path d="M24 9 V76" />
      {/* asas */}
      <path d="M24 15 C18 9 10 8 3 10 C8 12 11 14 13 16.5 C10 16.5 7.5 17.5 5.5 19.5 C11 20 17.5 20 24 19" />
      <path d="M24 15 C30 9 38 8 45 10 C40 12 37 14 35 16.5 C38 16.5 40.5 17.5 42.5 19.5 C37 20 30.5 20 24 19" />
      {/* serpentes */}
      <path d="M16.5 24 Q20 20.5 24 22.5 C34 26 34 34 24 38 C14 42 14 50 24 54 C31 57 31 63 24 68" />
      <path d="M31.5 24 Q28 20.5 24 22.5 C14 26 14 34 24 38 C34 42 34 50 24 54 C17 57 17 63 24 68" />
      {/* raio */}
      {variante === 'cor' && (
        <path d="M27.5 27 L19.5 41 L24.6 41 L20.5 55 L30 37.5 L24.8 37.5 Z" fill={raio} stroke="none" />
      )}
    </svg>
  )
}

/** Marca tipográfica: caduceu + "FISIOCLÍNICA" leve + "ANDREZA POVEDA" pesado. */
export function MarcaTipografica({ claro = false, className = '' }: { claro?: boolean; className?: string }) {
  return (
    <span className={`marca ${claro ? 'marca--claro' : ''} ${className}`}>
      <Caduceu className="marca__icone" />
      <span className="marca__barra" aria-hidden="true" />
      <span className="marca__texto">
        <span className="marca__leve">{CONFIG.marca.linhaLeve}</span>{' '}
        <span className="marca__forte">{CONFIG.marca.linhaForte}</span>
      </span>
    </span>
  )
}

/** Pequeno traço em S que se desenha sob os títulos. */
export function TracoS({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 14" className={`traco-s ${className}`} aria-hidden="true" focusable="false">
      <path
        pathLength={1}
        d="M2 7 C 17 -1, 32 -1, 46 7 S 75 15, 89 7 S 108 1, 118 7"
        fill="none"
        stroke="var(--c-esmeralda)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  )
}
