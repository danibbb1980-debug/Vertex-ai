import { useEffect, useRef, useState, type ReactNode } from "react";
import { waLink } from "../lib/whatsapp";

/** Adiciona "is-in" uma única vez quando o elemento entra na viewport */
export function useInViewOnce<T extends HTMLElement>(margin = "0px 0px -15% 0px") {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) return setInView(true);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: margin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [margin]);
  return { ref, inView };
}

/** Onda do logo em fio: o único ornamento recorrente */
export function WaveLine({ className = "", color = "var(--color-agua)" }: { className?: string; color?: string }) {
  return (
    <svg className={`wave-draw ${className}`} viewBox="0 0 120 16" width="120" height="16" aria-hidden="true" fill="none">
      <path
        pathLength={1}
        d="M2 4.5C22 13 42 14.5 64 9.5S100 1 118 13"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Título de seção: revelação por linha + onda que se desenha */
export function SectionTitle({
  lines,
  as: Tag = "h2",
  id,
  className = "",
  waveColor,
  wave = true,
}: {
  lines: string[];
  as?: "h2" | "h3";
  id?: string;
  className?: string;
  waveColor?: string;
  wave?: boolean;
}) {
  const { ref, inView } = useInViewOnce<HTMLDivElement>();
  return (
    <div ref={ref} className={inView ? "is-in" : ""}>
      <Tag id={id} className={className}>
        {lines.map((l, i) => (
          <span key={i} className="reveal-line">
            <span style={{ transitionDelay: `${i * 90}ms` }}>{l}</span>
          </span>
        ))}
      </Tag>
      {wave && <WaveLine className="mt-5" color={waveColor} />}
    </div>
  );
}

export function WhatsIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.95L2 22l5.2-1.5A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.2-1.15l-.3-.18-3.08.9.92-3-.2-.31a8.2 8.2 0 1 1 6.86 3.74Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.22-.08-.39-.12-.55.13-.16.24-.63.8-.77.96-.14.16-.28.18-.53.06a6.7 6.7 0 0 1-3.32-2.9c-.25-.43.25-.4.72-1.33.08-.16.04-.3-.02-.43l-.75-1.82c-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.3 2.73 2.73 0 0 0-.85 2.03c0 1.2.87 2.36 1 2.52.12.16 1.7 2.6 4.13 3.65 1.54.66 2.14.72 2.91.6.47-.07 1.46-.6 1.66-1.17.2-.58.2-1.07.15-1.17-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  );
}

export function WhatsButton({
  children = "Agendar pelo WhatsApp",
  variant = "primary",
  className = "",
  mensagem,
}: {
  children?: ReactNode;
  variant?: "primary" | "light" | "ghost";
  className?: string;
  mensagem?: string;
}) {
  return (
    <a
      href={waLink(mensagem)}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn btn-${variant} ${className}`}
    >
      <WhatsIcon />
      <span>{children}</span>
      <span className="sr-only"> (abre o WhatsApp em nova aba)</span>
    </a>
  );
}

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-12 ${className}`}>{children}</div>;
}
