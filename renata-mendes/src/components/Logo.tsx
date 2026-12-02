// Marca refeita: "R", uma coluna vertebral em curva suave e "M", dentro de um círculo fino.
// A coluna retoma o desenho do logo original (vértebras verdes entre o monograma e o nome).

const VERTEBRAS = Array.from({ length: 9 }, (_, i) => {
  const t = i / 8;
  const y = 26 + t * 68;
  const fase = t * Math.PI * 1.4 - 0.5;
  const x = 60 + 3.6 * Math.sin(fase);
  const inclinacao = (3.6 * Math.cos(fase) * Math.PI * 1.4) / 68; // dx/dy da curva
  const ang = (-Math.atan(inclinacao) * 180) / Math.PI;
  const w = 6.2 + Math.sin(t * Math.PI) * 2.6;
  return { x, y, w, ang };
});

export function Monograma({ className = "", cor = "currentColor", acento = "#B05A3C" }: { className?: string; cor?: string; acento?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true" focusable="false">
      <circle cx="60" cy="60" r="57" fill="none" stroke={cor} strokeWidth="1.4" />
      <text x="33" y="75" textAnchor="middle" fontFamily="Gloock, Georgia, serif" fontSize="40" fill={cor}>R</text>
      <text x="88" y="75" textAnchor="middle" fontFamily="Gloock, Georgia, serif" fontSize="40" fill={cor}>M</text>
      <g fill={acento}>
        {VERTEBRAS.map((v, i) => (
          <rect key={i} x={v.x - v.w / 2} y={v.y - 1.9} width={v.w} height={3.8} rx={1.9} transform={`rotate(${v.ang.toFixed(1)} ${v.x.toFixed(1)} ${v.y.toFixed(1)})`} />
        ))}
      </g>
    </svg>
  );
}

export function Logo({ claro = false, compacto = false }: { claro?: boolean; compacto?: boolean }) {
  const cor = claro ? "#FAF6EE" : "#2F4B3C";
  const acento = claro ? "#E9DDC8" : "#B05A3C";
  return (
    <span className="inline-flex items-center gap-3">
      <Monograma className={compacto ? "h-11 w-11" : "h-14 w-14"} cor={cor} acento={acento} />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.35rem] tracking-[-0.01em]" style={{ color: cor }}>Renata Mendes</span>
        <span className="mt-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.28em]" style={{ color: claro ? "#E9DDC8" : "#2F4B3C" }}>Fisioterapia</span>
      </span>
    </span>
  );
}
