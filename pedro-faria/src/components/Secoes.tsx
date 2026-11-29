import { m as motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useId, useRef, useState } from 'react'
import { CONFIG, linkWhatsApp, linkWhatsAppArea, local, registroCompleto, temTexto } from '../config'
import { Articulacao, IconeInstagram, IconeWhatsApp, LinkExterno, TituloSecao } from './ui'

/* ---------- Atuação: título fixo lateral + índice editorial numerado ---------- */
export function Atuacao() {
  if (!CONFIG.secoes.atuacao || CONFIG.areas.length === 0) return null
  return (
    <section id="atuacao" aria-labelledby="titulo-atuacao" className="relative bg-slate-2 py-24 md:py-36">
      <div className="wrap grid gap-14 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
        <div className="lg:sticky lg:top-36 lg:self-start">
          <TituloSecao
            id="titulo-atuacao"
            rotulo="Áreas de atuação"
            linhas={['Ortopedia,', 'esporte e', 'traumatologia.']}
            className="text-[clamp(2.5rem,4.4vw,4.2rem)] text-bone"
          />
          <p className="mt-8 max-w-sm text-silver">
            Fisioterapia ortopédica, desportiva e traumato-ortopédica em {CONFIG.cidade}.
          </p>
        </div>

        <div>
          <ol className="border-t border-silver/15">
            {CONFIG.areas.map((a, i) => (
              <li key={a.id} className="group grid grid-cols-[3.2rem_minmax(0,1fr)] gap-x-4 border-b border-silver/15 py-9 sm:grid-cols-[6rem_minmax(0,1fr)] md:py-12">
                <span aria-hidden className="num font-serif text-[2.4rem] leading-none font-[300] text-mist sm:text-[4.2rem]">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="text-[clamp(1.9rem,4vw,2.9rem)] text-bone">{a.titulo}</h3>
                  <p className="mt-4 max-w-lg text-silver">{a.descricao}</p>
                  <LinkExterno
                    href={linkWhatsAppArea(a)}
                    className="mt-5 inline-flex min-h-12 items-center gap-2 text-[0.95rem] font-medium text-pine-light underline decoration-pine-light/40 underline-offset-[6px] transition-colors hover:decoration-pine-light"
                  >
                    Perguntar sobre {a.mensagem}
                  </LinkExterno>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-12 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-serif text-[1.35rem] leading-snug text-bone italic">A indicação depende de avaliação individual.</p>
            <LinkExterno href={linkWhatsApp()} className="btn btn-primario shrink-0">
              <IconeWhatsApp className="h-5 w-5" />
              Agendar pelo WhatsApp
            </LinkExterno>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- Sobre: seção clara e silenciosa ---------- */
export function Sobre() {
  if (!CONFIG.secoes.sobre || !temTexto(CONFIG.sobre.frase)) return null
  const p = CONFIG.profissional
  const temFoto = temTexto(p.fotoSobre)
  return (
    <section id="sobre" aria-labelledby="titulo-sobre" className="on-light relative isolate overflow-clip bg-bone py-24 text-slate md:py-36">
      <Articulacao traco={1} className="pointer-events-none absolute -left-24 top-1/2 -z-10 h-[130%] -translate-y-1/2 text-slate/[0.06] md:left-[4%]" />
      <div className={`wrap grid items-end gap-14 ${temFoto ? 'md:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-24' : ''}`}>
        <div className="max-w-3xl">
          <p className="rotulo mb-6 text-steel">Sobre o Dr. Pedro</p>
          <h2 id="titulo-sobre" className="text-[clamp(2.5rem,6.4vw,5.2rem)] leading-[1] text-slate">
            {CONFIG.sobre.frase}
          </h2>
          <div aria-hidden className="fio mt-10 w-48" />
          {temTexto(CONFIG.sobre.complemento) && <p className="mt-8 max-w-md text-[#3d435a]">{CONFIG.sobre.complemento}</p>}
          <p className="mt-8 text-[0.8rem] font-medium tracking-[0.14em] text-steel uppercase">
            {p.nome} <span aria-hidden>·</span> {p.registro}
          </p>
        </div>
        {temFoto && (
          <figure className="relative mx-auto w-full max-w-[19rem] md:mx-0 md:justify-self-end">
            <div aria-hidden className="absolute -right-3 -top-3 h-full w-full border border-slate/20" />
            <img
              src={p.fotoSobre}
              alt={p.fotoSobreAlt}
              width={292}
              height={478}
              loading="lazy"
              decoding="async"
              className="relative aspect-[292/478] w-full object-cover [filter:grayscale(1)_contrast(1.05)]"
            />
            <figcaption className="mt-4 text-[0.82rem] text-steel">{p.nome}, {p.titulo.toLowerCase()}</figcaption>
          </figure>
        )}
      </div>
    </section>
  )
}

/* ---------- O atendimento: texto enorme cortado pela borda, fio no ritmo da rolagem ---------- */
export function Atendimento() {
  const ref = useRef<HTMLElement>(null)
  const reduzir = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const escala = useTransform(scrollYProgress, [0.15, 0.6], [0, 1])
  const deslize = useTransform(scrollYProgress, [0, 1], ['4%', '-10%'])
  if (!CONFIG.secoes.atendimento) return null
  const linhas = ['A avaliação vem primeiro.', 'O plano é explicado com clareza.', 'Os horários são combinados pelo WhatsApp.']
  return (
    <section ref={ref} aria-labelledby="titulo-atendimento" className="relative overflow-x-clip bg-slate py-24 md:py-36">
      <div className="wrap">
        <p className="rotulo text-pine-light">O atendimento, em poucas palavras</p>
      </div>
      <motion.h2
        id="titulo-atendimento"
        style={reduzir ? undefined : { x: deslize }}
        className="mt-8 -mr-[30vw] whitespace-nowrap pl-5 text-[clamp(4.4rem,15vw,13.5rem)] leading-[0.9] font-[400] tracking-[-0.045em] text-bone md:pl-10 [font-variation-settings:'opsz'_72]"
      >
        Cada pessoa, um plano.
      </motion.h2>
      <motion.div aria-hidden style={reduzir ? undefined : { scaleX: escala }} className="fio mt-10 origin-left" />
      <div className="wrap mt-14 grid gap-10 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <p className="max-w-sm text-silver">Sem fórmula pronta: o que acontece em cada encontro parte do que foi visto na avaliação.</p>
        <ul className="border-t border-silver/15">
          {linhas.map((l) => (
            <li key={l} className="border-b border-silver/15 py-5 font-serif text-[clamp(1.3rem,2.4vw,1.7rem)] leading-snug text-bone">
              {l}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ---------- Como funciona: linha do tempo vertical com progresso (adaptada do 21st.dev) ---------- */
const ETAPAS = [
  { t: 'Contato pelo WhatsApp', d: 'Você manda uma mensagem e combina o melhor dia e horário.' },
  { t: 'Avaliação individual', d: 'Conversa sobre a sua rotina e o seu histórico, seguida da avaliação física.' },
  { t: 'Plano explicado com clareza', d: 'Você entende o que será feito, com que frequência e por quê.' },
  { t: 'Acompanhamento', d: 'O plano é revisto ao longo dos encontros, conforme a evolução de cada caso.' },
]

export function ComoFunciona() {
  const ref = useRef<HTMLOListElement>(null)
  const reduzir = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 55%'] })
  if (!CONFIG.secoes.comoFunciona) return null
  return (
    <section id="como-funciona" aria-labelledby="titulo-como" className="on-light bg-bone-2 py-24 text-slate md:py-36">
      <div className="wrap grid gap-16 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <div>
          <TituloSecao id="titulo-como" claro rotulo="Como funciona" linhas={['Do primeiro', 'contato ao', 'acompanhamento.']} className="text-[clamp(2.6rem,6vw,4.6rem)] text-slate" />
          <p className="mt-8 max-w-sm text-[#3d435a]">As etapas variam conforme cada caso.</p>
        </div>
        <ol ref={ref} className="relative">
          <span aria-hidden className="absolute left-[1.45rem] top-2 bottom-2 w-px bg-slate/15 sm:left-[2.2rem]" />
          <motion.span
            aria-hidden
            style={reduzir ? { scaleY: 1 } : { scaleY: scrollYProgress }}
            className="absolute left-[1.45rem] top-2 bottom-2 w-px origin-top bg-pine sm:left-[2.2rem]"
          />
          {ETAPAS.map((e, i) => (
            <li key={e.t} className="relative grid grid-cols-[3rem_minmax(0,1fr)] gap-x-6 pb-14 last:pb-0 sm:grid-cols-[4.5rem_minmax(0,1fr)] sm:gap-x-8">
              <span className="num relative z-10 bg-bone-2 py-1 text-center font-serif text-[2.6rem] leading-none font-[300] text-slate sm:text-[4rem]">
                {i + 1}
              </span>
              <div className="pt-1 sm:pt-3">
                <h3 className="text-[clamp(1.5rem,3vw,2rem)] leading-tight text-slate">{e.t}</h3>
                <p className="mt-3 max-w-md text-[#3d435a]">{e.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------- Dúvidas: acordeão acessível (botões com aria-expanded) ---------- */
export function Duvidas() {
  const [aberta, setAberta] = useState<number | null>(0)
  const base = useId()
  if (!CONFIG.secoes.duvidas || CONFIG.faq.length === 0) return null
  return (
    <section id="duvidas" aria-labelledby="titulo-duvidas" className="on-light bg-bone py-24 text-slate md:py-36">
      <div className="wrap grid gap-14 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)]">
        <div className="lg:sticky lg:top-36 lg:self-start">
          <TituloSecao id="titulo-duvidas" claro rotulo="Dúvidas frequentes" linhas={['Perguntas', 'antes do', 'primeiro horário.']} className="text-[clamp(2.4rem,5.4vw,4rem)] text-slate" />
        </div>
        <div className="border-t border-slate/20">
          {CONFIG.faq.map((f, i) => {
            const on = aberta === i
            const idBotao = `${base}-b${i}`
            const idPainel = `${base}-p${i}`
            return (
              <div key={f.p} className="border-b border-slate/20">
                <h3 className="font-sans text-base tracking-normal">
                  <button
                    id={idBotao}
                    type="button"
                    aria-expanded={on}
                    aria-controls={idPainel}
                    onClick={() => setAberta(on ? null : i)}
                    className="flex min-h-16 w-full items-center justify-between gap-6 py-5 text-left font-serif text-[clamp(1.2rem,2.2vw,1.5rem)] leading-snug text-slate"
                  >
                    <span>{f.p}</span>
                    <span aria-hidden className="relative h-4 w-4 shrink-0">
                      <span className="absolute left-0 top-1/2 h-px w-4 bg-current" />
                      <span className={`absolute left-1/2 top-0 h-4 w-px bg-current transition-transform duration-300 ${on ? 'scale-y-0' : ''}`} />
                    </span>
                  </button>
                </h3>
                <div
                  id={idPainel}
                  role="region"
                  aria-labelledby={idBotao}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                  hidden={!on}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-2xl pb-7 text-[#3d435a]">{f.r}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ---------- Contato: sem mapa enquanto não houver endereço ---------- */
export function Contato() {
  if (!CONFIG.secoes.contato) return null
  const temEndereco = temTexto(CONFIG.endereco)
  return (
    <section id="contato" aria-labelledby="titulo-contato" className="relative bg-slate-2 py-24 md:py-36">
      <div className="wrap grid gap-14 lg:grid-cols-2 lg:gap-24">
        <div>
          <p className="rotulo mb-6 text-pine-light">Contato</p>
          <h2 id="titulo-contato" className="text-[clamp(2.8rem,7vw,5.4rem)] text-bone">
            {CONFIG.cidade}
            <span className="block text-mist">{CONFIG.uf}</span>
          </h2>
          <div aria-hidden className="fio mt-8 w-48" />
          {temEndereco ? (
            <address className="mt-8 not-italic text-silver">
              {CONFIG.endereco}
              {temTexto(CONFIG.mapsUrl) && (
                <LinkExterno href={CONFIG.mapsUrl} className="mt-3 block min-h-12 text-pine-light underline underline-offset-4">
                  Como chegar
                </LinkExterno>
              )}
            </address>
          ) : (
            <p className="mt-8 max-w-sm text-silver">O local do atendimento é informado ao combinar o horário pelo WhatsApp.</p>
          )}
        </div>

        <div className="flex flex-col gap-12">
          <div>
            <h3 className="rotulo font-sans text-mist">Horários</h3>
            <dl className="mt-4 border-t border-silver/15">
              {CONFIG.horarios.map((h) => (
                <div key={h.rotulo} className="flex items-baseline justify-between gap-4 border-b border-silver/15 py-4">
                  <dt className="text-bone">{h.rotulo}</dt>
                  <dd className="num font-serif text-[1.35rem] text-bone">
                    {h.abre.replace(':', 'h')} às {h.fecha.replace(':', 'h')}
                  </dd>
                </div>
              ))}
              <div className="flex items-baseline justify-between gap-4 border-b border-silver/15 py-4">
                <dt className="text-mist">Domingo</dt>
                <dd className="text-mist">Fechado</dd>
              </div>
            </dl>
            <p className="mt-3 text-[0.9rem] text-mist">{CONFIG.avisoHorarios}</p>
          </div>

          <ul className="flex flex-col gap-3">
            <li>
              <LinkExterno href={linkWhatsApp()} className="group flex min-h-14 items-center gap-4 border-b border-silver/15 pb-3 text-bone">
                <IconeWhatsApp className="h-5 w-5 text-pine-light" />
                <span className="num font-serif text-[1.5rem]">{CONFIG.whatsappExibicao}</span>
                <span className="ml-auto text-[0.85rem] text-mist group-hover:text-bone">WhatsApp</span>
              </LinkExterno>
            </li>
            <li>
              <LinkExterno href={CONFIG.instagram} className="group flex min-h-14 items-center gap-4 border-b border-silver/15 pb-3 text-bone">
                <IconeInstagram className="h-5 w-5 text-pine-light" />
                <span className="font-serif text-[1.5rem]">{CONFIG.instagramUsuario}</span>
                <span className="ml-auto text-[0.85rem] text-mist group-hover:text-bone">Instagram</span>
              </LinkExterno>
            </li>
            {temTexto(CONFIG.email) && (
              <li>
                <a href={`mailto:${CONFIG.email}`} className="flex min-h-14 items-center text-bone">
                  {CONFIG.email}
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>
    </section>
  )
}

/* ---------- CTA final ---------- */
export function CtaFinal() {
  if (!CONFIG.secoes.ctaFinal) return null
  return (
    <section aria-labelledby="titulo-cta" className="grao relative isolate overflow-clip bg-[linear-gradient(180deg,#12182a_0%,#0d1220_100%)] py-28 md:py-40">
      <Articulacao traco={1} className="pointer-events-none absolute -right-10 top-0 -z-10 h-[150%] text-silver/[0.06]" />
      <div className="wrap">
        <TituloSecao id="titulo-cta" linhas={['O primeiro passo', 'é uma conversa.']} className="text-[clamp(2.8rem,8vw,6.6rem)] leading-[0.95] text-bone" />
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <LinkExterno href={linkWhatsApp()} className="btn btn-primario">
            <IconeWhatsApp className="h-5 w-5" />
            Agendar pelo WhatsApp
          </LinkExterno>
          {CONFIG.secoes.agendar && (
            <a href="#agendar" className="btn btn-linha">
              Solicitar agendamento
            </a>
          )}
          <LinkExterno href={CONFIG.instagram} className="btn btn-linha">
            <IconeInstagram className="h-5 w-5" />
            Ver no Instagram
          </LinkExterno>
        </div>
      </div>
    </section>
  )
}

export function Rodape() {
  return (
    <footer className="border-t border-silver/10 bg-slate-ink pb-28 pt-16 text-[0.92rem] text-mist lg:pb-16">
      <div className="wrap grid gap-10 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)]">
        <div>
          <p className="font-serif text-[1.6rem] text-bone">{CONFIG.nome}</p>
          <p className="mt-1 text-[0.78rem] tracking-[0.12em] uppercase">{registroCompleto}</p>
          <p className="mt-4">{local}</p>
        </div>
        <ul className="flex flex-col">
          <li>
            <LinkExterno href={linkWhatsApp()} className="inline-flex min-h-12 items-center hover:text-bone">
              WhatsApp {CONFIG.whatsappExibicao}
            </LinkExterno>
          </li>
          <li>
            <LinkExterno href={CONFIG.instagram} className="inline-flex min-h-12 items-center hover:text-bone">
              Instagram {CONFIG.instagramUsuario}
            </LinkExterno>
          </li>
          <li>
            <a href="/privacidade.html" className="inline-flex min-h-12 items-center hover:text-bone">
              Privacidade
            </a>
          </li>
        </ul>
        <p className="max-w-xs text-[0.85rem] leading-relaxed">
          Conteúdo informativo, sem finalidade de diagnóstico. A indicação de cada atendimento depende de avaliação profissional.
        </p>
      </div>
    </footer>
  )
}

/* ---------- WhatsApp: botão flutuante (desktop) e barra fixa (celular) ---------- */
export function WhatsAppFixo() {
  return (
    <>
      <LinkExterno
        href={linkWhatsApp()}
        aria-label="Agendar pelo WhatsApp"
        className="fixed bottom-6 right-6 z-40 hidden h-14 w-14 items-center justify-center rounded-full border border-silver/20 bg-pine text-bone shadow-[0_8px_24px_rgb(0_0_0/0.35)] transition-colors hover:bg-pine-deep lg:flex"
      >
        <IconeWhatsApp className="h-6 w-6" />
      </LinkExterno>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-silver/15 bg-slate/95 px-4 py-3 backdrop-blur-sm lg:hidden [padding-bottom:max(0.75rem,env(safe-area-inset-bottom))]">
        <LinkExterno href={linkWhatsApp()} className="btn btn-primario w-full">
          <IconeWhatsApp className="h-5 w-5" />
          WhatsApp
        </LinkExterno>
      </div>
    </>
  )
}
