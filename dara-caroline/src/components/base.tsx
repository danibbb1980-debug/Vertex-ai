import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef, type ElementType, type ReactNode } from "react";
import { CONFIG, whatsappUrl } from "../config";

/* Curva de saída usada em todas as revelações (adaptada do "Text Reveal (Mask)" do 21st.dev) */
export const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

/* ---------------- Marca tipográfica ---------------- */
export function Marca({ claro = false, compacta = false }: { claro?: boolean; compacta?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-3 ${claro ? "text-areia" : "text-floresta"}`}>
      <svg
        aria-hidden="true"
        viewBox="0 0 40 28"
        className="h-7 w-10 shrink-0 overflow-visible"
      >
        <path d="M4 25 L20 25" stroke="currentColor" strokeWidth="1" opacity="0.45" />
        <path
          d="M4 25 A16 16 0 0 1 31.3 13.7"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="31.3" cy="13.7" r="2.6" fill={claro ? "var(--color-barro-claro)" : "var(--color-barro)"} />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[1.35rem] tracking-[-0.01em]">{CONFIG.nome}</span>
        {!compacta && (
          <span className={`mt-1.5 text-[0.62rem] font-semibold tracking-[0.18em] uppercase ${claro ? "text-salvia" : "text-cinza"}`}>
            <span className="hidden sm:inline">{CONFIG.titulo} · </span>
            <span className="whitespace-nowrap">{CONFIG.registro}</span>
          </span>
        )}
      </span>
    </span>
  );
}

/* ---------------- Mini arco sob os títulos ---------------- */
export function MiniArco({ escuro = false, className = "" }: { escuro?: boolean; className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const visto = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  return (
    <svg
      ref={ref}
      aria-hidden="true"
      viewBox="0 0 72 30"
      className={`mini-arco h-[30px] w-[72px] overflow-visible ${visto ? "visivel" : ""} ${className}`}
    >
      <line x1="4" y1="26" x2="36" y2="26" stroke="currentColor" strokeWidth="1" opacity="0.35" />
      <path
        d="M4 26 A32 32 0 0 1 58.6 3.4"
        pathLength={1}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="58.6" cy="3.4" r="3" fill={escuro ? "var(--color-barro-claro)" : "var(--color-barro)"} />
    </svg>
  );
}

/* ---------------- Título com revelação por linha (máscara) ---------------- */
export function TituloRevelado({
  linhas,
  as = "h2",
  className = "",
  id,
  atraso = 0,
  aoCarregar = false,
}: {
  linhas: string[];
  as?: ElementType;
  className?: string;
  id?: string;
  atraso?: number;
  /** true = anima no carregamento (hero); false = ao entrar na viewport */
  aoCarregar?: boolean;
}) {
  const Tag = as;
  const ref = useRef<HTMLElement>(null);
  const reduzir = useReducedMotion();
  const visto = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const ativo = aoCarregar || visto;

  if (reduzir) {
    return (
      <Tag id={id} className={className}>
        {linhas.map((l, i) => (
          <span key={i} className="block">
            {l}{" "}
          </span>
        ))}
      </Tag>
    );
  }

  return (
    <Tag id={id} ref={ref} className={className}>
      {linhas.map((l, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
          <motion.span
            className="block will-change-transform"
            initial={{ y: "110%" }}
            animate={{ y: ativo ? "0%" : "110%" }}
            transition={{ duration: 0.95, delay: atraso + i * 0.1, ease: EXPO_OUT }}
          >
            {l}{" "}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/* Cabeçalho de seção: rótulo + título revelado + mini arco */
export function CabecalhoSecao({
  rotulo,
  linhas,
  id,
  escuro = false,
  className = "",
  tituloClassName = "",
  estreito = false,
}: {
  rotulo?: string;
  linhas: string[];
  id: string;
  escuro?: boolean;
  className?: string;
  tituloClassName?: string;
  /** título em coluna estreita no desktop: escala menor para não cortar palavras longas */
  estreito?: boolean;
}) {
  return (
    <div className={className}>
      {rotulo && (
        <p className={`rotulo mb-5 ${escuro ? "text-salvia" : "text-cinza"}`}>{rotulo}</p>
      )}
      <TituloRevelado
        id={id}
        linhas={linhas}
        className={`${estreito ? "text-[clamp(2.3rem,6.4vw,4.4rem)] lg:text-[clamp(2.4rem,3.5vw,3.3rem)]" : "text-[clamp(2.3rem,6.4vw,4.4rem)]"} ${escuro ? "text-areia" : "text-floresta"} ${tituloClassName}`}
      />
      <MiniArco escuro={escuro} className={`mt-6 ${escuro ? "text-salvia" : "text-floresta"}`} />
    </div>
  );
}

/* ---------------- Ícones (poucos, traço fino) ---------------- */
export function IconeWhats({ className = "h-[18px] w-[18px]" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91A9.85 9.85 0 0 0 12.04 2Zm0 18.15h-.01a8.23 8.23 0 0 1-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23a8.2 8.2 0 0 1 8.23 8.24c0 4.54-3.7 8.23-8.22 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.7-.8-.23-.09-.39-.13-.56.12-.16.25-.64.8-.79.97-.14.16-.29.18-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.42h-.48c-.17 0-.43.06-.66.31-.23.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.22-.16-.47-.29Z" />
    </svg>
  );
}

export function IconeInstagram({ className = "h-[18px] w-[18px]" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

/* ---------------- Botões de WhatsApp ---------------- */
export function BotaoWhats({
  mensagem,
  children = "Agendar pelo WhatsApp",
  variante = "primario",
  className = "",
}: {
  mensagem?: string;
  children?: ReactNode;
  variante?: "primario" | "claro" | "contorno" | "contorno-claro";
  className?: string;
}) {
  return (
    <a
      href={whatsappUrl(mensagem)}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn btn-${variante} ${className}`}
    >
      <IconeWhats />
      <span>{children}</span>
      <span className="sr-only"> (abre o WhatsApp em nova aba)</span>
    </a>
  );
}

export function enderecoLinhas() {
  const e = CONFIG.endereco;
  return [`${e.logradouro} - ${e.bairro}`, `${e.cidade} - ${e.uf}, ${e.cep}`];
}
