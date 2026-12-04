import { useEffect, useId, useRef, useState } from "react";
import { CONFIG, waLink } from "../config";
import { BotaoWhats, IconeInsta, IconeMapa, IconeWhats, Imagem, Pluma, TituloSecao, enderecoCompleto } from "./ui";

const CONTAINER = "mx-auto max-w-[1240px] px-5 sm:px-8";
const CADA_CASO = "Cada caso exige análise individual.";

/* ---------------- Atuação: índice editorial ---------------- */
export function Atuacao() {
  if (!CONFIG.areas.length) return null;
  return (
    <section id="atuacao" aria-labelledby="t-atuacao" className="py-24 sm:py-32">
      <div className={`${CONTAINER} grid gap-12 lg:grid-cols-12`}>
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-[calc(var(--faixa)+var(--header)+40px)]">
            <TituloSecao id="t-atuacao" linhas={["Áreas de", "atuação"]} />
            <p className="medida mt-6 max-w-[34ch] text-tinta-suave">
              Três áreas do direito, um mesmo modo de trabalhar: ouvir, explicar com clareza e indicar os caminhos possíveis.
            </p>
          </div>
        </div>
        <div className="lg:col-span-8">
          <ul>
            {CONFIG.areas.map((a) => (
              <li key={a.nome} className="area grid gap-3 py-9 sm:grid-cols-[minmax(0,15rem)_1fr] sm:gap-10 sm:py-11">
                <h3 className="display text-[2rem] leading-[1.05] sm:text-[2.35rem]">{a.nome}</h3>
                <p className="medida text-[1.0625rem] text-tinta-suave sm:pt-2">{a.frase}</p>
              </li>
            ))}
          </ul>
          <div className="mt-12 grid gap-8 rounded-[10px] bg-marinho p-8 text-marfim sm:grid-cols-[auto_1fr] sm:items-center sm:gap-10 sm:p-10">
            <Pluma className="h-14 w-14 text-ouro-logo" />
            <div>
              <h3 className="display text-[1.9rem] leading-tight">Conversa inicial</h3>
              <p className="medida mt-2 text-[#dfe3ec]">
                O primeiro passo, em qualquer das três áreas: uma conversa no escritório para entender a situação antes de qualquer orientação.
              </p>
            </div>
          </div>
          <div className="mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="display text-[1.5rem]">{CADA_CASO}</p>
            <BotaoWhats variante="tinta" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Sobre ---------------- */
export function Sobre() {
  const p = CONFIG.profissional;
  const foto = CONFIG.fotos.sobre;
  const areas = CONFIG.areas.map((a) => a.nome.replace("Direito ", ""));
  return (
    <section id="sobre" aria-labelledby="t-sobre" className="relative overflow-hidden bg-papel py-24 sm:py-32">
      {/* traço em tom sobre tom */}
      <svg className="pointer-events-none absolute -left-10 bottom-10 w-[120%] max-w-none text-ouro opacity-[0.16]" viewBox="0 0 660 110" aria-hidden>
        <path d="M6 80 C 40 42, 72 98, 106 72 C 128 55, 120 40, 108 52 C 94 68, 150 90, 232 76 C 330 58, 420 86, 520 64 C 560 55, 590 46, 612 31" fill="none" stroke="currentColor" strokeWidth="0.6" />
      </svg>
      <div className={`${CONTAINER} relative grid items-center gap-14 ${foto ? "lg:grid-cols-12" : ""}`}>
        {foto && (
          <div className="relative lg:col-span-5">
            <Imagem foto={foto} sizes="(min-width: 1024px) 38vw, 92vw" className="aspect-[4/5] w-full rounded-[10px] object-cover object-[50%_25%]" />
            <div className="absolute -bottom-6 -right-4 hidden rounded-[10px] bg-marinho px-6 py-5 text-marfim sm:block">
              <p className="versal text-[0.95rem] text-ouro-claro">{p.nome}</p>
              <p className="mt-1 text-[0.875rem] text-[#dfe3ec]">
                {p.titulo}, {p.oab}
              </p>
            </div>
          </div>
        )}
        <div className={foto ? "lg:col-span-6 lg:col-start-7" : "max-w-3xl"}>
          <TituloSecao id="t-sobre" linhas={["Quem vai", "atender você"]} />
          <p className="display mt-10 text-[1.75rem] leading-snug sm:text-[2.1rem]">
            {p.nome}, {p.titulo.toLowerCase()}, {p.oab}.
          </p>
          <div className="medida mt-6 space-y-4 text-tinta-suave">
            <p>
              Atua nas áreas {areas.slice(0, -1).join(", ")} e {areas[areas.length - 1]}, com atendimento individual no escritório do Eldorado, em Contagem.
            </p>
            <p>
              Cada atendimento começa por uma conversa, para entender a situação e explicar, em linguagem simples, quais são os caminhos possíveis.
            </p>
          </div>
          <ul className="mt-9 flex flex-wrap gap-2.5" aria-label="Áreas de atuação">
            {CONFIG.areas.map((a) => (
              <li key={a.nome} className="rounded-full border border-tinta/20 px-4 py-1.5 text-[0.875rem]">
                {a.nome}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Onde e quando ---------------- */
function Horarios({ claro = false }: { claro?: boolean }) {
  const h = CONFIG.horarios;
  return (
    <div>
      <dl className="divide-y divide-current/15">
        {h.resumo.map((r) => (
          <div key={r.dias} className="flex items-baseline justify-between gap-6 py-3">
            <dt>{r.dias}</dt>
            <dd className={`display text-[1.35rem] ${r.horas === "Fechado" ? (claro ? "text-[#b9c1d1]" : "text-tinta-suave") : ""}`}>{r.horas}</dd>
          </div>
        ))}
      </dl>
      {h.aviso && <p className={`mt-3 text-[0.875rem] ${claro ? "text-[#c9cfdc]" : "text-tinta-suave"}`}>{h.aviso}</p>}
    </div>
  );
}

function BotaoMapa({ className = "" }: { className?: string }) {
  if (!CONFIG.endereco.mapsUrl) return null;
  return (
    <a className={`btn btn-linha ${className}`} href={CONFIG.endereco.mapsUrl} target="_blank" rel="noopener noreferrer">
      <IconeMapa />
      Como chegar
      <span className="sr-only"> (abre o Google Maps em nova aba)</span>
    </a>
  );
}

export function OndeQuando() {
  const e = CONFIG.endereco;
  const foto = CONFIG.fotos.ondeQuando;
  return (
    <section id="onde-e-quando" aria-labelledby="t-onde" className="py-24 sm:py-32">
      <div className={`${CONTAINER} grid gap-14 ${foto ? "lg:grid-cols-12 lg:items-start" : ""}`}>
        <div className={foto ? "lg:col-span-7" : ""}>
          <TituloSecao id="t-onde" linhas={["Onde e", "quando"]} />
          <div className="mt-12 grid gap-12 sm:grid-cols-2">
            <div>
              <h3 className="rotulo">Endereço</h3>
              <address className="display mt-3 text-[1.6rem] not-italic leading-snug">
                {e.linha1}
                <br />
                {e.bairro}, {e.cidade} - {e.uf}
                <br />
                <span className="font-sans text-[1rem] text-tinta-suave">CEP {e.cep}</span>
              </address>
              {e.referencia && <p className="mt-3 text-[0.9375rem] text-tinta-suave">No Google, aparece como {e.referencia}.</p>}
              <BotaoMapa className="mt-6 text-tinta" />
            </div>
            <div>
              <h3 className="rotulo">Horário de atendimento</h3>
              <div className="mt-2">
                <Horarios />
              </div>
            </div>
          </div>
          <div className="mt-12">
            <BotaoWhats variante="tinta" />
          </div>
        </div>
        {foto && (
          <figure className="lg:col-span-4 lg:col-start-9">
            <Imagem foto={foto} sizes="(min-width: 1024px) 30vw, 92vw" className="aspect-[4/5] w-full rounded-[10px] object-cover object-[60%_30%]" />
          </figure>
        )}
      </div>
    </section>
  );
}

/* ---------------- Como funciona: linha do tempo ---------------- */
export function ComoFunciona() {
  const listaRef = useRef<HTMLOListElement>(null);
  const [progresso, setProgresso] = useState(0);
  const [ativa, setAtiva] = useState(-1);

  useEffect(() => {
    const lista = listaRef.current;
    if (!lista) return;
    let ativo = false;
    let raf = 0;
    const calcular = () => {
      raf = 0;
      const r = lista.getBoundingClientRect();
      const alvo = window.innerHeight * 0.62;
      const p = Math.min(1, Math.max(0, (alvo - r.top) / r.height));
      setProgresso(p);
      const itens = Array.from(lista.children) as HTMLElement[];
      let a = -1;
      itens.forEach((it, i) => {
        if (it.getBoundingClientRect().top < alvo) a = i;
      });
      setAtiva(a);
    };
    const onScroll = () => {
      if (ativo && !raf) raf = requestAnimationFrame(calcular);
    };
    const io = new IntersectionObserver(([e]) => {
      ativo = e.isIntersecting;
      if (ativo) calcular();
    });
    io.observe(lista);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  if (!CONFIG.etapas.length) return null;
  return (
    <section id="como-funciona" aria-labelledby="t-como" className="escuro textura py-24 sm:py-32">
      <div className={`${CONTAINER} grid gap-14 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-[calc(var(--faixa)+var(--header)+40px)]">
            <TituloSecao id="t-como" linhas={["Como", "funciona"]} claro />
            <p className="medida mt-6 max-w-[36ch] text-[#dfe3ec]">Do primeiro contato ao acompanhamento, em quatro etapas.</p>
            <p className="mt-4 text-[0.9375rem] text-[#c9cfdc]">As etapas variam conforme cada caso.</p>
          </div>
        </div>
        <ol ref={listaRef} className="relative lg:col-span-7" style={{ ["--p" as string]: progresso }}>
          <span className="trilho" aria-hidden>
            <span className="trilho-progresso" />
          </span>
          {CONFIG.etapas.map((e, i) => (
            <li key={e.titulo} className="etapa relative grid grid-cols-[48px_1fr] gap-6 pb-14 last:pb-0" data-ativa={i <= ativa ? "1" : "0"}>
              <span className="marco relative z-[1]" aria-hidden>
                {i + 1}
              </span>
              <div className="pt-1.5">
                <h3 className="display text-[1.9rem] leading-tight sm:text-[2.25rem]">
                  <span className="sr-only">Etapa {i + 1}: </span>
                  {e.titulo}
                </h3>
                <p className="medida mt-3 max-w-[44ch] text-[#dfe3ec]">{e.texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------- Dúvidas ---------------- */
export function Duvidas() {
  const [aberta, setAberta] = useState<number | null>(0);
  const base = useId();
  if (!CONFIG.faq.length) return null;
  return (
    <section id="duvidas" aria-labelledby="t-duvidas" className="py-24 sm:py-32">
      <div className={`${CONTAINER} grid gap-12 lg:grid-cols-12`}>
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-[calc(var(--faixa)+var(--header)+40px)]">
            <TituloSecao id="t-duvidas" linhas={["Dúvidas", "frequentes"]} />
            <p className="medida mt-6 max-w-[32ch] text-tinta-suave">
              Respostas gerais, apenas informativas. Não substituem a orientação sobre a sua situação.
            </p>
          </div>
        </div>
        <div className="lg:col-span-8">
          {CONFIG.faq.map((f, i) => {
            const aberto = aberta === i;
            const bid = `${base}-b${i}`;
            const pid = `${base}-p${i}`;
            return (
              <div key={f.p} className="faq-item">
                <h3>
                  <button id={bid} className="faq-botao" aria-expanded={aberto} aria-controls={pid} onClick={() => setAberta(aberto ? null : i)}>
                    <span>{f.p}</span>
                    <span className="faq-sinal" aria-hidden />
                  </button>
                </h3>
                <div id={pid} role="region" aria-labelledby={bid} className="faq-painel" data-aberto={aberto ? "1" : "0"}>
                  <div inert={!aberto ? true : undefined}>
                    <p className="medida pb-7 pr-8 text-tinta-suave">
                      {f.r} {CADA_CASO}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Contato ---------------- */
export function Contato() {
  const itens = [
    CONFIG.whatsapp && {
      rotulo: "WhatsApp",
      valor: CONFIG.whatsappExibicao,
      href: waLink(),
      icone: <IconeWhats className="h-6 w-6" />,
      acao: "Enviar mensagem",
      externo: true,
    },
    CONFIG.instagram.url && {
      rotulo: "Instagram",
      valor: CONFIG.instagram.usuario,
      href: CONFIG.instagram.url,
      icone: <IconeInsta className="h-6 w-6" />,
      acao: "Ver perfil",
      externo: true,
    },
    CONFIG.email && { rotulo: "E-mail", valor: CONFIG.email, href: `mailto:${CONFIG.email}`, icone: null, acao: "Escrever", externo: false },
    {
      rotulo: "Endereço",
      valor: enderecoCompleto(),
      href: CONFIG.endereco.mapsUrl,
      icone: <IconeMapa className="h-6 w-6" />,
      acao: "Como chegar",
      externo: true,
    },
  ].filter(Boolean) as { rotulo: string; valor: string; href: string; icone: React.ReactNode; acao: string; externo: boolean }[];

  return (
    <section id="contato" aria-labelledby="t-contato" className="bg-papel py-24 sm:py-28">
      <div className={CONTAINER}>
        <TituloSecao id="t-contato" linhas={["Contato"]} />
        <ul className="mt-12">
          {itens.map((it) => (
            <li key={it.rotulo} className="contato-linha">
              <a
                href={it.href}
                {...(it.externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group grid min-h-[64px] items-baseline gap-2 py-6 sm:grid-cols-[12rem_1fr_auto] sm:gap-8"
              >
                <span className="flex items-center gap-3 text-ouro">
                  {it.icone}
                  <span className="rotulo">{it.rotulo}</span>
                </span>
                <span className="display text-[1.5rem] leading-snug text-tinta underline decoration-ouro/0 decoration-1 underline-offset-[6px] transition group-hover:decoration-ouro sm:text-[2rem]">
                  {it.valor}
                </span>
                <span className="hidden text-[0.875rem] text-tinta-suave sm:block">{it.acao}</span>
                {it.externo && <span className="sr-only"> (abre em nova aba)</span>}
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-10 grid gap-8 sm:grid-cols-[12rem_1fr] sm:gap-8">
          <h3 className="rotulo pt-3">Horário de atendimento</h3>
          <div className="max-w-md">
            <Horarios />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- CTA final ---------------- */
export function CtaFinal() {
  return (
    <section aria-labelledby="t-cta" className="escuro textura relative overflow-hidden py-24 sm:py-32">
      <svg className="pointer-events-none absolute -right-20 bottom-6 w-[90%] max-w-[900px] text-ouro opacity-25" viewBox="0 0 660 110" aria-hidden>
        <path d="M6 80 C 40 42, 72 98, 106 72 C 128 55, 120 40, 108 52 C 94 68, 150 90, 232 76 C 330 58, 420 86, 520 64 C 560 55, 590 46, 612 31" fill="none" stroke="currentColor" strokeWidth="0.8" />
        <path d="M612 31 Q 624 9 650 3 Q 642 27 612 31 Z" fill="currentColor" />
      </svg>
      <div className={`${CONTAINER} relative`}>
        <TituloSecao id="t-cta" linhas={["O primeiro passo", "é uma conversa."]} className="!text-[2.6rem] sm:!text-[4rem] lg:!text-[4.75rem]" claro />
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <BotaoWhats />
          {CONFIG.secoes.agendar && (
            <a className="btn btn-linha text-marfim" href="#agendar">
              Escolher dia e horário
            </a>
          )}
          {CONFIG.instagram.url && (
            <a className="btn btn-linha text-marfim" href={CONFIG.instagram.url} target="_blank" rel="noopener noreferrer">
              <IconeInsta />
              Ver no Instagram
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
