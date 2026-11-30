import { useEffect, useRef, useState, type ReactNode } from "react";

/** Marca o elemento com .is-in quando entra na viewport (uma vez). */
export function useInView<T extends Element>(threshold = 0.35) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;
    if (!("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [inView, threshold]);
  return { ref, inView };
}

/** Pequeno anel que se fecha sob o título (mecanismo recorrente b). */
export function MiniRing({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 28" className={`mini-ring h-7 w-[120px] ${className}`} aria-hidden="true">
      <circle
        cx="14"
        cy="14"
        r="12"
        fill="none"
        stroke="var(--color-arc)"
        strokeWidth="1.2"
        pathLength={1}
        transform="rotate(180 14 14)"
      />
      <line x1="26" y1="14" x2="120" y2="14" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1" className="mini-fio" />
    </svg>
  );
}

/**
 * Título de seção: rótulo opcional + linhas reveladas por máscara (mecanismo a)
 * + anel que se fecha (mecanismo b).
 */
export function SectionTitle({
  id,
  label,
  lines,
  as: Tag = "h2",
  className = "",
  size = "display-l",
  tone = "dark",
  ring = true,
}: {
  id?: string;
  label?: string;
  lines: string[];
  as?: "h2" | "h3";
  className?: string;
  size?: "display-xl" | "display-l" | "display-m";
  tone?: "dark" | "light";
  ring?: boolean;
}) {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div ref={ref} className={`${inView ? "is-in" : ""} ${className}`}>
      {label && (
        <p className={`label mb-5 ${tone === "dark" ? "text-stone" : "text-mist"}`}>{label}</p>
      )}
      <Tag id={id} className={size}>
        {lines.map((l, i) => (
          <span key={i} className="reveal-line" style={{ ["--i" as string]: i }}>
            <span>{l}</span>
            {i < lines.length - 1 ? " " : ""}
          </span>
        ))}
      </Tag>
      {ring && <MiniRing className="mt-6" />}
    </div>
  );
}

export function WaIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.98L2 22l5.17-1.5A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.2-1.15l-.3-.18-3.07.89.9-2.98-.2-.31a8.2 8.2 0 1 1 6.87 3.73Zm4.5-6.13c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.55.12-.16.25-.63.8-.78.96-.14.16-.29.19-.53.06a6.7 6.7 0 0 1-1.98-1.22 7.4 7.4 0 0 1-1.37-1.7c-.14-.25 0-.38.11-.5.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.3 2.75 2.75 0 0 0-.86 2.04c0 1.2.88 2.37 1 2.53.12.16 1.73 2.64 4.19 3.7.59.25 1.04.4 1.4.52.59.19 1.12.16 1.55.1.47-.07 1.46-.6 1.66-1.17.2-.58.2-1.07.15-1.17-.06-.1-.22-.17-.47-.29Z" />
    </svg>
  );
}

export function ExtLink({
  href,
  children,
  className = "",
  label,
  hidden: oculto,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  label?: string;
  /** Visualmente escondido: sai da ordem de tabulação e da árvore de acessibilidade. */
  hidden?: boolean;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={label}
      tabIndex={oculto ? -1 : undefined}
      aria-hidden={oculto || undefined}
    >
      {children}
    </a>
  );
}

/** Anel decorativo tom sobre tom (no máximo em duas seções). */
export function ToneRing({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={`pointer-events-none absolute ${className}`} aria-hidden="true">
      <circle cx="100" cy="100" r="98" fill="none" stroke="var(--color-tone)" strokeWidth="0.6" />
    </svg>
  );
}
