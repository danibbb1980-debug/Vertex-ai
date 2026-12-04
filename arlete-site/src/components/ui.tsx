import { useEffect, useRef, useState, type ReactNode } from "react";
import { EMBLEM } from "../emblem";
import { CONFIG, waLink, type Foto } from "../config";

/** Observa a entrada do elemento na viewport uma única vez. */
export function useVisivel<T extends Element>(margem = "0px 0px -12% 0px") {
  const ref = useRef<T | null>(null);
  const [visivel, setVisivel] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setVisivel(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisivel(true);
          io.disconnect();
        }
      },
      { rootMargin: margem },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [margem]);
  return { ref, visivel };
}

export function Pluma({ className = "", titulo }: { className?: string; titulo?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} role={titulo ? "img" : undefined} aria-hidden={titulo ? undefined : true}>
      {titulo && <title>{titulo}</title>}
      <g fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
        <path d={EMBLEM.arc} />
        <path d={EMBLEM.stem} strokeWidth="1.6" />
      </g>
      <path fill="currentColor" d={EMBLEM.leaves} />
    </svg>
  );
}

/** Logo em linha: pluma + nome + "ADVOGADA". */
export function LogoLinha({ compacto = false }: { compacto?: boolean }) {
  return (
    <span className="flex items-center gap-3 text-ouro-logo">
      <Pluma className={compacto ? "h-8 w-8 shrink-0 sm:h-9 sm:w-9" : "h-11 w-11 shrink-0"} />
      <span className="flex flex-col leading-none">
        <span className={`versal ${compacto ? "text-[0.8rem] tracking-[0.14em] sm:text-[0.95rem] sm:tracking-[0.2em]" : "text-[1.05rem] tracking-[0.2em]"} whitespace-nowrap text-marfim`}>
          Arlete Costa Barbosa
        </span>
        <span className="mt-1.5 flex items-center gap-2 text-[0.6rem] tracking-[0.42em] text-ouro-logo">
          <span className="h-px w-5 bg-current" aria-hidden />
          ADVOGADA
          <span className="h-px w-5 bg-current" aria-hidden />
        </span>
      </span>
    </span>
  );
}

export function IconeWhats({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3.5 20.5l1.3-4.1A8.4 8.4 0 1 1 8 19.4z" />
      <path d="M9 8.6c0 3.3 3 6.3 6.3 6.4l1-1.3-2-.9-.9.8c-1-.4-2.1-1.4-2.5-2.5l.8-.9-.9-2-1.3.9" />
    </svg>
  );
}
export function IconeInsta({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="3.9" />
      <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}
export function IconeMapa({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" />
      <circle cx="12" cy="10" r="2.3" />
    </svg>
  );
}

export function BotaoWhats({
  children = "Agendar conversa pelo WhatsApp",
  variante = "ouro",
  texto,
  className = "",
}: {
  children?: ReactNode;
  variante?: "ouro" | "linha" | "tinta";
  texto?: string;
  className?: string;
}) {
  const cls = variante === "linha" ? "btn btn-linha" : variante === "tinta" ? "btn btn-tinta" : "btn";
  return (
    <a className={`${cls} ${className}`} href={waLink(texto)} target="_blank" rel="noopener noreferrer">
      <IconeWhats />
      <span>{children}</span>
      <span className="sr-only"> (abre o WhatsApp em nova aba)</span>
    </a>
  );
}

/** Título de seção: revelação por linha + fio dourado que se desenha. */
export function TituloSecao({
  linhas,
  id,
  className = "",
  claro = false,
}: {
  linhas: string[];
  id?: string;
  className?: string;
  claro?: boolean;
}) {
  const { ref, visivel } = useVisivel<HTMLDivElement>();
  return (
    <div ref={ref} className={visivel ? "visivel" : ""}>
      <h2 id={id} className={`titulo-secao display text-[2.5rem] sm:text-[3.25rem] lg:text-[3.75rem] ${visivel ? "visivel" : ""} ${className}`}>
        <span className="sr-only">{linhas.join(" ")}</span>
        {linhas.map((l) => (
          <span key={l} className="linha" aria-hidden>
            <span>{l}</span>
          </span>
        ))}
      </h2>
      <svg className="fio-titulo" viewBox="0 0 112 14" aria-hidden>
        <path
          d="M1 9 C 22 3, 40 12, 62 7 S 96 3, 108 6"
          pathLength={1}
          fill="none"
          stroke={claro ? "var(--color-ouro-claro)" : "var(--color-ouro)"}
          strokeWidth="1.25"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export function Imagem({ foto, className = "", sizes, prioridade = false }: { foto: Foto; className?: string; sizes: string; prioridade?: boolean }) {
  return (
    <img
      src={foto.src800}
      srcSet={`${foto.src480} 480w, ${foto.src800} 800w`}
      sizes={sizes}
      width={foto.largura}
      height={foto.altura}
      alt={foto.alt}
      loading={prioridade ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={prioridade ? "high" : undefined}
      className={className}
    />
  );
}

export const enderecoCompleto = () => {
  const e = CONFIG.endereco;
  return [e.linha1, e.bairro, `${e.cidade} - ${e.uf}`, e.cep].filter(Boolean).join(", ");
};
