import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { useId, useRef, useState } from 'react';
import { CONFIG, enderecoLinha, mapsUrl, profissionalLinha, waUrl } from '../config';
import { BotaoWhatsApp, EixoTextura, IconeWhatsApp, TituloSecao } from './ui';

const Pagina = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <div className={`mx-auto max-w-pagina px-4 sm:px-8 ${className}`}>{children}</div>
);

/* ---------------- Atendimento: título fixo lateral + lista editorial ---------------- */
export function Atendimento() {
  const itens = CONFIG.atendimentos.filter((a) => a.nome);
  const av = CONFIG.avaliacao;
  if (!itens.length && !av.nome) return null;
  return (
    <section id="atendimento" aria-labelledby="titulo-atendimento" className="py-20 sm:py-28">
      <Pagina className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-40">
            <TituloSecao id="titulo-atendimento" linhas={['Atendimento']} />
            <p className="mt-6 max-w-[22rem] text-cinza">
              Fisioterapia e Pilates terapêutico, sempre individuais e com foco em coluna.
            </p>
          </div>
        </div>

        <div className="lg:col-span-8">
          <ul className="border-t border-bordo/20">
            {itens.map((a) => (
              <li key={a.nome} className="grid gap-3 border-b border-bordo/20 py-9 sm:grid-cols-[1fr_1.1fr] sm:gap-10 sm:py-12">
                <h3 className="serif text-[2.2rem] italic leading-none tracking-[-0.02em] text-bordo sm:text-[2.9rem]">
                  {a.nome}
                </h3>
                <p className="max-w-[34ch] text-[1.05rem] text-tinta sm:pt-2">{a.texto}</p>
              </li>
            ))}
          </ul>

          {av.nome && (
            <div className="mt-12 rounded-card bg-nude/45 p-7 sm:p-10">
              <p className="rotulo text-cinza">O primeiro passo</p>
              <h3 className="serif mt-4 text-[2rem] leading-[1.05] tracking-[-0.02em] text-bordo sm:text-[2.6rem]">
                {av.nome}
                {av.apelido && <span className="block italic text-bordo/80">({av.apelido})</span>}
              </h3>
              <p className="mt-5 max-w-[46ch] text-[1.05rem] text-tinta">{av.texto}</p>
            </div>
          )}

          <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-cinza">A indicação depende de avaliação individual.</p>
            <BotaoWhatsApp />
          </div>
        </div>
      </Pagina>
    </section>
  );
}

