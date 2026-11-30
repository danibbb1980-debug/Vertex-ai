import { useRef } from "react";
import { useReducedMotion, useScroll, useTransform } from "motion/react";
import { m as motion, LazyMotion, domAnimation } from "motion/react";
import {
  CONFIG, enderecoLinha, horariosAgrupados, linkAgendar, linkTelefone, linkWhatsapp, rotuloAgendar, temWhatsapp,
} from "../config";
import { Logo, MarkShapes } from "../brand/Logo";
import { Container, Foto, Icone, Titulo, useRevelar } from "./ui";

const attrsAgendar = temWhatsapp ? { target: "_blank", rel: "noopener" } : {};
function BotaoAgendar({ claro = false }: { claro?: boolean }) {
  return (
    <a href={linkAgendar} className={`btn ${claro ? "btn-claro" : "btn-cheio"}`} {...attrsAgendar}>
      {temWhatsapp ? <Icone.whatsapp className="size-5" /> : <Icone.telefone className="size-5" />}
      {rotuloAgendar}
    </a>
  );
}

/* S da marca em tom sobre tom, como textura */
function TracoFundo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 -2 90 158" aria-hidden="true" className={`pointer-events-none absolute ${className}`} fill="currentColor">
      <MarkShapes />
    </svg>
  );
}

/* ---------- O estúdio ---------- */
const pontos = [
  { t: "Conversa e orientação antes da aula", d: "Você conta sua rotina e o que procura. A aula parte dessa conversa." },
  { t: "Sala preparada para receber você", d: "Ambiente calmo, luz natural e tudo organizado antes de você chegar." },
  { t: "Acompanhamento ao longo das aulas", d: "A orientação continua a cada encontro, no seu ritmo." },
];

