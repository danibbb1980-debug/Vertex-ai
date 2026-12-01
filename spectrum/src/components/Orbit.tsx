// "A órbita": o anel duplo do logo com os cinco pontos ao redor.
// Geometria redesenhada a partir do logo original (viewBox 200 x 200).

export const C = 100
export const R_OUT = 64
export const R_IN = 38
export const R_DOT_ORBIT = 88
export const R_DOT = 10.5
// Ângulos (graus, sentido horário a partir das 3h). Ordem = ordem das áreas em CONFIG.atendimentos.
export const DOT_ANGLES = [320, 32, 104, 176, 248]

export const COLORS = {
  petrol: '#16808B',
  inner: '#1F96A0',
  light: '#4DB6AC',
  graphite: '#3B4448',
}

// Segmentos do anel externo [início, fim, cor]
const SEGMENTS: [number, number, string][] = [
  [210, 270, COLORS.graphite],
  [270, 338, COLORS.petrol],
  [338, 445, COLORS.graphite],
  [445, 487, COLORS.inner],
  [487, 570, COLORS.light],
]

export const dotPos = (deg: number, r = R_DOT_ORBIT) => {
  const t = (deg * Math.PI) / 180
  return { x: C + r * Math.cos(t), y: C + r * Math.sin(t) }
}

function Segments({ mono }: { mono?: string }) {
  const circ = 2 * Math.PI * R_OUT
  return (
    <>
      {SEGMENTS.map(([a, b, color]) => (
        <circle
          key={a}
          cx={C}
          cy={C}
          r={R_OUT}
          fill="none"
          stroke={mono ?? color}
          strokeWidth={9}
          strokeDasharray={`${((b - a) / 360) * circ} ${circ}`}
          transform={`rotate(${a} ${C} ${C})`}
        />
      ))}
    </>
  )
}

/** Marca estática (header, rodapé, marcadores). `lit` destaca um ponto. */
export function OrbitMark({
  size = 40,
  lit,
  mono,
  className = '',
}: {
  size?: number
  lit?: number
  mono?: string
  className?: string
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" aria-hidden="true" className={className} focusable="false">
      <Segments mono={mono} />
      <circle cx={C} cy={C} r={R_IN} fill="none" stroke={mono ?? COLORS.inner} strokeWidth={7.5} />
      {DOT_ANGLES.map((deg, i) => {
        const p = dotPos(deg)
        const on = lit === i
        return (
          <g key={deg}>
            {on && <circle cx={p.x} cy={p.y} r={R_DOT + 7} fill="none" stroke="#27BFCB" strokeWidth={3} />}
            <circle cx={p.x} cy={p.y} r={R_DOT} fill={on ? COLORS.petrol : mono ?? COLORS.graphite} />
          </g>
        )
      })}
    </svg>
  )
}

/** Órbita do hero: os anéis se desenham uma vez e os pontos surgem um a um. */
export function HeroOrbit({ labels }: { labels: string[] }) {
  return (
    <div className="relative aspect-square w-full">
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
        <defs>
          <mask id="outer-draw" maskUnits="userSpaceOnUse" x="0" y="0" width="200" height="200">
            <circle
              className="orbit-draw"
              cx={C}
              cy={C}
              r={R_OUT}
              fill="none"
              stroke="#fff"
              strokeWidth={14}
              pathLength={1}
              transform={`rotate(210 ${C} ${C})`}
            />
          </mask>
        </defs>
        {/* fios de fundo, tom sobre tom */}
        <circle cx={C} cy={C} r={96} fill="none" stroke="#D5E2E3" strokeWidth={0.4} />
        <circle cx={C} cy={C} r={R_DOT_ORBIT} fill="none" stroke="#D5E2E3" strokeWidth={0.4} strokeDasharray="1 2.2" />
        <g mask="url(#outer-draw)">
          <Segments />
        </g>
        <circle
          className="orbit-draw inner"
          cx={C}
          cy={C}
          r={R_IN}
          fill="none"
          stroke={COLORS.inner}
          strokeWidth={7.5}
          pathLength={1}
          transform={`rotate(-90 ${C} ${C})`}
        />
        {DOT_ANGLES.map((deg, i) => {
          const p = dotPos(deg)
          return (
            <circle
              key={deg}
              className="orbit-dot"
              style={{ animationDelay: `${1.45 + i * 0.16}s` }}
              cx={p.x}
              cy={p.y}
              r={R_DOT}
              fill={COLORS.graphite}
            />
          )
        })}
      </svg>
      {/* rótulos das cinco áreas, só em telas largas */}
      <ul className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true">
        {labels.map((label, i) => {
          const p = dotPos(DOT_ANGLES[i], 108)
          const right = p.x > C + 4
          const left = p.x < C - 4
          return (
            <li
              key={label}
              className="orbit-label absolute whitespace-nowrap font-display text-[0.95rem] font-semibold text-slate"
              style={{
                left: `${(p.x / 200) * 100}%`,
                top: `${(p.y / 200) * 100}%`,
                transform: `translate(${right ? '0' : left ? '-100%' : '-50%'}, -50%)`,
                animationDelay: `${1.75 + i * 0.16}s`,
              }}
            >
              {label}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

/** Órbita da seção Atendimento: cada ponto acende quando a área correspondente aparece. */
export function AreaOrbit({ lit }: { lit: Set<number> }) {
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full overflow-visible" aria-hidden="true">
      <circle cx={C} cy={C} r={R_DOT_ORBIT} fill="none" stroke="#D5E2E3" strokeWidth={0.5} />
      <Segments />
      <circle cx={C} cy={C} r={R_IN} fill="none" stroke={COLORS.inner} strokeWidth={7.5} />
      {DOT_ANGLES.map((deg, i) => {
        const p = dotPos(deg)
        return (
          <g key={deg} className={lit.has(i) ? 'lit' : ''}>
            <circle className="area-halo" cx={p.x} cy={p.y} r={R_DOT + 6} fill="none" stroke="#27BFCB" strokeWidth={2.5} />
            <circle className="area-dot" cx={p.x} cy={p.y} r={R_DOT} fill={COLORS.graphite} />
          </g>
        )
      })}
    </svg>
  )
}
