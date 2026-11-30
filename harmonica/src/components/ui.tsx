import { useEffect, useRef, type ReactNode } from "react";

/** Adiciona a classe "revelado" uma única vez quando o elemento entra na tela. */
export function useRevelar<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) { el.classList.add("revelado"); return; }
    const io = new IntersectionObserver(
      (entradas) => entradas.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("revelado"); io.disconnect(); }
      }),
      { rootMargin: "0px 0px -12% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

/** Título de seção: linhas reveladas por máscara + traço curvo desenhado embaixo. */
export function Titulo({
  linhas, rotulo, nivel = 2, className = "", claro = false, id,
}: { linhas: string[]; rotulo?: string; nivel?: 2 | 3; className?: string; claro?: boolean; id?: string }) {
  const ref = useRevelar<HTMLDivElement>();
  const Tag = `h${nivel}` as "h2" | "h3";
  return (
    <div ref={ref} className={className}>
      {rotulo && <p className={`rotulo mb-5 ${claro ? "text-terracota-clara" : "text-cafe/80"}`}>{rotulo}</p>}
      <Tag id={id} className="display text-[clamp(2.4rem,6.4vw,4.6rem)]">
        {linhas.map((l, i) => (
          <span className="linha" key={i}><span>{l}</span></span>
        ))}
      </Tag>
      <Traco className={`mt-5 w-28 ${claro ? "text-terracota-clara" : "text-terracota"}`} />
    </div>
  );
}

export function Traco({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 16" className={`traco ${className}`} fill="none" aria-hidden="true">
      <path d="M2 11 C 26 2, 42 2, 60 8 S 96 15, 118 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" pathLength={1} />
    </svg>
  );
}

export function Foto({
  nome, alt, className = "", sizes = "(min-width: 1024px) 45vw, 92vw", prioridade = false, largura, altura,
}: { nome: string; alt: string; className?: string; sizes?: string; prioridade?: boolean; largura: number; altura: number }) {
  return (
    <img
      src={`/fotos/${nome}-640.webp`}
      srcSet={`/fotos/${nome}-640.webp 640w, /fotos/${nome}-lg.webp 1100w`}
      sizes={sizes}
      alt={alt}
      width={largura}
      height={altura}
      loading={prioridade ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={prioridade ? "high" : undefined}
      className={`block h-full w-full object-cover ${className}`}
    />
  );
}

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1240px] px-4 sm:px-8 ${className}`}>{children}</div>;
}

const ico = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
export const Icone = {
  telefone: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...ico} {...p}><path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>
  ),
  mapa: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...ico} {...p}><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
  ),
  instagram: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...ico} {...p}><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r=".6" fill="currentColor" /></svg>
  ),
  whatsapp: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...ico} {...p}><path d="M4 20l1.3-4A8 8 0 1 1 8.4 19z" /><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-1.8-1.8l.8-1-1-2z" /></svg>
  ),
};
