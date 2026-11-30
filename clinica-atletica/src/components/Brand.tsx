/**
 * A marca da Clínica Atlética redesenhada em vetor a partir do arquivo original:
 * um "A" de dois blocos — a barra diagonal e o triângulo recortado.
 * Coordenadas medidas sobre a referência (sobreposição de 99%).
 */
export const MARK_VIEWBOX = '0 0 850 801'
export const MARK_BAR = '431,0 524,177 178,801 0,801'
export const MARK_TRI = '599,322 850,801 691,801 627,673 403,673'

export function Mark({ className = '', title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox={MARK_VIEWBOX}
      className={className}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      fill="currentColor"
    >
      <polygon points={MARK_BAR} />
      <polygon points={MARK_TRI} />
    </svg>
  )
}

/** Palavra ATLÉTICA: os dois "A" são a própria marca; o miolo é tipografia condensada angular. */
export function Wordmark({ className = '', descritor = false }: { className?: string; descritor?: boolean }) {
  return (
    <span className={`wordmark ${className}`} role="img" aria-label="Atlética">
      <span className="wordmark__row" aria-hidden="true">
        <Mark className="wordmark__a" />
        <span className="wordmark__mid">TLÉTIC</span>
        <Mark className="wordmark__a wordmark__a--end" />
      </span>
      {descritor && (
        <span className="wordmark__desc" aria-hidden="true">
          Ortopedia · Reabilitação · Esporte
        </span>
      )}
    </span>
  )
}

export function IconWhatsApp({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.3z" strokeLinejoin="round" />
      <path d="M9 8.6c0 3 2.4 6.4 6.4 6.4l1-1.3-1.9-1-.9.8a4.5 4.5 0 0 1-2.9-2.9l.8-.9-1-1.9z" strokeLinejoin="round" />
    </svg>
  )
}
