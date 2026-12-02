import * as m from "motion/react-m";
import { useInView, useReducedMotion } from "motion/react";
import { useRef, type ReactNode } from "react";

const EXPO = [0.19, 1, 0.22, 1] as const;

// Adaptado do "Text Reveal (Mask)" (21st.dev, soralabs): palavras sobem de dentro de uma máscara.
export function TituloSecao({
  children,
  id,
  className = "",
  claro = false,
  as: Tag = "h2",
}: { children: string; id?: string; className?: string; claro?: boolean; as?: "h2" | "h3" }) {
  const ref = useRef<HTMLDivElement>(null);
  const visto = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduzido = useReducedMotion();
  const palavras = children.split(" ");
  return (
    <div ref={ref} className="relative">
      <Tag id={id} className={`titulo ${claro ? "!text-marfim" : ""} ${className}`}>
        {palavras.map((p, i) => (
          <span key={i}>
            <span className="mascara">
              <m.span
                className="inline-block"
                initial={reduzido ? false : { y: "110%" }}
                animate={reduzido || visto ? { y: "0%" } : { y: "110%" }}
                transition={{ duration: 0.8, delay: i * 0.05, ease: EXPO }}
              >
                {p}
              </m.span>
            </span>
            {i < palavras.length - 1 ? " " : ""}
          </span>
        ))}
      </Tag>
      <OndaPequena visto={visto} reduzido={!!reduzido} claro={claro} />
    </div>
  );
}

// Adaptado do "Line Draw SVG" (21st.dev, pulkitxm), sem GSAP: a onda se desenha uma vez ao entrar na tela.
function OndaPequena({ visto, reduzido, claro }: { visto: boolean; reduzido: boolean; claro: boolean }) {
  return (
    <svg viewBox="0 0 120 14" className="mt-4 h-3.5 w-28" aria-hidden="true">
      <m.path
        d="M1 7 C 11 1, 21 1, 31 7 S 51 13, 61 7 S 81 1, 91 7 S 111 13, 119 7"
        fill="none"
        stroke={claro ? "#E9DDC8" : "#B05A3C"}
        strokeWidth="1.4"
        strokeLinecap="round"
        initial={reduzido ? false : { pathLength: 0 }}
        animate={reduzido || visto ? { pathLength: 1 } : { pathLength: 0 }}
        transition={{ duration: 1.1, delay: 0.25, ease: "easeInOut" }}
      />
    </svg>
  );
}

// Linhas fluidas em tom sobre tom, só textura (sem animação).
export function LinhasFluidas({ cor = "#2F4B3C", className = "" }: { cor?: string; className?: string }) {
  const linhas = Array.from({ length: 7 }, (_, i) => i);
  return (
    <svg viewBox="0 0 1200 600" preserveAspectRatio="none" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} aria-hidden="true">
      {linhas.map((i) => (
        <path
          key={i}
          d={`M-20 ${120 + i * 52} C 220 ${40 + i * 60}, 420 ${300 + i * 34}, 640 ${190 + i * 46} S 1040 ${60 + i * 58}, 1230 ${230 + i * 40}`}
          fill="none"
          stroke={cor}
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}

export function IconeConversa({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4.5 19.5l1.1-3.6A8 8 0 1 1 8.4 18.6z" />
    </svg>
  );
}

export function BotaoWhats({ href, children, variante = "primario", className = "" }: { href: string; children: ReactNode; variante?: "primario" | "claro" | "fio"; className?: string }) {
  if (!href) return null;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`btn btn-${variante} ${className}`}>
      <IconeConversa />
      <span>{children}</span>
      <span className="sr-only"> (abre o WhatsApp em nova aba)</span>
    </a>
  );
}
