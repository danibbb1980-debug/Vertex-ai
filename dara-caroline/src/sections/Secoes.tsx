import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useId, useRef, useState } from "react";
import { CONFIG, MENSAGENS, temTexto, whatsappUrl } from "../config";
import {
  BotaoWhats,
  CabecalhoSecao,
  IconeInstagram,
  IconeWhats,
  enderecoLinhas,
} from "../components/base";

/* Arco grande em tom sobre tom: só textura, estático */
function ArcoTextura({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 1000 520" className={`pointer-events-none absolute ${className}`} fill="none">
      <path d="M40 500 A460 460 0 0 1 825 175" stroke="currentColor" strokeWidth="1.5" />
      <path d="M40 500 A460 460 0 0 1 960 500" stroke="currentColor" strokeWidth="1" strokeDasharray="2 10" />
      <line x1="40" y1="500" x2="500" y2="500" stroke="currentColor" strokeWidth="1" />
      <circle cx="825" cy="175" r="9" fill="currentColor" />
    </svg>
  );
}

/* ---------------- Atuação: índice editorial com título fixo ---------------- */
export function Atuacao() {
  if (!temTexto(CONFIG.areas)) return null;
  return (
    <section id="atuacao" aria-labelledby="titulo-atuacao" className="py-24 md:py-32">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-36">
            <CabecalhoSecao estreito rotulo="Áreas de atuação" id="titulo-atuacao" linhas={["Onde a", "fisioterapia", "atua"]} />
            <p className="mt-8 max-w-[22rem] text-cinza">
              Quatro áreas, um mesmo ponto de partida: a avaliação do seu movimento, no seu ritmo.
            </p>
          </div>
        </div>

        <div className="lg:col-span-8 lg:col-start-5">
          <ol className="border-t border-floresta/20">
            {CONFIG.areas.map((a, i) => (
              <li key={a.slug} className="group border-b border-floresta/20 py-9 md:py-11">
                <div className="grid grid-cols-[3.25rem_1fr] gap-x-4 md:grid-cols-[6.5rem_1fr] md:gap-x-6">
                  <span aria-hidden="true" className="numeral pt-1 text-[2rem] leading-none text-[#728b7e] md:text-[3.6rem]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-[clamp(1.7rem,3.8vw,2.6rem)] text-floresta transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] motion-safe:group-hover:translate-x-2">
                      {a.nome}
                    </h3>
                    <p className="mt-3 max-w-[34rem] text-tinta/80">{a.frase}</p>
                    <a
                      href={whatsappUrl(MENSAGENS.area(a.mensagem))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-sublinhado mt-4 inline-flex min-h-12 items-center gap-2 text-[0.95rem] font-medium text-floresta"
                    >
                      <IconeWhats className="h-4 w-4" />
                      Perguntar sobre fisioterapia {a.mensagem}
                      <span className="sr-only"> (abre o WhatsApp em nova aba)</span>
                    </a>
                  </div>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <p className="max-w-[24rem] font-serif text-[1.35rem] leading-snug text-floresta">
              A indicação depende de avaliação individual.
            </p>
            <BotaoWhats />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- No consultório ou em casa (seção escura) ---------------- */
export function Locais() {
  if (!CONFIG.atendeConsultorio && !CONFIG.atendeDomicilio) return null;
  const [l1, l2] = enderecoLinhas();
  return (
    <section
      id="onde-atendo"
      aria-labelledby="titulo-locais"
      className="escuro grao relative overflow-hidden bg-floresta py-24 text-areia md:py-32"
    >
      <ArcoTextura className="-right-40 bottom-[-6rem] w-[70rem] max-w-none text-floresta-2 md:-right-20" />
      <div className="container-site relative">
        <CabecalhoSecao escuro rotulo="Onde atendo" id="titulo-locais" linhas={["No consultório", "ou em casa"]} />

        <div className="mt-16 grid gap-0 md:grid-cols-2">
          {CONFIG.atendeConsultorio && (
            <div className="border-t border-areia/25 pt-8 pb-12 md:pr-12">
              <h3 className="text-[clamp(2rem,4.4vw,3.2rem)]">No consultório</h3>
              <address className="mt-6 text-[1.1rem] not-italic leading-relaxed text-areia/90">
                {l1}
                <br />
                {l2}
              </address>
              {CONFIG.mapsUrl && (
                <a href={CONFIG.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-claro mt-8">
                  Como chegar
                  <span className="sr-only"> (abre o Google Maps em nova aba)</span>
                </a>
              )}
            </div>
          )}
          {CONFIG.atendeDomicilio && (
            <div className="border-t border-areia/25 pt-8 pb-12 md:border-l md:pl-12">
              <h3 className="text-[clamp(2rem,4.4vw,3.2rem)]">Em casa</h3>
              <p className="mt-6 max-w-[26rem] text-[1.1rem] leading-relaxed text-areia/90">
                Atendimento a domicílio, combinado pelo WhatsApp: dia, horário e endereço.
              </p>
              <BotaoWhats mensagem={MENSAGENS.domicilio} variante="contorno-claro" className="mt-8">
                Perguntar sobre domicílio
              </BotaoWhats>
            </div>
          )}
        </div>

        {temTexto(CONFIG.cidadesAtendidas) && (
          <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-areia/25 pt-6 text-areia/85">
            <span className="rotulo text-salvia">Cidades</span>
            {CONFIG.cidadesAtendidas.map((c, i) => (
              <span key={c} className="flex items-center gap-4">
                {i > 0 && <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-barro-claro" />}
                {c}
              </span>
            ))}
          </p>
        )}
      </div>
    </section>
  );
}

/* ---------------- Sobre ---------------- */
export function Sobre() {
  const p = CONFIG.profissional;
  const temFoto = temTexto(p.foto);
  return (
    <section id="sobre" aria-labelledby="titulo-sobre" className="py-24 md:py-36">
      <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className={temFoto ? "lg:col-span-7" : "lg:col-span-8"}>
          <p className="rotulo text-cinza">Sobre</p>
          <h2 id="titulo-sobre" className="mt-6 text-[clamp(2.4rem,6.6vw,5rem)] leading-[1.02] text-floresta">
            Compromisso com a sua evolução.{" "}
            <span className="text-floresta/55">Foco na individualidade.</span>
          </h2>
          <p className="mt-8 max-w-[34rem] text-[1.08rem] text-tinta/85">
            {CONFIG.nome} é fisioterapeuta e atende em São João da Boa Vista e Águas da Prata, no
            consultório e a domicílio.
          </p>
        </div>

        <div className={`${temFoto ? "lg:col-span-5" : "lg:col-span-4"} flex flex-col gap-10 lg:pt-16`}>
          {temFoto && (
            <figure className="relative">
              <img
                src={p.foto}
                alt={p.fotoAlt}
                width={640}
                height={800}
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full rounded-[var(--radius-suave)] object-cover"
              />
            </figure>
          )}
          {temTexto(CONFIG.formacao) && (
            <div>
              <p className="rotulo text-cinza">Formação</p>
              <ul className="mt-4 border-t border-floresta/20">
                {CONFIG.formacao.map((f) => (
                  <li key={f} className="border-b border-floresta/20 py-4 text-[1.02rem] text-floresta">
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          )}
          <p className="text-[0.85rem] tracking-[0.08em] text-cinza">
            {p.nome}, {p.titulo} · <span className="whitespace-nowrap">{p.registro}</span>
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Como funciona: linha do tempo vertical ---------------- */
const ETAPAS = [
  {
    titulo: "Contato pelo WhatsApp",
    texto: "Você conta o que precisa e escolhe entre consultório e domicílio.",
  },
  {
    titulo: "Avaliação individual",
    texto: "Uma conversa sobre a sua rotina e a avaliação do movimento, antes de qualquer conduta.",
  },
  {
    titulo: "Plano explicado com clareza",
    texto: "O que será feito e por quê, explicado com calma e sem termos difíceis.",
  },
  {
    titulo: "Acompanhamento",
    texto: "A evolução é observada a cada encontro, e o plano se ajusta quando for preciso.",
  },
];

export function ComoFunciona() {
  const ref = useRef<HTMLOListElement>(null);
  const reduzir = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const escala = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="como-funciona" aria-labelledby="titulo-como" className="bg-areia-2/70 py-24 md:py-32">
      <div className="container-site grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <CabecalhoSecao estreito rotulo="Como funciona" id="titulo-como" linhas={["Do primeiro", "contato ao", "acompanhamento"]} />
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <ol ref={ref} className="relative">
            <span aria-hidden="true" className="absolute top-3 bottom-3 left-[1.6rem] w-px bg-floresta/15 md:left-[2.3rem]" />
            <motion.span
              aria-hidden="true"
              style={{ scaleY: reduzir ? 1 : escala }}
              className="absolute top-3 bottom-3 left-[1.6rem] w-px origin-top bg-floresta md:left-[2.3rem]"
            />
            {ETAPAS.map((e, i) => (
              <li key={e.titulo} className="relative grid grid-cols-[3.2rem_1fr] gap-x-5 pb-14 last:pb-0 md:grid-cols-[4.6rem_1fr] md:gap-x-8">
                <span
                  aria-hidden="true"
                  className="numeral relative z-10 flex h-[3.2rem] w-[3.2rem] items-center justify-center rounded-full border border-floresta/25 bg-areia text-[1.5rem] text-floresta md:h-[4.6rem] md:w-[4.6rem] md:text-[2.2rem]"
                >
                  {i + 1}
                </span>
                <div className="pt-2 md:pt-4">
                  <h3 className="text-[clamp(1.45rem,2.8vw,1.9rem)] text-floresta">
                    <span className="sr-only">Etapa {i + 1}: </span>
                    {e.titulo}
                  </h3>
                  <p className="mt-2 max-w-[28rem] text-tinta/80">{e.texto}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-12 border-t border-floresta/20 pt-5 text-[0.95rem] text-cinza">
            As etapas variam conforme cada caso.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Dúvidas: acordeão acessível ---------------- */
function ItemFaq({ pergunta, resposta, indice }: { pergunta: string; resposta: string; indice: number }) {
  const [aberto, setAberto] = useState(false);
  const base = useId();
  const idBotao = `${base}-b`;
  const idPainel = `${base}-p`;
  return (
    <li className="border-b border-floresta/20">
      <h3 className="font-sans text-[1.08rem] font-medium leading-snug tracking-normal">
        <button
          id={idBotao}
          type="button"
          aria-expanded={aberto}
          aria-controls={idPainel}
          onClick={() => setAberto((v) => !v)}
          className="flex min-h-16 w-full items-center gap-4 py-5 text-left text-floresta"
        >
          <span aria-hidden="true" className="numeral w-7 shrink-0 text-[0.95rem] text-cinza">
            {String(indice + 1).padStart(2, "0")}
          </span>
          <span className="flex-1">{pergunta}</span>
          <span aria-hidden="true" className="relative h-4 w-4 shrink-0">
            <span className="absolute top-1/2 left-0 h-px w-4 bg-current" />
            <span
              className={`absolute top-0 left-1/2 h-4 w-px bg-current transition-transform duration-300 ${aberto ? "scale-y-0" : "scale-y-100"}`}
            />
          </span>
        </button>
      </h3>
      <div
        id={idPainel}
        role="region"
        aria-labelledby={idBotao}
        className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${aberto ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <div className="overflow-hidden" hidden={!aberto} >
          <p className="max-w-[40rem] pb-6 pl-11 text-tinta/80">{resposta}</p>
        </div>
      </div>
    </li>
  );
}

export function Duvidas() {
  if (!temTexto(CONFIG.faq)) return null;
  return (
    <section id="duvidas" aria-labelledby="titulo-duvidas" className="py-24 md:py-32">
      <div className="container-site grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <CabecalhoSecao estreito rotulo="Dúvidas frequentes" id="titulo-duvidas" linhas={["Antes do", "primeiro passo"]} />
          <p className="mt-8 max-w-[22rem] text-cinza">
            Conteúdo informativo. O que depende do seu caso é combinado na avaliação.
          </p>
        </div>
        <ul className="border-t border-floresta/20 lg:col-span-7 lg:col-start-6">
          {CONFIG.faq.map((f, i) => (
            <ItemFaq key={f.pergunta} indice={i} {...f} />
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------- Contato ---------------- */
const NOMES_DIAS = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
const hh = (s: string) => s.replace(":00", "h").replace(/^(\d\d):(\d\d)$/, "$1h$2");

function linhasHorario() {
  const h = CONFIG.horarios;
  const linhas: { dias: string; texto: string }[] = [];
  const ordem = [1, 2, 3, 4, 5, 6, 0];
  let i = 0;
  while (i < ordem.length) {
    const d = ordem[i];
    const atual = h[d];
    let j = i;
    while (
      j + 1 < ordem.length &&
      JSON.stringify(h[ordem[j + 1]]) === JSON.stringify(atual)
    )
      j++;
    const nome =
      i === j
        ? NOMES_DIAS[d]
        : j - i === 1
          ? `${NOMES_DIAS[d]} e ${NOMES_DIAS[ordem[j]].toLowerCase()}`
          : `${NOMES_DIAS[d]} a ${NOMES_DIAS[ordem[j]].toLowerCase()}`;
    linhas.push({ dias: nome, texto: atual ? `${hh(atual.abre)} às ${hh(atual.fecha)}` : "Fechado" });
    i = j + 1;
  }
  return linhas;
}

export function Contato() {
  const [l1, l2] = enderecoLinhas();
  return (
    <section id="contato" aria-labelledby="titulo-contato" className="border-t border-floresta/15 py-24 md:py-32">
      <div className="container-site">
        <CabecalhoSecao rotulo="Contato" id="titulo-contato" linhas={["Endereço, horários", "e conversa"]} />

        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          {/* Cartão de endereço */}
          <div className="relative overflow-hidden rounded-[var(--radius-suave)] border border-floresta/20 bg-[#fbf9f5] p-7 md:p-10 lg:col-span-7">
            <ArcoTextura className="-right-24 -bottom-24 w-[34rem] text-areia-2" />
            <div className="relative">
              <p className="rotulo text-cinza">Consultório</p>
              <address className="mt-5 font-serif text-[clamp(1.6rem,3.4vw,2.3rem)] leading-[1.15] not-italic text-floresta">
                {l1}
                <br />
                <span className="text-floresta/70">{l2}</span>
              </address>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={CONFIG.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primario">
                  Como chegar
                  <span className="sr-only"> (abre o Google Maps em nova aba)</span>
                </a>
                <BotaoWhats variante="contorno" />
              </div>
            </div>
          </div>

          {/* Horários e canais */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="rounded-[var(--radius-suave)] border border-floresta/20 p-7 md:p-9">
              <h3 className="font-sans text-[0.75rem] font-semibold tracking-[0.16em] text-cinza uppercase">
                Horários
              </h3>
              <dl className="mt-4">
                {linhasHorario().map((l) => (
                  <div key={l.dias} className="flex items-baseline justify-between gap-4 border-b border-floresta/15 py-3 last:border-0">
                    <dt className="text-tinta/85">{l.dias}</dt>
                    <dd className="numeral text-right text-[1.05rem] text-floresta">{l.texto}</dd>
                  </div>
                ))}
              </dl>
              <ul className="mt-4 space-y-1 text-[0.9rem] text-cinza">
                {CONFIG.avisosHorario.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>

            <ul className="grid gap-px overflow-hidden rounded-[var(--radius-suave)] border border-floresta/20 bg-floresta/15 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <li className="bg-areia">
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-20 items-center gap-3 p-5 text-floresta transition-colors hover:bg-areia-2"
                >
                  <IconeWhats className="h-5 w-5" />
                  <span>
                    <span className="block text-[0.8rem] text-cinza">WhatsApp</span>
                    <span className="numeral text-[1.05rem]">{CONFIG.whatsappExibicao}</span>
                  </span>
                  <span className="sr-only"> (abre em nova aba)</span>
                </a>
              </li>
              {CONFIG.instagram.url && (
                <li className="bg-areia">
                  <a
                    href={CONFIG.instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-20 items-center gap-3 p-5 text-floresta transition-colors hover:bg-areia-2"
                  >
                    <IconeInstagram className="h-5 w-5" />
                    <span>
                      <span className="block text-[0.8rem] text-cinza">Instagram</span>
                      <span className="text-[1.05rem]">{CONFIG.instagram.usuario}</span>
                    </span>
                    <span className="sr-only"> (abre em nova aba)</span>
                  </a>
                </li>
              )}
              {temTexto(CONFIG.email) && (
                <li className="bg-areia sm:col-span-2 lg:col-span-1 xl:col-span-2">
                  <a href={`mailto:${CONFIG.email}`} className="flex min-h-20 items-center p-5 text-floresta">
                    {CONFIG.email}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        {temTexto(CONFIG.mapaIncorporadoUrl) && (
          <iframe
            title="Mapa do consultório"
            src={CONFIG.mapaIncorporadoUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="mt-6 h-80 w-full rounded-[var(--radius-suave)] border border-floresta/20"
          />
        )}
      </div>
    </section>
  );
}

/* ---------------- CTA final ---------------- */
export function CtaFinal() {
  return (
    <section aria-labelledby="titulo-cta" className="escuro grao relative overflow-hidden bg-floresta py-24 text-areia md:py-36">
      <ArcoTextura className="-left-24 bottom-[-4rem] w-[62rem] max-w-none text-floresta-2" />
      <div className="container-site relative grid gap-10 md:grid-cols-12 md:items-end">
        <div className="md:col-span-8">
          <h2 id="titulo-cta" className="text-[clamp(2.6rem,7.5vw,5.8rem)] leading-[0.98]">
            O primeiro passo é uma conversa.
          </h2>
        </div>
        <div className="flex flex-col gap-3 md:col-span-4 md:items-start">
          <BotaoWhats variante="claro" />
          {CONFIG.instagram.url && (
            <a href={CONFIG.instagram.url} target="_blank" rel="noopener noreferrer" className="btn btn-contorno-claro">
              <IconeInstagram />
              Ver no Instagram
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          )}
          <a href="#agendar" className="link-sublinhado mt-2 inline-flex min-h-12 items-center text-areia/90">
            Ou preencha o pedido de agendamento
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Rodapé ---------------- */
export function Rodape() {
  const [l1, l2] = enderecoLinhas();
  return (
    <footer className="bg-floresta-3 pt-16 pb-28 text-areia/85 md:pb-14">
      <div className="container-site">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <span className="sr-only">{CONFIG.nome}</span>
            <Marca />
          </div>
          <div className="text-[0.95rem] md:col-span-4">
            <p className="rotulo text-salvia">Consultório</p>
            <address className="mt-3 not-italic">
              {l1}
              <br />
              {l2}
            </address>
            <p className="mt-4">
              Atendimento a domicílio em {CONFIG.cidadesAtendidas.join(" e ")}.
            </p>
          </div>
          <div className="text-[0.95rem] md:col-span-3">
            <p className="rotulo text-salvia">Contato</p>
            <ul className="mt-3 space-y-1">
              <li>
                <a className="link-sublinhado inline-flex min-h-10 items-center" href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                  WhatsApp {CONFIG.whatsappExibicao}
                </a>
              </li>
              <li>
                <a className="link-sublinhado inline-flex min-h-10 items-center" href={CONFIG.instagram.url} target="_blank" rel="noopener noreferrer">
                  Instagram {CONFIG.instagram.usuario}
                </a>
              </li>
              <li>
                <a className="link-sublinhado inline-flex min-h-10 items-center" href="/privacidade.html">
                  Privacidade
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-areia/15 pt-6 text-[0.85rem] text-areia/70">
          <p className="max-w-[46rem]">
            Conteúdo informativo, sem finalidade de diagnóstico. A indicação de cada atendimento
            depende de avaliação profissional.
          </p>
          <p className="mt-3">
            {CONFIG.nome}, {CONFIG.titulo} · <span className="whitespace-nowrap">{CONFIG.registro}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

function Marca() {
  return (
    <span className="inline-flex flex-col">
      <span aria-hidden="true" className="font-serif text-[2rem] leading-none text-areia">
        {CONFIG.nome}
      </span>
      <span aria-hidden="true" className="mt-2 text-[0.7rem] font-semibold tracking-[0.18em] text-salvia uppercase">
        {CONFIG.titulo} · {CONFIG.registro}
      </span>
    </span>
  );
}
