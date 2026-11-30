import { useEffect, useState } from "react";
import { CONFIG, linkAgendar, rotuloAgendar, temWhatsapp } from "../config";
import { Logo } from "../brand/Logo";
import { Icone } from "./ui";

const links = [
  { href: "#estudio", rotulo: "O estúdio", on: CONFIG.secoes.estudio },
  { href: "#como-funciona", rotulo: "Como funciona", on: CONFIG.secoes.comoFunciona },
  { href: "#duvidas", rotulo: "Dúvidas", on: CONFIG.secoes.duvidas },
  { href: "#contato", rotulo: "Contato", on: CONFIG.secoes.contato },
].filter((l) => l.on);

export function FaixaRascunho() {
  if (!CONFIG.rascunho) return null;
  return (
    <div className="fixed inset-x-0 top-0 z-50 flex h-[var(--faixa)] items-center justify-center bg-folha px-4 text-center text-[0.8rem] leading-tight text-areia">
      Rascunho para avaliação. Informações sujeitas a confirmação.
    </div>
  );
}

export function Cabecalho() {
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

  const topo = CONFIG.rascunho ? "top-[var(--faixa)]" : "top-0";
  return (
    <header
      className={`fixed inset-x-0 ${topo} z-40 transition-[background-color,box-shadow] duration-300 ${
        rolou || aberto ? "bg-areia/95 shadow-[0_1px_0_rgba(75,48,41,.14)] backdrop-blur-sm" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-[1240px] items-center justify-between gap-6 px-4 sm:px-8">
        <a href="#inicio" className="-ml-1 flex min-h-12 items-center p-1 text-cafe" aria-label="Harmônica Pilates, início">
          <Logo className="h-10 w-auto sm:h-11" title="Harmônica Pilates" />
        </a>
        <nav aria-label="Principal" className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="py-3 text-[0.95rem] font-medium text-cafe/85 hover:text-cafe">
              {l.rotulo}
            </a>
          ))}
          <a href={linkAgendar} className="btn btn-cheio" {...(temWhatsapp ? { target: "_blank", rel: "noopener" } : {})}>
            {temWhatsapp ? <Icone.whatsapp className="size-5" /> : <Icone.telefone className="size-5" />}
            {rotuloAgendar}
          </a>
        </nav>
        <button
          type="button"
          className="flex min-h-12 min-w-12 items-center justify-center gap-2 rounded-full px-3 text-[0.95rem] font-medium lg:hidden"
          aria-expanded={aberto}
          aria-controls="menu-celular"
          onClick={() => setAberto((v) => !v)}
        >
          <span>{aberto ? "Fechar" : "Menu"}</span>
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            {aberto ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 9h16M4 15h11" />}
          </svg>
        </button>
      </div>
      <div id="menu-celular" hidden={!aberto} className="border-t border-cafe/10 bg-areia px-4 pb-6 lg:hidden">
        <nav aria-label="Menu do celular" className="flex flex-col">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setAberto(false)} className="display border-b border-cafe/10 py-4 text-3xl">
              {l.rotulo}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function BarraCelular() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-px border-t border-cafe/15 bg-cafe/15 lg:hidden">
      <a href={linkAgendar} className="flex min-h-14 items-center justify-center gap-2 bg-cafe font-semibold text-areia" {...(temWhatsapp ? { target: "_blank", rel: "noopener" } : {})}>
        {temWhatsapp ? <Icone.whatsapp className="size-5" /> : <Icone.telefone className="size-5" />}
        {temWhatsapp ? "WhatsApp" : "Ligar"}
      </a>
      <a href={CONFIG.endereco.maps} target="_blank" rel="noopener" className="flex min-h-14 items-center justify-center gap-2 bg-areia font-semibold text-cafe">
        <Icone.mapa className="size-5" />
        Como chegar
      </a>
    </div>
  );
}