export function Estudio() {
  const ref = useRevelar<HTMLDivElement>();
  return (
    <section id="estudio" aria-labelledby="estudio-titulo" className="relative bg-papel py-24 sm:py-32">
      <Container>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-[calc(var(--faixa)+7rem)]">
              <Titulo id="estudio-titulo" rotulo="O estúdio" linhas={["Um Pilates", "que ensina", "o corpo."]} />
              <p className="mt-8 max-w-[38ch] text-[1.15rem] text-cafe/90">
                E não apenas faz você repetir movimentos. É essa a intenção do {CONFIG.metodo}, o jeito como as aulas são conduzidas aqui.
              </p>
              <div className="mt-10 hidden overflow-hidden rounded-2xl lg:block">
                <Foto
                  nome="parede-metodo"
                  largura={1100}
                  altura={821}
                  sizes="40vw"
                  alt="Parede da recepção com a frase “Antes de tudo, aprenda a respirar corretamente”, a palavra contrair escrita à mão e a assinatura Método Harmônica"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7" ref={ref}>
            <figure>
              <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-linho">
                <Foto
                  nome="recepcao"
                  largura={1100}
                  altura={1458}
                  sizes="(min-width: 1024px) 45vw, 92vw"
                  alt="Recepção com balcão curvo de madeira marcado com o traço da marca, poltronas caramelo e luminárias pendentes douradas"
                />
              </div>
              <figcaption className="mt-3 text-sm text-cinza">A recepção, logo na entrada.</figcaption>
            </figure>

            <ul className="mt-14 border-t border-cafe/15">
              {pontos.map((p) => (
                <li key={p.t} className="grid grid-cols-[1.5rem_1fr] gap-4 border-b border-cafe/15 py-7">
                  <span aria-hidden="true" className="mt-3 block size-2.5 rounded-full bg-terracota" />
                  <div>
                    <h3 className="display text-[1.9rem] leading-tight">{p.t}</h3>
                    <p className="mt-2 max-w-[44ch] text-cafe/80">{p.d}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-12 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="display text-[1.9rem] leading-tight">Cada pessoa começa de um ponto diferente.</p>
              <BotaoAgendar />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ---------- Galeria ---------- */
type Item = { nome: string; alt: string; leg: string; w: number; h: number; cls: string; pessoas?: boolean };
const fotos: Item[] = [
  { nome: "sala-cadillac", w: 1100, h: 1389, leg: "Sala de aparelhos", cls: "col-span-2 lg:col-span-7 lg:row-span-2 aspect-[4/5] lg:aspect-auto",
    alt: "Três aparelhos cadillac com base de madeira e barras metálicas, lado a lado, em sala com piso de taco e janelas" },
  { nome: "janelas", w: 1100, h: 821, leg: "Claraboia e janelas", cls: "col-span-2 lg:col-span-5 aspect-[4/3] lg:aspect-auto",
    alt: "Corredor externo com claraboia de vidro e janelas amplas que mostram os aparelhos por dentro" },
  { nome: "recepcao-entrada", w: 1100, h: 730, leg: "A porta de entrada", cls: "col-span-2 lg:col-span-5 aspect-[4/3] lg:aspect-auto", pessoas: true,
    alt: "Duas mulheres sorrindo na porta de vidro da entrada, segurando os puxadores de madeira, com o balcão da recepção ao fundo" },
  { nome: "aula-cadillac", w: 908, h: 1712, leg: "Aula em andamento", cls: "col-span-1 lg:col-span-4 aspect-[3/5]", pessoas: true,
    alt: "Três pessoas em prancha lateral, com um braço estendido para cima, apoiadas em caixas sobre os aparelhos" },
  { nome: "fachada", w: 1013, h: 1729, leg: "A fachada", cls: "col-span-1 lg:col-span-4 aspect-[3/5]",
    alt: "Fachada bege com a assinatura Harmônica Pilates em letras marrons, spots de luz, porta de madeira ripada e folhagens vermelhas" },
  { nome: "aula-trapezio", w: 967, h: 1719, leg: "Exercício na barra", cls: "col-span-2 lg:col-span-4 aspect-[4/5] lg:aspect-[3/5]", pessoas: true,
    alt: "Homem suspenso de cabeça para baixo, segurando a barra superior do cadillac com as mãos e apoiando um pé" },
];

export function Galeria() {
  const lista = fotos.filter((f) => CONFIG.mostrarFotosComPessoas || !f.pessoas);
  if (!lista.length) return null;
  return (
    <section aria-labelledby="galeria-titulo" className="py-24 sm:py-32">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Titulo id="galeria-titulo" className="lg:col-span-7" rotulo="Por dentro" linhas={["Madeira, luz natural", "e espaço para se mover."]} />
          <p className="max-w-[40ch] text-cafe/80 lg:col-span-4 lg:col-start-9 lg:pb-8">
            Salas com espelhos, piso de taco e janelas amplas, no Centro de {CONFIG.endereco.cidade}.
          </p>
        </div>
        <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-12 lg:grid-rows-[repeat(2,minmax(0,19rem))]">
          {lista.map((f) => (
            <figure key={f.nome} className={`group relative overflow-hidden rounded-2xl bg-linho ${f.cls}`}>
              <Foto nome={f.nome} alt={f.alt} largura={f.w} altura={f.h} sizes="(min-width: 1024px) 40vw, 50vw" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-cafe-escuro/80 to-transparent px-4 pt-10 pb-3 text-sm text-areia">
                {f.leg}
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ---------- Como funciona ---------- */
const etapas = [
  { t: "Contato", d: temWhatsapp ? "Você chama o estúdio pelo WhatsApp ou liga." : `Você liga para o estúdio no ${CONFIG.telefoneExibicao.replace("-", "\u2011")} ou chama no Instagram.` },
  { t: "Conversa e orientação", d: "Uma conversa sobre sua rotina, sua experiência com exercícios e o que você procura." },
  { t: "Primeira aula", d: "A aula é conduzida com orientação, no seu ritmo, para você conhecer o método e o espaço." },
  { t: "Acompanhamento", d: "Nas aulas seguintes, a orientação continua a cada encontro." },
];

export function ComoFunciona() {
  const alvo = useRef<HTMLOListElement>(null);
  const reduzir = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: alvo, offset: ["start 75%", "end 55%"] });
  const escala = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <section id="como-funciona" aria-labelledby="como-titulo" className="bg-[#ede6db] py-24 sm:py-32">
      <Container className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Titulo id="como-titulo" rotulo="Como funciona" linhas={["Do primeiro", "contato à", "rotina de aulas."]} />
          <p className="mt-8 max-w-[32ch] text-cafe/80">As etapas variam conforme cada pessoa.</p>
        </div>
        <ol ref={alvo} className="relative lg:col-span-7 lg:col-start-6">
          <span aria-hidden="true" className="absolute top-3 bottom-3 left-[1.6rem] w-px bg-cafe/15 sm:left-[2.4rem]" />
          <LazyMotion features={domAnimation} strict>
            <motion.span
              aria-hidden="true"
              style={{ scaleY: reduzir ? 1 : escala }}
              className="absolute top-3 bottom-3 left-[1.6rem] w-px origin-top bg-terracota sm:left-[2.4rem]"
            />
          </LazyMotion>
          {etapas.map((e, i) => (
            <li key={e.t} className="relative grid grid-cols-[3.2rem_1fr] gap-5 pb-14 last:pb-0 sm:grid-cols-[4.8rem_1fr] sm:gap-8">
              <span className="display relative z-10 bg-[#ede6db] text-center text-[3.2rem] leading-none text-terracota sm:text-[4.6rem]" aria-hidden="true">
                {i + 1}
              </span>
              <div className="pt-2 sm:pt-4">
                <h3 className="display text-[2rem] leading-tight sm:text-[2.4rem]">
                  <span className="sr-only">Etapa {i + 1}: </span>{e.t}
                </h3>
                <p className="mt-3 max-w-[42ch] text-cafe/80">{e.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

/* ---------- O espaço (escura) ---------- */
export function Espaco() {
  const grupos = horariosAgrupados();
  return (
    <section id="espaco" aria-labelledby="espaco-titulo" className="no-escuro grao relative overflow-hidden bg-cafe py-24 text-areia sm:py-32">
      <TracoFundo className="-right-24 -bottom-20 h-[44rem] text-areia/[0.05] sm:right-0" />
      <Container className="relative grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Titulo id="espaco-titulo" claro rotulo="O espaço" linhas={["Rua São João, 281.", "No Centro."]} />
          <address className="mt-10 max-w-[34ch] text-[1.15rem] not-italic text-areia/90">
            {CONFIG.endereco.rua}, {CONFIG.endereco.bairro}
            <br />
            {CONFIG.endereco.cidade} - {CONFIG.endereco.uf}, {CONFIG.endereco.cep}
          </address>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={CONFIG.endereco.maps} target="_blank" rel="noopener" className="btn btn-claro">
              <Icone.mapa className="size-5" />
              Como chegar
            </a>
            <BotaoAgendarEscuro />
          </div>

          <div className="mt-16">
            <h3 className="rotulo text-terracota-clara">Horários</h3>
            <dl className="mt-5 border-t border-areia/20">
              {grupos.map((g) => (
                <div key={g.rotulo} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-areia/20 py-4">
                  <dt className="font-medium">{g.rotulo}</dt>
                  <dd className={g.fechado ? "text-areia/70" : "tabular-nums"}>{g.texto}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-sm text-areia/75">Horários podem variar em feriados.</p>
          </div>
        </div>
        <figure className="lg:col-span-5 lg:col-start-8">
          <div className="aspect-[3/4] overflow-hidden rounded-2xl">
            <Foto
              nome="fachada"
              largura={1013}
              altura={1729}
              sizes="(min-width: 1024px) 38vw, 92vw"
              alt="Fachada do estúdio: parede bege com a assinatura Harmônica Pilates em letras marrons iluminadas por spots, porta de madeira ripada e folhagens"
            />
          </div>
          <figcaption className="mt-3 text-sm text-areia/75">A fachada, na {CONFIG.endereco.rua}.</figcaption>
        </figure>
      </Container>
    </section>
  );
}
function BotaoAgendarEscuro() {
  return (
    <a href={linkAgendar} className="btn btn-linha text-areia" {...attrsAgendar}>
      {temWhatsapp ? <Icone.whatsapp className="size-5" /> : <Icone.telefone className="size-5" />}
      {rotuloAgendar}
    </a>
  );
}

/* ---------- Equipe (só com dados) ---------- */
export function Equipe() {
  if (!CONFIG.equipe.length) return null;
  return (
    <section aria-labelledby="equipe-titulo" className="py-24 sm:py-32">
      <Container>
        <Titulo id="equipe-titulo" rotulo="Equipe" linhas={["Quem conduz", "as aulas."]} />
        <ul className="mt-12 border-t border-cafe/15">
          {CONFIG.equipe.map((p) => (
            <li key={p.nome} className="flex flex-wrap justify-between gap-4 border-b border-cafe/15 py-6">
              <span className="display text-3xl">{p.nome}</span>
              <span className="text-cafe/80">{p.formacao}{p.registro ? ` · ${p.registro}` : ""}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/* ---------- Dúvidas ---------- */
function perguntas() {
  const h = horariosAgrupados().map((g) => `${g.rotulo}: ${g.texto.toLowerCase()}`).join("; ");
  return [
    { p: "O que é Pilates?", r: "É um método de exercícios que trabalha força, mobilidade, postura e respiração, com movimentos feitos com atenção e controle." },
    { p: "Preciso ter experiência?", r: "Não. Quem nunca praticou pode começar. A conversa inicial serve para entender de onde você parte." },
    { p: "Posso começar em qualquer idade?", r: "Pessoas de diferentes idades praticam Pilates. Se faz sentido para você, isso é conversado com o estúdio antes de começar." },
    { p: "Preciso de liberação médica?", r: "Depende de cada pessoa. Se você tem alguma condição de saúde ou está em acompanhamento médico, converse com seu médico e conte ao estúdio. Isso é combinado antes da primeira aula." },
    { p: "Como é a primeira aula?", r: "Começa com uma conversa sobre sua rotina e o que você procura. Depois, a aula é conduzida com orientação, no seu ritmo. Os detalhes são combinados com o estúdio." },
    { p: "Quais são os horários?", r: `${h}. Horários podem variar em feriados.` },
    { p: "Onde fica o estúdio?", r: `${enderecoLinha}. O botão “Como chegar” abre o endereço no Google Maps.` },
    { p: "Valores e formatos de aula", r: "Valores, planos e formatos são informados diretamente pelo estúdio, no contato." },
    {
      p: "Como agendar?",
      r: temWhatsapp
        ? "Pelo WhatsApp, pelo formulário desta página ou pelo telefone. O estúdio confirma a disponibilidade."
        : `Ligue para ${CONFIG.telefoneExibicao} ou mande uma mensagem no Instagram ${CONFIG.instagram.usuario}. O estúdio confirma a disponibilidade.`,
    },
  ];
}

export function Duvidas() {
  const lista = perguntas();
  return (
    <section id="duvidas" aria-labelledby="duvidas-titulo" className="py-24 sm:py-32">
      <Container className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Titulo id="duvidas-titulo" rotulo="Dúvidas" linhas={["Antes da", "primeira aula."]} />
          <p className="mt-8 max-w-[30ch] text-cafe/80">
            Outra pergunta? <a className="underline decoration-terracota underline-offset-4" href={linkAgendar} {...attrsAgendar}>{temWhatsapp ? "Chame no WhatsApp" : `Ligue: ${CONFIG.telefoneExibicao}`}</a>.
          </p>
        </div>
        <div className="border-t border-cafe/20 lg:col-span-7 lg:col-start-6">
          {lista.map((q, i) => (
            <details key={q.p} className="group border-b border-cafe/20" name="duvidas">
              <summary className="flex min-h-16 cursor-pointer items-center justify-between gap-6 py-5 text-left">
                <span className="text-[1.15rem] font-medium leading-snug">{q.p}</span>
                <span aria-hidden="true" className="relative size-5 shrink-0">
                  <span className="absolute top-1/2 left-0 h-px w-5 bg-terracota" />
                  <span className="absolute top-0 left-1/2 h-5 w-px bg-terracota transition-transform duration-300 group-open:scale-y-0" />
                </span>
              </summary>
              <p className="max-w-[58ch] pb-6 text-cafe/85" id={`resp-${i}`}>{q.r}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ---------- Contato ---------- */
export function Contato() {
  const grupos = horariosAgrupados();
  const itens = [
    { t: "Telefone", v: CONFIG.telefoneExibicao, href: linkTelefone, ico: Icone.telefone },
    temWhatsapp && { t: "WhatsApp", v: "Enviar mensagem", href: linkWhatsapp(), ico: Icone.whatsapp, ext: true },
    { t: "Instagram", v: CONFIG.instagram.usuario, href: CONFIG.instagram.url, ico: Icone.instagram, ext: true },
    { t: "Endereço", v: `${CONFIG.endereco.rua}, ${CONFIG.endereco.bairro}`, href: CONFIG.endereco.maps, ico: Icone.mapa, ext: true },
    CONFIG.email && { t: "E-mail", v: CONFIG.email, href: `mailto:${CONFIG.email}`, ico: Icone.mapa },
  ].filter(Boolean) as { t: string; v: string; href: string; ico: (p: { className?: string }) => JSX.Element; ext?: boolean }[];
  return (
    <section id="contato" aria-labelledby="contato-titulo" className="bg-papel py-24 sm:py-32">
      <Container className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Titulo id="contato-titulo" rotulo="Contato" linhas={["Fale com", "o estúdio."]} />
          <dl className="mt-10 max-w-sm text-[0.95rem]">
            {grupos.map((g) => (
              <div key={g.rotulo} className="flex flex-col border-b border-cafe/15 py-2.5 sm:flex-row sm:justify-between sm:gap-4">
                <dt>{g.rotulo}</dt>
                <dd className="text-cafe/80 tabular-nums sm:text-right">{g.texto}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-sm text-cinza">Horários podem variar em feriados.</p>
        </div>
        <ul className="lg:col-span-6 lg:col-start-7">
          {itens.map((c) => (
            <li key={c.t} className="border-b border-cafe/15 first:border-t">
              <a
                href={c.href}
                {...(c.ext ? { target: "_blank", rel: "noopener" } : {})}
                className="group grid min-h-20 grid-cols-[2.5rem_1fr] items-center gap-3 py-5 sm:grid-cols-[2.5rem_8rem_1fr]"
              >
                <c.ico className="size-6 text-terracota" />
                <span className="rotulo text-cinza max-sm:hidden">{c.t}</span>
                <span className="display text-[clamp(1.6rem,4.5vw,2.4rem)] leading-tight break-words group-hover:underline group-hover:decoration-terracota group-hover:decoration-1 group-hover:underline-offset-[6px]">
                  <span className="sr-only sm:hidden">{c.t}: </span>{c.v}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/* ---------- CTA final ---------- */
export function CtaFinal() {
  const ref = useRevelar<HTMLDivElement>();
  return (
    <section aria-labelledby="cta-titulo" className="no-escuro grao relative overflow-hidden bg-cafe-escuro py-28 text-areia sm:py-36">
      <TracoFundo className="top-1/2 left-1/2 h-[46rem] -translate-x-1/2 -translate-y-1/2 text-areia/[0.05]" />
      <Container className="relative text-center">
        <div ref={ref}>
          <h2 id="cta-titulo" className="display mx-auto text-[clamp(2.5rem,7vw,5.4rem)]">
            <span className="linha"><span>O seu cuidado começa</span></span>
            <span className="linha"><span>na primeira conversa.</span></span>
          </h2>
        </div>
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          <a href={linkAgendar} className="btn btn-claro" {...attrsAgendar}>
            {temWhatsapp ? <Icone.whatsapp className="size-5" /> : <Icone.telefone className="size-5" />}
            {rotuloAgendar}
          </a>
          {temWhatsapp && CONFIG.secoes.agendar && <a href="#agendar" className="btn btn-linha text-areia">Pedir horário</a>}
          <a href={CONFIG.instagram.url} target="_blank" rel="noopener" className="btn btn-linha text-areia">
            <Icone.instagram className="size-5" />
            Ver no Instagram
          </a>
        </div>
      </Container>
    </section>
  );
}

/* ---------- Rodapé ---------- */
export function Rodape() {
  return (
    <footer className="bg-areia pt-20 pb-28 lg:pb-12">
      <Container>
        <div className="grid gap-12 border-b border-cafe/15 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo className="h-16 w-auto text-cafe" />
            {CONFIG.desde && <p className="mt-5 text-sm text-cinza">Desde {CONFIG.desde}</p>}
          </div>
          <div className="text-[0.95rem] lg:col-span-3">
            <p>{CONFIG.endereco.rua}, {CONFIG.endereco.bairro}<br />{CONFIG.endereco.cidade} - {CONFIG.endereco.uf}<br />{CONFIG.endereco.cep}</p>
          </div>
          <ul className="space-y-1 text-[0.95rem] lg:col-span-3 lg:col-start-10">
            <li><a className="inline-block py-1.5 hover:underline" href={linkTelefone}>{CONFIG.telefoneExibicao}</a></li>
            {temWhatsapp && <li><a className="inline-block py-1.5 hover:underline" href={linkWhatsapp()} target="_blank" rel="noopener">WhatsApp</a></li>}
            <li><a className="inline-block py-1.5 hover:underline" href={CONFIG.instagram.url} target="_blank" rel="noopener">{CONFIG.instagram.usuario}</a></li>
            <li><a className="inline-block py-1.5 hover:underline" href="/privacidade.html">Privacidade</a></li>
          </ul>
        </div>
        <p className="mt-8 max-w-[70ch] text-sm text-cinza">
          Conteúdo informativo. A prática de Pilates deve ser orientada por profissional habilitado, e o início de qualquer atividade depende de avaliação individual.
        </p>
      </Container>
    </footer>
  );
}
