import { CONFIG, enderecoCompleto, waLink } from "../config";
import { Logo } from "./Logo";
import { BotaoWhats, IconeConversa, LinhasFluidas } from "./Movimento";

export function CtaFinal() {
  return (
    <section aria-labelledby="t-final" className="on-dark relative overflow-hidden bg-musgo py-24 md:py-32">
      <LinhasFluidas cor="#3A5A48" />
      <div className="wrap relative">
        <h2 id="t-final" className="max-w-4xl font-display text-[clamp(2.6rem,7vw,5.5rem)] leading-[0.98] tracking-[-0.03em] !text-marfim">
          O primeiro passo é uma conversa.
        </h2>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <BotaoWhats href={waLink()} variante="claro">Agendar pelo WhatsApp</BotaoWhats>
          {CONFIG.secoes.agendar && <a href="#agendar" className="btn btn-fio">Solicitar agendamento</a>}
          {CONFIG.instagram.url && (
            <a href={CONFIG.instagram.url} target="_blank" rel="noopener noreferrer" className="btn btn-fio">
              Ver no Instagram<span className="sr-only"> (abre em nova aba)</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

export function Rodape() {
  const p = CONFIG.profissional;
  return (
    <footer className="on-dark bg-musgo-2 pb-28 pt-16 text-areia md:pb-16">
      <div className="wrap grid gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo claro />
          <p className="mt-6 text-marfim">{[p.nome, p.titulo, p.crefito].filter(Boolean).join(", ")}</p>
        </div>
        <div className="text-[0.95rem] md:col-span-4">
          <p>{enderecoCompleto()}</p>
          {CONFIG.endereco.maps && <p className="mt-2"><a className="underline underline-offset-4" href={CONFIG.endereco.maps} target="_blank" rel="noopener noreferrer">Como chegar</a></p>}
        </div>
        <ul className="space-y-2 text-[0.95rem] md:col-span-3">
          {CONFIG.whatsappExibicao && <li><a className="underline underline-offset-4" href={waLink()} target="_blank" rel="noopener noreferrer">WhatsApp {CONFIG.whatsappExibicao}</a></li>}
          {CONFIG.instagram.url && <li><a className="underline underline-offset-4" href={CONFIG.instagram.url} target="_blank" rel="noopener noreferrer">Instagram {CONFIG.instagram.usuario}</a></li>}
          <li><a className="underline underline-offset-4" href="/privacidade.html">Privacidade</a></li>
        </ul>
      </div>
      <div className="wrap mt-12 border-t border-areia/20 pt-6 text-[0.875rem] text-areia/90">
        Conteúdo informativo, sem finalidade de diagnóstico. A indicação de cada atendimento depende de avaliação profissional.
      </div>
    </footer>
  );
}

export function WhatsFlutuante() {
  if (!CONFIG.whatsapp) return null;
  return (
    <>
      <a
        href={waLink()}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-30 hidden h-14 w-14 items-center justify-center rounded-full bg-musgo text-marfim shadow-[0_6px_20px_rgba(31,51,41,0.25)] transition-colors hover:bg-musgo-2 md:flex"
      >
        <IconeConversa className="h-6 w-6" />
        <span className="sr-only">Agendar pelo WhatsApp (abre em nova aba)</span>
      </a>
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-areia bg-marfim/95 px-4 py-3 backdrop-blur-sm md:hidden">
        <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn-primario w-full">
          <IconeConversa /> Agendar pelo WhatsApp<span className="sr-only"> (abre em nova aba)</span>
        </a>
      </div>
    </>
  );
}
