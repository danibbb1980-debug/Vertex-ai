import { useEffect, useRef, useState } from "react";
import { CONFIG } from "../config";
import { WhatsButton } from "./ui";

const LINKS = [
  { href: "#atendimento", label: "Atendimento", on: CONFIG.secoes.atendimento },
  { href: "#espaco", label: "O espaço", on: CONFIG.secoes.espaco },
  { href: "#como-funciona", label: "Como funciona", on: CONFIG.secoes.comoFunciona },
  { href: "#duvidas", label: "Dúvidas", on: CONFIG.secoes.duvidas && CONFIG.faq.length > 0 },
  { href: "#contato", label: "Contato", on: CONFIG.secoes.contato },
  { href: "#agendar", label: "Solicitar agendamento", on: CONFIG.secoes.agendar },
].filter((l) => l.on);

export function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    panelRef.current?.querySelector("a")?.focus();
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40">
      {CONFIG.rascunho && (
        <p className="bg-night px-4 py-1.5 text-center text-[0.78rem] leading-snug text-white/90">
          Rascunho para avaliação. Informações sujeitas a confirmação.
        </p>
      )}
      <div
        className={`transition-colors duration-300 ${
          solid || open ? "border-b border-line bg-paper/95 backdrop-blur-sm" : "border-b border-transparent bg-paper"
        }`}
      >
        <div className="mx-auto flex h-[72px] w-full max-w-[1240px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
          <a href="#topo" className="shrink-0" aria-label="Studio Movimentar, voltar ao início">
            <img src="/logo-movimentar.svg" alt="" width="102" height="60" className="h-[54px] w-auto" />
          </a>

          <nav aria-label="Principal" className="hidden xl:block">
            <ul className="flex items-center gap-7 text-[0.95rem] font-semibold text-ink">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="py-3 hover:text-azul">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <WhatsButton className="hidden min-h-[3rem] !px-5 text-[0.95rem] md:inline-flex" />
            <button
              ref={btnRef}
              type="button"
              className="inline-flex h-12 min-w-12 items-center justify-center gap-2 rounded-full border border-line px-4 text-[0.95rem] font-semibold text-deep xl:hidden"
              aria-expanded={open}
              aria-controls="menu-celular"
              onClick={() => setOpen((v) => !v)}
            >
              <span aria-hidden="true" className="relative block h-3 w-5">
                <span className={`absolute left-0 top-0 h-px w-5 bg-current transition-transform ${open ? "translate-y-1.5 rotate-45" : ""}`} />
                <span className={`absolute bottom-0 left-0 h-px w-5 bg-current transition-transform ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
              </span>
              {open ? "Fechar" : "Menu"}
            </button>
          </div>
        </div>

        <div
          id="menu-celular"
          ref={panelRef}
          hidden={!open}
          className="h-[calc(100dvh-72px)] overflow-y-auto border-t border-line bg-paper xl:hidden"
        >
          <nav aria-label="Menu do celular" className="mx-auto max-w-[1240px] px-5 pb-10 pt-4 sm:px-8">
            <ul>
              {LINKS.map((l) => (
                <li key={l.href} className="border-b border-line">
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-14 items-center font-serif text-[1.9rem] leading-tight text-deep"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <WhatsButton className="mt-8 w-full" />
          </nav>
        </div>
      </div>
    </header>
  );
}
