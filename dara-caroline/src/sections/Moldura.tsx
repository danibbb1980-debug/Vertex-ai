import { useEffect, useRef, useState } from "react";
import { CONFIG, whatsappUrl } from "../config";
import { IconeWhats, Marca } from "../components/base";

const LINKS = [
  { href: "#atuacao", rotulo: "Atuação", secao: "atuacao" },
  { href: "#onde-atendo", rotulo: "Onde atendo", secao: "locais" },
  { href: "#como-funciona", rotulo: "Como funciona", secao: "comoFunciona" },
  { href: "#duvidas", rotulo: "Dúvidas", secao: "faq" },
  { href: "#contato", rotulo: "Contato", secao: "contato" },
  { href: "#agendar", rotulo: "Agendar", secao: "agendar" },
] as const;

export function FaixaRascunho() {
  if (!CONFIG.rascunho) return null;
  return (
    <div className="fixed inset-x-0 top-0 z-50 flex h-7 items-center justify-center bg-floresta-3 px-4 text-center text-[0.72rem] tracking-[0.04em] text-areia/90">
      Rascunho para avaliação. Informações sujeitas a confirmação.
    </div>
  );
}

export function Header() {
  const [rolou, setRolou] = useState(false);
  const [aberto, setAberto] = useState(false);
  const botaoRef = useRef<HTMLButtonElement>(null);
  const painelRef = useRef<HTMLDivElement>(null);
  const links = LINKS.filter((l) => CONFIG.secoes[l.secao]);

  useEffect(() => {
    const aoRolar = () => setRolou(window.scrollY > 24);
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    return () => window.removeEventListener("scroll", aoRolar);
  }, []);

  useEffect(() => {
    if (!aberto) return;
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setAberto(false);
        botaoRef.current?.focus();
      }
    };
    document.addEventListener("keydown", aoTeclar);
    painelRef.current?.querySelector("a")?.focus();
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", aoTeclar);
      document.body.style.overflow = "";
    };
  }, [aberto]);

  const topo = CONFIG.rascunho ? "top-7" : "top-0";
  const solido = rolou || aberto;

  return (
    <header
      className={`fixed inset-x-0 ${topo} z-40 transition-[background-color,box-shadow] duration-300 ${
        solido ? "bg-areia/95 shadow-[0_1px_0_rgba(31,61,52,0.14)] backdrop-blur-sm" : "bg-transparent"
      }`}
    >
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-floresta focus:px-4 focus:py-3 focus:text-areia"
      >
        Ir para o conteúdo
      </a>
      <div className="container-site flex h-[4.5rem] items-center justify-between gap-6">
        <a href="#inicio" className="flex min-h-12 items-center">
          <Marca />
        </a>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-7 text-[0.95rem] text-floresta">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="link-sublinhado inline-flex min-h-12 items-center">
                  {l.rotulo}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primario hidden sm:inline-flex"
          >
            <IconeWhats />
            Agendar pelo WhatsApp
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
          <button
            ref={botaoRef}
            type="button"
            aria-expanded={aberto}
            aria-controls="menu-celular"
            onClick={() => setAberto((v) => !v)}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-floresta/25 text-floresta lg:hidden"
          >
            <span className="sr-only">{aberto ? "Fechar menu" : "Abrir menu"}</span>
            <span aria-hidden="true" className="relative block h-3 w-5">
              <span className={`absolute left-0 h-px w-5 bg-current transition-transform duration-300 ${aberto ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-px w-5 bg-current transition-transform duration-300 ${aberto ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </div>

      {aberto && (
        <div
          id="menu-celular"
          ref={painelRef}
          className="h-[calc(100dvh-6.25rem)] overflow-y-auto border-t border-floresta/15 bg-areia lg:hidden"
        >
          <nav aria-label="Menu" className="container-site py-6">
            <ul>
              {links.map((l) => (
                <li key={l.href} className="border-b border-floresta/15">
                  <a
                    href={l.href}
                    onClick={() => setAberto(false)}
                    className="flex min-h-16 items-center font-serif text-[1.9rem] text-floresta"
                  >
                    {l.rotulo}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primario mt-8 w-full"
            >
              <IconeWhats />
              Agendar pelo WhatsApp
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

/** Barra fixa no celular + botão flutuante discreto no desktop */
export function WhatsFixo() {
  const [visivel, setVisivel] = useState(false);
  useEffect(() => {
    const aoRolar = () => setVisivel(window.scrollY > 480);
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    return () => window.removeEventListener("scroll", aoRolar);
  }, []);
  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-floresta/15 bg-areia/95 px-4 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] backdrop-blur-sm md:hidden">
        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primario w-full"
        >
          <IconeWhats />
          WhatsApp
          <span className="sr-only"> (abre em nova aba)</span>
        </a>
      </div>
      <a
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Conversar pelo WhatsApp (abre em nova aba)"
        tabIndex={visivel ? 0 : -1}
        aria-hidden={!visivel}
        className={`fixed right-6 bottom-6 z-30 hidden h-14 w-14 items-center justify-center rounded-full bg-floresta text-areia shadow-[0_6px_20px_-8px_rgba(31,61,52,0.6)] transition-[opacity,transform] duration-300 md:flex ${
          visivel ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
        }`}
      >
        <IconeWhats className="h-6 w-6" />
      </a>
    </>
  );
}
