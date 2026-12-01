import { useEffect, useRef, useState } from "react";
import { CONFIG } from "../config";
import { linkWhatsapp } from "../lib/contato";
import { IconeWhatsapp } from "./ui";

export function FaixaRascunho() {
  if (!CONFIG.rascunho) return null;
  return (
    <div
      role="note"
      className="fixed inset-x-0 top-0 z-50 flex h-[30px] items-center justify-center bg-fundo px-4 text-center text-[0.78rem] leading-tight text-papel"
    >
      Rascunho para avaliação. Informações sujeitas a confirmação.
    </div>
  );
}

/** Marca: versão compacta da logo redesenhada (vetor), usada no cabeçalho e no rodapé. */
export function Marca({ alt = "Movimento Humano", className = "" }: { alt?: string; className?: string }) {
  return <img src="/logo-compacto.svg" alt={alt} width={156} height={32} className={`h-8 w-auto ${className}`} />;
}

const LINKS = [
  { href: "#atendimento", rotulo: "Atendimento", secao: "atendimento" },
  { href: "#clinica", rotulo: "A clínica", secao: "clinica" },
  { href: "#como-funciona", rotulo: "Como funciona", secao: "comoFunciona" },
  { href: "#duvidas", rotulo: "Dúvidas", secao: "duvidas" },
  { href: "#agendar", rotulo: "Agendar", secao: "agendar" },
  { href: "#contato", rotulo: "Contato", secao: "contato" },
] as const;

export function Cabecalho() {
  const [rolou, setRolou] = useState(false);
  const [aberto, setAberto] = useState(false);
  const botao = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const f = () => setRolou(window.scrollY > 12);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  useEffect(() => {
    if (!aberto) return;
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setAberto(false);
        botao.current?.focus();
      }
    };
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, [aberto]);

  const links = LINKS.filter((l) => CONFIG.secoes[l.secao]);
  const solido = rolou || aberto;

  return (
    <header
      className={`fixed inset-x-0 z-40 transition-colors duration-300 ${
        solido ? "border-b border-fio bg-papel/95 backdrop-blur-sm" : "border-b border-transparent"
      }`}
      style={{ top: "var(--faixa)" }}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
        <a href="#inicio" className="shrink-0 py-2">
          <Marca alt="Movimento Humano, início" />
        </a>
        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-6 text-[0.95rem]">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="py-3 text-tinta hover:text-petroleo hover:underline underline-offset-4">
                  {l.rotulo}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={linkWhatsapp()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primario hidden !min-h-[44px] !px-4 text-[0.92rem] md:inline-flex"
          >
            <IconeWhatsapp className="size-[18px]" />
            Agendar pelo WhatsApp
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
          <button
            ref={botao}
            type="button"
            className="inline-flex min-h-12 min-w-12 items-center justify-center gap-2 rounded-full px-3 text-petroleo lg:hidden"
            aria-expanded={aberto}
            aria-controls="menu-movel"
            onClick={() => setAberto((v) => !v)}
          >
            <span className="text-[0.95rem] font-semibold">{aberto ? "Fechar" : "Menu"}</span>
            <svg width="22" height="14" viewBox="0 0 22 14" aria-hidden="true">
              {aberto ? (
                <path d="M4 1l14 12M18 1L4 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              ) : (
                <path d="M1 3h20M1 11 C 7 8, 14 8, 21 11" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>
      <nav
        id="menu-movel"
        aria-label="Menu"
        hidden={!aberto}
        className="border-t border-fio bg-papel lg:hidden"
      >
        <ul className="mx-auto max-w-[1200px] px-4 py-3 sm:px-6">
          {links.map((l) => (
            <li key={l.href} className="border-b border-fio last:border-0">
              <a
                href={l.href}
                onClick={() => setAberto(false)}
                className="display flex min-h-14 items-center text-[1.05rem] tracking-[0.04em] text-petroleo"
              >
                {l.rotulo}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

/** Botão flutuante (desktop) e barra fixa (celular). */
export function WhatsappFixo() {
  const [mostrar, setMostrar] = useState(false);
  useEffect(() => {
    const f = () => setMostrar(window.scrollY > window.innerHeight * 0.6);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <>
      <a
        href={linkWhatsapp()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Agendar pelo WhatsApp (abre em nova aba)"
        className={`fixed bottom-6 right-6 z-30 hidden size-14 items-center justify-center rounded-full bg-petroleo text-white shadow-[0_6px_20px_rgb(10_63_75/0.25)] transition-opacity duration-300 hover:bg-fundo md:flex ${
          mostrar ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        tabIndex={mostrar ? 0 : -1}
      >
        <IconeWhatsapp className="size-6" />
      </a>
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-fio bg-papel/95 px-4 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur-sm md:hidden">
        <a
          href={linkWhatsapp()}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primario w-full"
        >
          <IconeWhatsapp />
          Agendar pelo WhatsApp
          <span className="sr-only"> (abre em nova aba)</span>
        </a>
      </div>
    </>
  );
}
