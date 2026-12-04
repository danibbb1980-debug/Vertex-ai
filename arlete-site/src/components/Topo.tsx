import { useEffect, useRef, useState } from "react";
import { CONFIG, waLink } from "../config";
import { EMBLEM } from "../emblem";
import { BotaoWhats, IconeWhats, Imagem, LogoLinha, Pluma } from "./ui";

const LINKS = [
  { href: "#atuacao", rotulo: "Atuação", on: CONFIG.secoes.atuacao },
  { href: "#sobre", rotulo: "Sobre", on: CONFIG.secoes.sobre },
  { href: "#como-funciona", rotulo: "Como funciona", on: CONFIG.secoes.comoFunciona },
  { href: "#duvidas", rotulo: "Dúvidas", on: CONFIG.secoes.duvidas && CONFIG.faq.length > 0 },
  { href: "#contato", rotulo: "Contato", on: CONFIG.secoes.contato },
  { href: "#agendar", rotulo: "Solicitar conversa", on: CONFIG.secoes.agendar },
].filter((l) => l.on);

export function Header() {
  const [solido, setSolido] = useState(false);
  const [aberto, setAberto] = useState(false);
  const botaoRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const on = () => setSolido(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    if (!aberto) return;
    document.body.style.overflow = "hidden";
    const primeiro = menuRef.current?.querySelector<HTMLElement>("a");
    primeiro?.focus();
    const tecla = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setAberto(false);
        botaoRef.current?.focus();
      }
      if (e.key === "Tab" && menuRef.current) {
        const foco = Array.from(menuRef.current.querySelectorAll<HTMLElement>("a, button"));
        const todos = [botaoRef.current!, ...foco];
        const i = todos.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey && i <= 0) {
          e.preventDefault();
          todos[todos.length - 1].focus();
        } else if (!e.shiftKey && i === todos.length - 1) {
          e.preventDefault();
          todos[0].focus();
        }
      }
    };
    window.addEventListener("keydown", tecla);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", tecla);
    };
  }, [aberto]);

  return (
    <header className="topo escuro" data-solido={solido || aberto ? "1" : "0"} style={{ background: solido || aberto ? undefined : "transparent" }}>
      <div className="mx-auto flex h-full max-w-[1240px] items-center justify-between gap-6 px-5 sm:px-8">
        <a href="#inicio" className="rounded-md" aria-label="Arlete Costa Barbosa Advogada, voltar ao início">
          <LogoLinha compacto />
        </a>
        <nav aria-label="Principal" className="hidden items-center gap-7 lg:flex">
          {LINKS.map((l) => (
            <a key={l.href} className="nav-link" href={l.href}>
              {l.rotulo}
            </a>
          ))}
          <a className="btn !min-h-[44px] !px-4" href={waLink()} target="_blank" rel="noopener noreferrer">
            <IconeWhats />
            Agendar conversa
            <span className="sr-only"> pelo WhatsApp (abre em nova aba)</span>
          </a>
        </nav>
        <button
          ref={botaoRef}
          type="button"
          className="flex h-12 w-12 items-center justify-center rounded-lg lg:hidden"
          aria-expanded={aberto}
          aria-controls="menu-movel"
          onClick={() => setAberto((v) => !v)}
        >
          <span className="sr-only">{aberto ? "Fechar menu" : "Abrir menu"}</span>
          <span aria-hidden className="relative block h-3 w-6">
            <span className={`absolute left-0 h-px w-6 bg-marfim transition-transform duration-300 ${aberto ? "top-1.5 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 h-px w-6 bg-ouro transition-transform duration-300 ${aberto ? "top-1.5 -rotate-45" : "top-3"}`} />
          </span>
        </button>
      </div>
              {aberto && (
          <div
            id="menu-movel"
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="menu-movel escuro textura fixed inset-x-0 bottom-0 overflow-y-auto px-6 pb-10 pt-6 lg:hidden"
            style={{ top: "calc(var(--faixa) + var(--header))" }}
          >
            <nav aria-label="Menu do celular">
              <ul className="flex flex-col">
                {LINKS.map((l) => (
                  <li key={l.href} className="border-b border-white/10">
                    <a className="display flex min-h-[60px] items-center text-[1.75rem] text-marfim" href={l.href} onClick={() => setAberto(false)}>
                      {l.rotulo}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <BotaoWhats className="mt-8 w-full">Agendar conversa pelo WhatsApp</BotaoWhats>
            <Pluma className="mx-auto mt-10 h-14 w-14 text-ouro-logo opacity-60" />
          </div>
        )}
    </header>
  );
}

function Assinatura() {
  return (
    <svg className="assinatura pointer-events-none absolute -bottom-7 left-[-5%] w-[118%] max-w-[760px] text-ouro sm:-bottom-8" viewBox="0 0 660 110" aria-hidden>
      <path
        className="traco"
        pathLength={1}
        d="M6 80 C 40 42, 72 98, 106 72 C 128 55, 120 40, 108 52 C 94 68, 150 90, 232 76 C 330 58, 420 86, 520 64 C 560 55, 590 46, 612 31"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path className="folha" d="M612 31 Q 624 9 650 3 Q 642 27 612 31 Z" fill="var(--color-ouro-logo)" />
      <path className="folha" d="M612 31 L 641 9" stroke="var(--color-marinho)" strokeWidth="0.9" fill="none" />
    </svg>
  );
}

export function Hero() {
  const p = CONFIG.profissional;
  const foto = CONFIG.fotos.hero;
  return (
    <section id="inicio" aria-labelledby="titulo-hero" className="escuro textura relative overflow-hidden" style={{ paddingTop: "calc(var(--faixa) + var(--header))" }}>
      {/* círculo aberto do logo, em tom sobre tom */}
      <svg className="pointer-events-none absolute -right-40 top-10 h-[760px] w-[760px] text-marfim opacity-[0.06]" viewBox="0 0 64 64" aria-hidden>
        <path d={EMBLEM.arc} fill="none" stroke="currentColor" strokeWidth="0.12" />
      </svg>
      <div className={`relative mx-auto grid max-w-[1240px] gap-12 px-5 pb-20 pt-10 sm:px-8 sm:pt-16 lg:pb-28 ${foto ? "lg:grid-cols-12 lg:items-end" : ""}`}>
        <div className={foto ? "lg:col-span-7 lg:pb-6" : "max-w-3xl"}>
          <p className="max-w-[34ch] text-[0.78rem] lg:max-w-none font-medium uppercase leading-relaxed tracking-[0.16em] text-ouro-claro">
            Advocacia · Cível · Família · Trabalhista · Eldorado, Contagem - MG
          </p>
          <h1 id="titulo-hero" className="relative mt-7 inline-block">
            <span className="versal block text-[2.6rem] leading-[1.04] text-marfim sm:text-[4.1rem] lg:text-[4.6rem]" style={{ letterSpacing: "0.1em" }}>
              <span className="block">Arlete</span>
              <span className="block">Costa</span>
              <span className="block">Barbosa</span>
            </span>
            <Assinatura />
          </h1>
          <p className="mt-12 flex items-center gap-3 text-[0.95rem] tracking-[0.04em] text-marfim/90">
            <span>{p.titulo}</span>
            <span className="h-px w-8 bg-ouro" aria-hidden />
            <span>{p.oab}</span>
          </p>
          <p className="medida mt-6 max-w-[46ch] text-[1.125rem] leading-relaxed text-[#dfe3ec]">
            Atendimento individual nas áreas Cível, de Família e Trabalhista, em Contagem. Agende uma conversa pelo WhatsApp.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <BotaoWhats />
            {CONFIG.secoes.atuacao && (
              <a className="btn btn-linha text-marfim" href="#atuacao">
                Conhecer a atuação
              </a>
            )}
          </div>
        </div>
        {foto && (
          <div className="relative mx-auto w-[78%] max-w-[420px] lg:col-span-5 lg:mr-0 lg:w-full">
            <div className="absolute -inset-3 rounded-t-[999px] rounded-b-[14px] border border-ouro/50" aria-hidden />
            <Imagem
              foto={foto}
              prioridade
              sizes="(min-width: 1024px) 34vw, 70vw"
              className="relative aspect-[4/5] w-full rounded-t-[999px] rounded-b-[10px] object-cover object-[50%_20%]"
            />
          </div>
        )}
      </div>
    </section>
  );
}