/* ---------------- A clínica: seção bordô com o eixo tom sobre tom ---------------- */
export function Clinica() {
  const foto = CONFIG.fotoProfissional;
  return (
    <section
      id="clinica"
      aria-labelledby="titulo-clinica"
      className="no-escuro relative overflow-hidden bg-bordo py-20 text-marfim sm:py-28"
    >
      <EixoTextura className="pointer-events-none absolute -right-2 top-0 h-full w-[60px] sm:right-10" />
      <Pagina className={`relative grid gap-14 ${foto ? 'lg:grid-cols-12 lg:items-end' : ''}`}>
        {foto && (
          <figure className="lg:col-span-5">
            <picture>
              <source type="image/avif" srcSet={`${foto}-480.avif 480w, ${foto}-760.avif 760w`} sizes="(min-width: 1024px) 420px, 90vw" />
              <img
                src={`${foto}-760.webp`}
                srcSet={`${foto}-480.webp 480w, ${foto}-760.webp 760w`}
                sizes="(min-width: 1024px) 420px, 90vw"
                width="760"
                height="1013"
                loading="lazy"
                decoding="async"
                alt={`${CONFIG.profissional.nome}, sorrindo, com os braços apoiados numa bola de Pilates, no espaço de atendimento.`}
                className="aspect-[3/4] w-full max-w-[420px] rounded-card object-cover"
              />
            </picture>
            <figcaption className="mt-4 flex items-baseline gap-3 text-nude">
              <span className="serif text-[1.35rem] italic text-marfim">{profissionalLinha()}</span>
            </figcaption>
          </figure>
        )}

        <div className={foto ? 'lg:col-span-7 lg:pl-6' : 'max-w-3xl'}>
          <TituloSecao id="titulo-clinica" linhas={['A clínica']} escuro />
          <p className="mt-8 max-w-[38ch] text-[1.15rem] leading-relaxed text-marfim/90">
            A {CONFIG.marca.nome} fica no {CONFIG.endereco.bairro} de {CONFIG.cidade}. Cada atendimento é individual e
            conduzido pela própria {CONFIG.profissional.nome}.
          </p>

          <address className="mt-12 not-italic">
            <p className="serif text-[1.9rem] leading-[1.15] tracking-[-0.01em] text-marfim sm:text-[2.4rem]">
              {CONFIG.endereco.rua}
              <span className="block italic text-nude">
                {CONFIG.endereco.bairro}, {CONFIG.endereco.cidade}&nbsp;-&nbsp;{CONFIG.endereco.uf}
              </span>
            </p>
            <p className="mt-3 text-nude">CEP {CONFIG.endereco.cep}</p>
          </address>

          <p className="mt-8 inline-flex items-center gap-3 border-y border-marfim/20 py-3 text-marfim">
            <span className="h-1.5 w-1.5 rounded-full bg-nude" aria-hidden="true" />
            {CONFIG.avisoHorario}
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <BotaoWhatsApp variante="claro" />
            <a href={mapsUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-linha-claro">
              Como chegar
              <span className="sr-only"> (abre o Google Maps em nova aba)</span>
            </a>
          </div>
        </div>
      </Pagina>
    </section>
  );
}

/* ---------------- Como funciona: linha do tempo sobre o eixo ---------------- */
// Adaptado do "Scroll animated timeline" (21st.dev): a linha cresce com a rolagem,
// mas via transform (scaleY) e com mola, em vez de altura.
export function ComoFunciona() {
  const etapas = CONFIG.etapas;
  const ref = useRef<HTMLOListElement>(null);
  const reduzir = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] });
  const escala = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  if (!etapas.length) return null;

  return (
    <section id="como-funciona" aria-labelledby="titulo-como" className="py-20 sm:py-28">
      <Pagina className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <TituloSecao id="titulo-como" linhas={['Como', 'funciona']} />
        </div>

        <div className="lg:col-span-8">
          <ol ref={ref} className="relative">
            <span className="absolute left-[27px] top-2 h-[calc(100%-1rem)] w-px bg-bordo/15 sm:left-[39px]" aria-hidden="true" />
            <motion.span
              className="absolute left-[27px] top-2 h-[calc(100%-1rem)] w-px origin-top bg-bordo sm:left-[39px]"
              style={{ scaleY: reduzir ? 1 : escala }}
              aria-hidden="true"
            />
            {etapas.map((e, i) => (
              <li key={e.titulo} className="relative grid grid-cols-[56px_1fr] gap-5 pb-12 last:pb-0 sm:grid-cols-[80px_1fr] sm:gap-8 sm:pb-16">
                <div className="relative flex justify-center bg-marfim py-1">
                  <span className="serif text-[2.6rem] italic leading-none text-bordo sm:text-[3.6rem]" aria-hidden="true">
                    {i + 1}
                  </span>
                </div>
                <div className="pt-1 sm:pt-3">
                  <h3 className="text-[1.25rem] font-medium leading-snug text-tinta sm:text-[1.4rem]">
                    <span className="sr-only">Etapa {i + 1}: </span>
                    {e.titulo}
                  </h3>
                  <p className="mt-2 max-w-[44ch] text-cinza">{e.texto}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-12 border-t border-bordo/20 pt-6 text-cinza sm:ml-[112px]">As etapas variam conforme cada caso.</p>
        </div>
      </Pagina>
    </section>
  );
}

/* ---------------- Dúvidas: acordeão acessível ---------------- */
function Pergunta({ p, r }: { p: string; r: string }) {
  const [aberto, setAberto] = useState(false);
  const id = useId();
  return (
    <li className="border-b border-bordo/20">
      <h3>
        <button
          type="button"
          aria-expanded={aberto}
          aria-controls={`${id}-r`}
          id={`${id}-p`}
          onClick={() => setAberto((v) => !v)}
          className="flex w-full items-start justify-between gap-6 py-6 text-left"
        >
          <span className="serif text-[1.35rem] leading-snug text-bordo sm:text-[1.6rem]">{p}</span>
          <svg className="cruz mt-2 h-5 w-5 flex-none" viewBox="0 0 20 20" aria-hidden="true" stroke="#4A1128" strokeWidth="1.2">
            <path d="M10 2v16M2 10h16" />
          </svg>
        </button>
      </h3>
      <div id={`${id}-r`} role="region" aria-labelledby={`${id}-p`} className="acordeao-painel" data-aberto={aberto}>
        <div>
          <p className="max-w-[60ch] pb-7 pr-10 text-tinta">
            {r}
          </p>
        </div>
      </div>
    </li>
  );
}

export function Duvidas() {
  const lista = CONFIG.duvidas.filter((d) => d.p && d.r);
  if (!lista.length) return null;
  return (
    <section id="duvidas" aria-labelledby="titulo-duvidas" className="border-t border-bordo/10 bg-nude/25 py-20 sm:py-28">
      <Pagina className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-40">
            <TituloSecao id="titulo-duvidas" linhas={['Dúvidas', 'frequentes']} />
            <p className="mt-6 max-w-[22rem] text-cinza">
              Não encontrou o que queria saber?{' '}
              <a href={waUrl()} target="_blank" rel="noopener noreferrer" className="link-fio text-bordo">
                Pergunte pelo WhatsApp
              </a>
              .
            </p>
          </div>
        </div>
        <ul className="border-t border-bordo/20 lg:col-span-8">
          {lista.map((d) => (
            <Pergunta key={d.p} {...d} />
          ))}
        </ul>
      </Pagina>
    </section>
  );
}

/* ---------------- Contato ---------------- */
export function Contato() {
  return (
    <section id="contato" aria-labelledby="titulo-contato" className="py-20 sm:py-28">
      <Pagina>
        <TituloSecao id="titulo-contato" linhas={['Contato']} />
        <div className="mt-12 grid gap-px overflow-hidden rounded-card border border-bordo/15 bg-bordo/15 md:grid-cols-[1.35fr_1fr_1fr]">
          <div className="bg-marfim p-7 sm:p-9">
            <h3 className="rotulo text-cinza">Endereço</h3>
            <address className="serif mt-4 text-[1.45rem] not-italic leading-snug text-bordo">
              {CONFIG.endereco.rua}
              <br />
              {CONFIG.endereco.bairro}, {CONFIG.endereco.cidade}&nbsp;-&nbsp;{CONFIG.endereco.uf}
              <br />
              <span className="text-[1.1rem] text-cinza">CEP {CONFIG.endereco.cep}</span>
            </address>
            <a href={mapsUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-linha mt-6 !min-h-[48px]">
              Como chegar
              <span className="sr-only"> (abre o Google Maps em nova aba)</span>
            </a>
          </div>
          <div className="bg-marfim p-7 sm:p-9">
            <h3 className="rotulo text-cinza">WhatsApp</h3>
            <a
              href={waUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="serif mt-4 inline-flex min-h-[48px] items-center gap-3 text-[1.6rem] text-bordo"
            >
              <IconeWhatsApp className="h-6 w-6" />
              <span className="link-fio">{CONFIG.whatsappExibicao}</span>
            </a>
            <p className="mt-4 text-cinza">{CONFIG.avisoHorario}.</p>
          </div>
          <div className="bg-marfim p-7 sm:p-9">
            <h3 className="rotulo text-cinza">Instagram</h3>
            <a
              href={CONFIG.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-[48px] items-center break-all text-[1.05rem] text-bordo"
            >
              <span className="link-fio">{CONFIG.instagram.usuario}</span>
            </a>
            {CONFIG.email && (
              <p className="mt-4">
                <a href={`mailto:${CONFIG.email}`} className="link-fio text-bordo">
                  {CONFIG.email}
                </a>
              </p>
            )}
          </div>
        </div>
      </Pagina>
    </section>
  );
}

/* ---------------- CTA final ---------------- */
export function CtaFinal() {
  return (
    <section aria-labelledby="titulo-cta" className="no-escuro relative overflow-hidden bg-bordo py-24 text-marfim sm:py-32">
      <EixoTextura className="pointer-events-none absolute left-2 top-0 h-full w-[60px] sm:left-10" />
      <Pagina className="relative pl-14 sm:pl-28">
        <TituloSecao id="titulo-cta" linhas={['O primeiro passo', 'é uma conversa.']} escuro />
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <BotaoWhatsApp variante="claro" />
          <a href={CONFIG.instagram.url} target="_blank" rel="noopener noreferrer" className="btn btn-linha-claro">
            Ver no Instagram
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
        </div>
        {CONFIG.secoes.agendar && (
          <p className="mt-8 text-nude">
            Prefere escolher o atendimento e o período antes?{' '}
            <a href="#agendar" className="link-fio text-marfim">
              Solicitar agendamento
            </a>
          </p>
        )}
      </Pagina>
    </section>
  );
}

/* ---------------- Rodapé ---------------- */
export function Rodape() {
  return (
    <footer className="border-t border-bordo/10 bg-marfim pb-10 pt-16">
      <Pagina>
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <img src="/marca/logo-fisioclinica.svg" alt={CONFIG.marca.nome} width="300" height="80" className="h-auto w-[260px]" loading="lazy" />
          </div>
          <div className="text-cinza md:col-span-4">
            <p>{enderecoLinha()}</p>
            <p className="mt-2">{CONFIG.avisoHorario}</p>
          </div>
          <ul className="space-y-1 md:col-span-3">
            <li>
              <a href={waUrl()} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center text-bordo">
                WhatsApp {CONFIG.whatsappExibicao}
              </a>
            </li>
            <li>
              <a href={CONFIG.instagram.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center text-bordo">
                Instagram
              </a>
            </li>
            <li>
              <a href="/privacidade.html" className="inline-flex min-h-[44px] items-center text-bordo">
                Privacidade
              </a>
            </li>
          </ul>
        </div>
        <p className="mt-12 max-w-[70ch] border-t border-bordo/15 pt-6 text-[0.9rem] text-cinza">
          Conteúdo informativo, sem finalidade de diagnóstico. A indicação de cada atendimento depende de avaliação
          profissional.
        </p>
        <p className="mt-2 text-[0.9rem] text-cinza">
          {CONFIG.marca.nome}
          {CONFIG.profissional.crefito ? ` · ${profissionalLinha()}` : ''}
        </p>
      </Pagina>
    </footer>
  );
}

/* ---------------- WhatsApp fixo: botão flutuante (desktop) e barra (celular) ---------------- */
export function WhatsAppFixo() {
  return (
    <>
      <a
        href={waUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-30 hidden h-14 w-14 items-center justify-center rounded-full bg-bordo text-marfim ring-1 ring-marfim/40 shadow-[0_6px_20px_rgba(74,17,40,0.25)] transition-transform hover:-translate-y-0.5 md:flex"
      >
        <IconeWhatsApp className="h-6 w-6" />
        <span className="sr-only">Agendar pelo WhatsApp (abre em nova aba)</span>
      </a>
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-bordo/10 bg-marfim/95 px-4 pb-[calc(12px+env(safe-area-inset-bottom))] pt-3 backdrop-blur-sm md:hidden">
        <a href={waUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-cheio w-full">
          <IconeWhatsApp />
          Agendar pelo WhatsApp
          <span className="sr-only"> (abre em nova aba)</span>
        </a>
      </div>
    </>
  );
}
