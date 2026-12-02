import { useEffect, useState } from "react";
import { CONFIG, waLink } from "../config";
import { Logo } from "./Logo";
import { IconeConversa } from "./Movimento";

const LINKS = [
  { href: "#atendimento", rotulo: "Atendimento", on: CONFIG.secoes.atendimento },
  { href: "#sobre", rotulo: "Sobre", on: CONFIG.secoes.sobre },
  { href: "#como-funciona", rotulo: "Como funciona", on: CONFIG.secoes.comoFunciona },
  { href: "#duvidas", rotulo: "Dúvidas", on: CONFIG.secoes.duvidas },
  { href: "#contato", rotulo: "Contato", on: CONFIG.secoes.ondeQuando },
  { href: "#agendar", rotulo: "Solicitar agendamento", on: CONFIG.secoes.agendar },
].filter((l) => l.on);

export function Topo() {
  const [rolou, setRolou] = useState(false);
  const [aberto, setAberto] = useState(false);

  useEffect(() => {
    const f = () => setRolou(window.scrollY > 24);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  useEffect(() => {
    if (!aberto) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setAberto(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [aberto]);

  return (
    <div className="fixed inset-x-0 top-0 z-40">
      {CONFIG.rascunho && (
        <p className="bg-musgo-2 px-4 py-1.5 text-center text-[0.8125rem] leading-snug text-areia">
          Rascunho para avaliação. Informações sujeitas a confirmação.
        </p>
      )}
      <header className={`transition-colors duration-300 ${rolou || aberto ? "border-b border-areia bg-marfim" : "border-b border-transparent bg-transparent"}`}>
        <div className="wrap flex h-[4.5rem] items-center justify-between gap-6">
          <a href="#inicio" className="rounded-md">
            <Logo compacto />
          </a>
          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="flex items-center gap-7 text-[0.95rem]">
              {LINKS.filter((l) => l.href !== "#agendar").map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="py-3 text-tinta decoration-argila underline-offset-[6px] hover:underline">{l.rotulo}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            {CONFIG.whatsapp && (
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn-primario hidden !min-h-12 !px-5 !text-[0.95rem] md:inline-flex">
                <IconeConversa className="h-[18px] w-[18px]" /> Agendar pelo WhatsApp
              </a>
            )}
            <button
              type="button"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-musgo/30 text-musgo lg:hidden"
              aria-expanded={aberto}
              aria-controls="menu-movel"
              onClick={() => setAberto((v) => !v)}
            >
              <span className="sr-only">{aberto ? "Fechar menu" : "Abrir menu"}</span>
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                {aberto ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M3 8c3-2 6-2 9 0s6 2 9 0M3 16c3-2 6-2 9 0s6 2 9 0" />}
              </svg>
            </button>
          </div>
        </div>
        <nav id="menu-movel" aria-label="Menu" hidden={!aberto} className="border-t border-areia bg-marfim lg:hidden">
          <ul className="wrap flex flex-col py-3">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setAberto(false)} className="flex min-h-12 items-center border-b border-areia/70 font-display text-[1.4rem] text-musgo">
                  {l.rotulo}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>
    </div>
  );
}
