import { useEffect, useRef, useState } from "react";
import { CONFIG } from "../config";
import { Wordmark } from "../brand/Mark";
import { waLink } from "../lib/whatsapp";
import { ExtLink, WaIcon } from "./ui";

const LINKS = [
  { href: "#atuacao", label: "Atuação", on: CONFIG.secoes.atuacao },
  { href: "#atendimento", label: "Atendimento", on: CONFIG.secoes.atendimento },
  { href: "#como-funciona", label: "Como funciona", on: CONFIG.secoes.comoFunciona },
  { href: "#duvidas", label: "Dúvidas", on: CONFIG.secoes.duvidas },
  { href: "#contato", label: "Contato", on: CONFIG.secoes.contato },
  { href: "#agendar", label: "Agendar", on: CONFIG.secoes.agendar },
].filter((l) => l.on);

export function Top() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    panel.current?.querySelector<HTMLElement>("a,button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuBtn.current?.focus();
      }
      if (e.key === "Tab" && panel.current) {
        const f = panel.current.querySelectorAll<HTMLElement>("a,button");
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="fixed inset-x-0 top-0 z-50">
      {/* Altura da faixa definida no HTML do servidor: sem salto de layout. */}
      <style>{`:root{--bar-h:${CONFIG.rascunho ? 30 : 0}px}`}</style>
      {CONFIG.rascunho && (
        <p
          role="note"
          className="flex h-[var(--bar-h)] items-center justify-center gap-2 overflow-hidden whitespace-nowrap bg-ink-2 px-4 text-center text-[0.6875rem] leading-none text-mist min-[400px]:text-[0.75rem]"
          id="faixa-rascunho"
        >
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-arc" aria-hidden="true" />
          Rascunho para avaliação. Informações sujeitas a confirmação.
        </p>
      )}
      <header
        className={`transition-colors duration-300 ${
          solid || open ? "bg-ink shadow-[0_1px_0_rgba(246,245,242,0.08)]" : "bg-transparent"
        }`}
      >
        <div className="wrap flex h-16 items-center justify-between gap-4 text-paper">
          <a href="#inicio" className="flex min-h-12 items-center rounded-md" aria-label={`${CONFIG.marca}, início`}>
            <Wordmark />
          </a>
          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="flex items-center gap-7 text-[0.9375rem]">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="ulink inline-flex min-h-12 items-center text-paper/90 hover:text-paper">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <ExtLink href={waLink()} className="btn btn-solid-light hidden !min-h-11 !py-2.5 text-[0.9375rem] md:inline-flex">
              <WaIcon className="h-4 w-4" />
              Agendar pelo WhatsApp
            </ExtLink>
            <button
              ref={menuBtn}
              type="button"
              className="inline-flex h-12 min-w-12 items-center justify-center gap-2 rounded-xl px-3 text-[0.9375rem] lg:hidden"
              aria-expanded={open}
              aria-controls="menu-celular"
              onClick={() => setOpen((v) => !v)}
            >
              <span className="relative block h-3 w-5" aria-hidden="true">
                <span
                  className={`absolute left-0 h-px w-5 bg-current transition-transform duration-300 ${
                    open ? "top-1.5 rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 h-px w-5 bg-current transition-transform duration-300 ${
                    open ? "top-1.5 -rotate-45" : "top-3"
                  }`}
                />
              </span>
              {open ? "Fechar" : "Menu"}
            </button>
          </div>
        </div>
      </header>
      <div
        id="menu-celular"
        ref={panel}
        hidden={!open}
        className="h-[calc(100dvh-4rem-var(--bar-h))] overflow-y-auto bg-ink text-paper lg:hidden"
      >
        <nav aria-label="Menu" className="wrap flex flex-col pb-10 pt-4">
          <ul>
            {LINKS.map((l) => (
              <li key={l.href} className="border-b border-paper/10">
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="font-display block py-4 text-[2rem] leading-tight"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <ExtLink href={waLink()} className="btn btn-solid-light mt-8 w-full">
            <WaIcon />
            Agendar pelo WhatsApp
          </ExtLink>
        </nav>
      </div>
    </div>
  );
}
