import glyphs from "./glyphs.json";

// Marca recriada em vetor a partir da fachada: traço duplo em S com o ponto + HARMÔNICA + PILATES.
export const MARK = {
  dot: { cx: 50, cy: 14, r: 9.5 },
  upper:
    "M38 5 C 12 14, 4 44, 29 62 C 52 78, 60 104, 40 128 C 32 138, 22 144, 11 147 C 30 136, 45 120, 43 100 C 41 80, 20 70, 12 52 C 6 36, 16 12, 38 5 Z",
  lower:
    "M53 61 C 76 78, 84 108, 63 133 C 55 143, 42 149, 29 151 C 46 142, 62 128, 66 108 C 70 90, 63 74, 53 61 Z",
  // linha central do traço, usada para o desenho animado
  spine: "M38 5 C 12 14, 4 44, 29 62 C 52 78, 56 108, 34 132 C 26 140, 18 145, 11 147",
};

const sH = 100 / 662;
const sP = 54 / 662;
const W = Math.round(100 + glyphs.hw * sH + 12);

export function MarkShapes() {
  return (
    <>
      <circle {...MARK.dot} />
      <path d={MARK.upper} />
      <path d={MARK.lower} />
    </>
  );
}

export function Mark({ className = "", title }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 -2 90 158" className={className} fill="currentColor" role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title && <title>{title}</title>}
      <MarkShapes />
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <g stroke="currentColor" strokeLinejoin="round" className={className}>
      <g transform={`translate(104 100) scale(${sH})`} strokeWidth={26}>
        <path d={glyphs.H} />
      </g>
      <g transform={`translate(106 172) scale(${sP})`} strokeWidth={30}>
        <path d={glyphs.P} />
      </g>
    </g>
  );
}

export function Logo({ className = "", title = "Harmônica Pilates" }: { className?: string; title?: string }) {
  return (
    <svg viewBox={`-6 -26 ${W + 6} 206`} className={className} fill="currentColor" role="img">
      <title>{title}</title>
      <g transform="translate(0 -6) scale(1.17)">
        <MarkShapes />
      </g>
      <Wordmark />
    </svg>
  );
}

export const LOGO_VIEWBOX = `-6 -26 ${W + 6} 206`;
