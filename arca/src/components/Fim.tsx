import { useEffect, useState } from "react";
import { CONFIG, enderecoLinha } from "../config";
import { Mark } from "../brand/Mark";
import { waLink } from "../lib/whatsapp";
import { ExtLink, SectionTitle, ToneRing, WaIcon } from "./ui";

export function CtaFinal() {
  return (
    <section aria-labelledby="titulo-cta" className="relative overflow-hidden bg-ink py-28 text-paper md:py-40">
      <ToneRing className="left-1/2 top-1/2 h-[150vw] w-[150vw] -translate-x-1/2 -translate-y-1/2 md:h-[78vw] md:w-[78vw]" />
      <div className="wrap relative grid grid-cols-1 md:grid-cols-12">
        <div className="md:col-span-8 md:col-start-3">
          <SectionTitle id="titulo-cta" lines={["O primeiro passo", "é uma conversa."]} tone="light" size="display-xl" />
          <div className="mt-12 flex flex-col gap-3 sm:flex-row">
            <ExtLink href={waLink()} className="btn btn-solid-light">
              <WaIcon />
              Agendar pelo WhatsApp
            </ExtLink>
            {CONFIG.instagram.url && (
              <ExtLink href={CONFIG.instagram.url} className="btn btn-line-light">
                Ver no Instagram
              </ExtLink>
            )}
          </div>
          {CONFIG.secoes.agendar && (
            <p className="mt-8 text-mist">
              Prefere preencher um formulário?{" "}
              <a href="#agendar" className="ulink-static text-paper">
                Solicitar agendamento
              </a>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

export function Rodape() {
  return (
    <footer className="border-t border-paper/10 bg-ink pb-12 pt-16 text-paper">
      <div className="wrap grid grid-cols-1 gap-y-10 md:grid-cols-12 md:gap-x-10">
        <div className="md:col-span-5">
          <Mark className="h-16 w-auto" title={CONFIG.marca} />
          <p className="label mt-5 text-paper/85" style={{ fontSize: "0.6875rem" }}>
            {CONFIG.marca}
          </p>
          <p className="nums mt-3 text-[0.9375rem] text-mist">
            {CONFIG.profissional.nome} · {CONFIG.profissional.cargo} ·{" "}
            <span className="whitespace-nowrap">{CONFIG.profissional.registro}</span>
          </p>
        </div>
        <div className="text-[0.9375rem] md:col-span-4">
          <p className="text-paper/85">{enderecoLinha}</p>
          <ul className="mt-4 space-y-1">
            <li>
              <ExtLink href={waLink()} className="ulink inline-flex min-h-12 items-center nums">
                WhatsApp {CONFIG.whatsappExibicao}
              </ExtLink>
            </li>
            {CONFIG.email && (
              <li>
                <a href={`mailto:${CONFIG.email}`} className="ulink inline-flex min-h-12 items-center break-all">
                  {CONFIG.email}
                </a>
              </li>
            )}
            {CONFIG.instagram.url && (
              <li>
                <ExtLink href={CONFIG.instagram.url} className="ulink inline-flex min-h-12 items-center">
                  Instagram {CONFIG.instagram.usuario}
                </ExtLink>
              </li>
            )}
          </ul>
        </div>
        <div className="text-[0.9375rem] md:col-span-3">
          <a href="/privacidade" className="ulink inline-flex min-h-12 items-center">
            Privacidade
          </a>
        </div>
        <p className="border-t border-paper/10 pt-8 text-[0.8125rem] leading-relaxed text-mist md:col-span-12">
          Conteúdo informativo, sem finalidade de diagnóstico. A indicação de cada atendimento depende de avaliação
          profissional.
        </p>
      </div>
    </footer>
  );
}

/** Botão flutuante discreto (desktop) e barra fixa (celular). Aparecem depois do hero. */
export function WaFixo() {
  const [visivel, setVisivel] = useState(false);
  useEffect(() => {
    const on = () => setVisivel(window.scrollY > window.innerHeight * 0.6);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const cls = visivel ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0";
  return (
    <>
      <ExtLink
        href={waLink()}
        label="Agendar pelo WhatsApp"
        hidden={!visivel}
        className={`fixed bottom-6 right-6 z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-ink text-paper ring-1 ring-arc transition duration-300 hover:ring-2 md:flex ${cls}`}
      >
        <WaIcon className="h-6 w-6" />
      </ExtLink>
      <div
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-paper/10 bg-ink px-4 pb-[calc(10px+env(safe-area-inset-bottom))] pt-2.5 transition duration-300 md:hidden ${cls}`}
      >
        <ExtLink href={waLink()} className="btn btn-solid-light w-full" hidden={!visivel}>
          <WaIcon />
          Agendar pelo WhatsApp
        </ExtLink>
      </div>
    </>
  );
}
