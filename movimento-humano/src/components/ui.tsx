import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import { CONFIG, type Foto } from "../config";
import { linkWhatsapp } from "../lib/contato";

/** Marca a seção como vista quando entra na viewport (uma vez). */
export function useVisto<T extends Element>(margem = "0px 0px -15% 0px") {
  const ref = useRef<T>(null);
  const [visto, setVisto] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || visto) return;
    if (!("IntersectionObserver" in window)) return setVisto(true);
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          setVisto(true);
          io.disconnect();
        }
      },
      { rootMargin: margem }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [visto, margem]);
  return [ref, visto] as const;
}

/**
 * Título de seção: (a) revelação por linha com máscara e (b) pequeno arco que se desenha embaixo.
 * São os dois únicos mecanismos recorrentes do site.
 */
export function Titulo({
  id,
  linhas,
  rotulo,
  escuro = false,
  className = "",
  tamanho = "text-[clamp(1.75rem,5.2vw,3.25rem)]",
}: {
  id?: string;
  linhas: string[];
  rotulo?: string;
  escuro?: boolean;
  className?: string;
  tamanho?: string;
}) {
  const [ref, visto] = useVisto<HTMLDivElement>();
  return (
    <div ref={ref} className={`titulo ${visto ? "visto" : ""} ${className}`}>
      {rotulo && (
        <p className={`rotulo mb-5 ${escuro ? "text-salvia" : "text-ardosia"}`}>{rotulo}</p>
      )}
      <h2 id={id} className={`display ${tamanho} ${escuro ? "text-papel" : "text-petroleo"}`}>
        {linhas.map((l, i) => (
          <Fragment key={i}>
            <span className="linha-mascara">
              <span className="linha" style={{ transitionDelay: `${i * 90}ms` }}>
                {l}
              </span>
            </span>
            {i < linhas.length - 1 ? " " : ""}
          </Fragment>
        ))}
      </h2>
      <svg
        className="arco-titulo mt-5"
        width="88"
        height="16"
        viewBox="0 0 88 16"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M2 14 C 24 2, 58 0, 84 6"
          fill="none"
          stroke="var(--color-salvia)"
          strokeWidth="2"
          strokeLinecap="round"
          pathLength={1}
        />
        <circle cx="84" cy="6" r="3" fill="var(--color-salvia)" />
      </svg>
    </div>
  );
}

export function IconeWhatsapp({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 4.54 0 8.24 3.7 8.24 8.24 0 4.55-3.7 8.24-8.24 8.24Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.13-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.39 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z"
      />
    </svg>
  );
}

/** Pequeno arco usado como "seta" nos links externos. */
export function SetaArco({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={`seta-arco ${className}`} aria-hidden="true" focusable="false">
      <path d="M2 13 C 4 6, 8 3, 13 3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M8.5 2.2 13 3l-1 4.4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function BotaoWhatsapp({
  children = "Agendar pelo WhatsApp",
  texto,
  variante = "primario",
  className = "",
}: {
  children?: ReactNode;
  texto?: string;
  variante?: "primario" | "contorno";
  className?: string;
}) {
  return (
    <a
      href={linkWhatsapp(texto)}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn btn-${variante} ${className}`}
    >
      <IconeWhatsapp />
      <span>{children}</span>
      <span className="sr-only"> (abre em nova aba)</span>
    </a>
  );
}

export function LinkExterno({
  href,
  children,
  className = "btn btn-contorno",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      <span>{children}</span>
      <SetaArco />
      <span className="sr-only"> (abre em nova aba)</span>
    </a>
  );
}

export const temFoto = (f?: Foto) => Boolean(f && f.src);

/** Foto responsiva com proporção fixa (sem salto de layout). Sem src, não renderiza nada. */
export function Imagem({
  foto,
  className = "",
  proporcao = "aspect-[4/5]",
  prioridade = false,
  sizes = "(min-width: 1024px) 40vw, 100vw",
  legenda = true,
  escuro = false,
}: {
  foto?: Foto;
  className?: string;
  proporcao?: string;
  prioridade?: boolean;
  sizes?: string;
  legenda?: boolean;
  escuro?: boolean;
}) {
  if (!foto || !foto.src) return null;
  return (
    <figure className={className}>
      <div className={`${proporcao} overflow-hidden rounded-[14px] bg-salvia-claro`}>
        <img
          src={`${foto.src}-828.webp`}
          srcSet={`${foto.src}-480.webp 480w, ${foto.src}-828.webp 828w, ${foto.src}-1170.webp 1170w`}
          sizes={sizes}
          alt={foto.alt}
          width={1170}
          height={1462}
          loading={prioridade ? "eager" : "lazy"}
          decoding="async"
          {...(prioridade ? { fetchPriority: "high" as const } : {})}
          className="size-full object-cover"
        />
      </div>
      {legenda && foto.legenda && (
        <figcaption className={`mt-3 text-sm ${escuro ? "text-papel/75" : "text-ardosia"}`}>
          {foto.legenda}
        </figcaption>
      )}
    </figure>
  );
}

export const Recipiente = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-10 ${className}`}>{children}</div>
);

export { CONFIG };
