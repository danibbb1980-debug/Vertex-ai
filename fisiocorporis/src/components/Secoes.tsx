import { useRef, useState, useId, type ReactNode } from 'react'
import { motion, useScroll, useSpring, useReducedMotion } from 'motion/react'
import { CONFIG, temTexto } from '../config'
import { BotaoWhats, Curvas, Imagem, Marca, Simbolo, TituloSecao } from './ui'

const CONTAINER = 'mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8'

/* ---------------- Atendimento: lista editorial ---------------- */
export function Atendimento() {
  const areas = CONFIG.atendimentos
  if (!areas.length) return null
  return (
    <section id="atendimento" aria-labelledby="t-atendimento" className="border-t border-linha py-20 lg:py-32">
      <div className={`${CONTAINER} grid gap-12 lg:grid-cols-12 lg:gap-8`}>
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-36">
            <TituloSecao id="t-atendimento" rotulo="Atendimento" linhas={['Quatro frentes.', 'Um primeiro passo.']} />
            <p className="mt-6 max-w-[26rem] text-musgo">
              A clínica divulga quatro frentes de fisioterapia. Em todas, o começo é o mesmo: conversar e avaliar.
            </p>
          </div>
        </div>

        <div className="lg:col-span-8">
          <div className="rounded-[16px] bg-nevoa px-6 py-8 sm:px-10 sm:py-10">
            <p className="text-sm font-semibold text-floresta">Primeiro passo</p>
            <h3 className="mt-2 font-display text-[2.1rem] font-extrabold uppercase leading-none text-profundo sm:text-[2.6rem]">
              Avaliação individual
            </h3>
            <p className="mt-4 max-w-[36rem] text-tinta">
              Toda frente de atendimento começa por uma conversa e uma avaliação. É nela que o fisioterapeuta entende sua rotina e define o que
              faz sentido propor.
            </p>
          </div>

          <ul className="mt-6">
            {areas.map((a) => (
              <li key={a.nome} className="group grid gap-3 border-b border-linha py-8 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] sm:items-baseline sm:gap-10 sm:py-10">
                <h3 className="font-display font-extrabold uppercase leading-[0.9] text-floresta" style={{ fontSize: 'clamp(2.6rem, 6.4vw, 4.4rem)' }}>
                  <span className="sr-only">Fisioterapia {a.curto === 'Facial' ? 'facial' : `em ${a.curto.toLowerCase()}`}: </span>
                  <span aria-hidden="true">{a.curto}</span>
                </h3>
                <p className="max-w-[30rem] text-[1.0625rem] text-musgo">
                  <span className="mb-1 block text-sm font-semibold text-tinta">{a.nome}</span>
                  {a.frase}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-medium text-tinta">A indicação depende de avaliação individual.</p>
            <BotaoWhats />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- A clínica: seção escura com curvas ---------------- */
export function Clinica() {
  const { endereco, agenda, fotoClinica, fotosClinica } = CONFIG
  return (
    <section id="clinica" aria-labelledby="t-clinica" className="sobre-escuro relative isolate overflow-hidden bg-profundo py-20 text-papel lg:py-32">
      <Curvas cor="#1A4829" semente={23} n={18} className="pointer-events-none absolute -left-1/4 top-0 -z-10 h-full w-[150%] lg:-left-[15%] lg:w-[90%]" />
      <div className={`${CONTAINER} grid gap-14 lg:grid-cols-12 lg:gap-8`}>
        <div className="lg:col-span-7">
          <TituloSecao id="t-clinica" claro rotulo="A clínica" linhas={[endereco.logradouro + '.', endereco.bairro + ',', endereco.cidadeUf + '.']} />
          {(temTexto(endereco.cep) || temTexto(endereco.complemento)) && (
            <p className="mt-4 text-[#cfe2c5]">{[endereco.complemento, endereco.cep && `CEP ${endereco.cep}`].filter(Boolean).join(' · ')}</p>
          )}

          <dl className="mt-12 grid max-w-[36rem] gap-8 border-t border-white/15 pt-8 sm:grid-cols-2">
            <div>
              <dt className="text-sm font-semibold text-[#b9dba9]">Dias</dt>
              <dd className="mt-1 font-display text-4xl font-bold uppercase leading-none">{agenda.textoDias}</dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-[#b9dba9]">Horários</dt>
              <dd className="mt-1 font-display text-4xl font-bold leading-[1.05] numeral">
                {agenda.textoHorarios.map((h) => (
                  <span key={h} className="block">
                    {h}
                  </span>
                ))}
              </dd>
            </div>
          </dl>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href={endereco.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-claro" aria-label="Como chegar (abre o Google Maps em nova aba)">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                <path d="M12 21s-6.5-5.8-6.5-11a6.5 6.5 0 0 1 13 0c0 5.2-6.5 11-6.5 11Z" />
                <circle cx="12" cy="10" r="2.3" />
              </svg>
              Como chegar
            </a>
            <BotaoWhats className="btn btn-linha-claro" />
          </div>
        </div>

        {fotoClinica && (
          <figure className="lg:col-span-5 lg:-mt-4">
            <div className="overflow-hidden rounded-t-[999px] rounded-b-[16px]">
              <Imagem
                src={fotoClinica.src}
                alt={fotoClinica.alt}
                largura={fotoClinica.largura}
                altura={fotoClinica.altura}
                sizes="(min-width: 1024px) 34vw, 92vw"
                className="aspect-[4/5] h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 text-sm text-[#cfe2c5]">{fotoClinica.legenda}</figcaption>
          </figure>
        )}
      </div>

      {fotosClinica.length > 0 && (
        <div className={`${CONTAINER} mt-20 pb-14 lg:mt-28`}>
          <h3 className="sr-only">Fotos dos ambientes</h3>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
            {fotosClinica.map((f, i) => (
              <li key={f.src} className={i % 2 === 1 ? 'lg:translate-y-14' : ''}>
                <figure>
                  <div className="aspect-[3/4] overflow-hidden rounded-[14px]">
                    <Imagem
                      src={f.src}
                      alt={f.alt}
                      largura={f.largura}
                      altura={f.altura}
                      sizes="(min-width: 1024px) 24vw, 46vw"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <figcaption className="mt-3 flex items-center gap-2 text-sm text-[#cfe2c5]">
                    <span aria-hidden="true" className="h-px w-5 bg-folha" />
                    {f.legenda}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}

/* ---------------- Profissionais: só aparece com nome preenchido ---------------- */
export function Profissionais() {
  const lista = CONFIG.profissionais.filter((p) => temTexto(p.nome))
  if (!lista.length) return null
  return (
    <section id="equipe" aria-labelledby="t-equipe" className="py-20 lg:py-28">
      <div className={CONTAINER}>
        <TituloSecao id="t-equipe" linhas={['Equipe']} />
        <ul className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {lista.map((p) => (
            <li key={p.nome} className="border-t border-linha pt-6">
              {temTexto(p.foto) && <img src={p.foto} alt={`Foto de ${p.nome}`} loading="lazy" className="mb-5 aspect-[4/5] w-full rounded-[14px] object-cover" />}
              <p className="font-display text-3xl font-bold uppercase text-floresta">{p.nome}</p>
              {(temTexto(p.titulo) || temTexto(p.crefito)) && (
                <p className="mt-1 text-musgo">{[p.titulo, temTexto(p.crefito) ? `CREFITO ${p.crefito}` : ''].filter(Boolean).join(', ')}</p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ---------------- Como funciona: linha do tempo com progresso ---------------- */
export function ComoFunciona() {
  const listaRef = useRef<HTMLOListElement>(null)
  const reduzir = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: listaRef, offset: ['start 75%', 'end 60%'] })
  const progresso = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })
  const passos = CONFIG.passos
  if (!passos.length) return null
  return (
    <section id="como-funciona" aria-labelledby="t-como" className="py-20 lg:py-32">
      <div className={`${CONTAINER} grid gap-12 lg:grid-cols-12 lg:gap-8`}>
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-36">
            <TituloSecao id="t-como" rotulo="Como funciona" linhas={['Passo', 'a passo.']} />
            <p className="mt-6 max-w-[24rem] text-musgo">As etapas variam conforme cada caso.</p>
          </div>
        </div>
        <ol ref={listaRef} className="relative lg:col-span-7 lg:col-start-6">
          <span aria-hidden="true" className="absolute bottom-6 left-[1.6rem] top-6 w-px bg-linha sm:left-[2.1rem]" />
          <motion.span
            aria-hidden="true"
            className="absolute bottom-6 left-[1.6rem] top-6 w-px origin-top bg-floresta sm:left-[2.1rem]"
            style={{ scaleY: reduzir ? 1 : progresso }}
          />
          {passos.map((p, i) => (
            <li key={p.titulo} className="relative grid grid-cols-[3.2rem_1fr] gap-5 pb-14 last:pb-0 sm:grid-cols-[4.2rem_1fr] sm:gap-8">
              <span
                aria-hidden="true"
                className="relative z-10 flex h-[3.2rem] w-[3.2rem] items-center justify-center rounded-full border border-linha bg-papel font-display text-3xl font-extrabold text-floresta sm:h-[4.2rem] sm:w-[4.2rem] sm:text-4xl numeral"
              >
                {i + 1}
              </span>
              <div className="pt-2 sm:pt-4">
                <h3 className="font-display text-[2rem] font-extrabold uppercase leading-none text-profundo sm:text-[2.5rem]">
                  <span className="sr-only">Etapa {i + 1}: </span>
                  {p.titulo}
                </h3>
                <p className="mt-3 max-w-[30rem] text-musgo">{p.texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------------- Dúvidas: acordeão acessível ---------------- */
function ItemFaq({ p, r }: { p: string; r: string }) {
  const [aberto, setAberto] = useState(false)
  const id = useId()
  return (
    <li className="border-b border-linha">
      <h3 className="m-0 font-sans text-[1.0625rem] font-semibold normal-case">
        <button
          type="button"
          id={`${id}-b`}
          aria-expanded={aberto}
          aria-controls={`${id}-p`}
          onClick={() => setAberto((v) => !v)}
          className="flex min-h-16 w-full items-center justify-between gap-6 py-5 text-left text-tinta hover:text-floresta"
        >
          <span>{p}</span>
          <svg className="faq-icone h-5 w-5 shrink-0 text-floresta" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
            <line x1="3" y1="10" x2="17" y2="10" />
            <line className="vertical" x1="10" y1="3" x2="10" y2="17" />
          </svg>
        </button>
      </h3>
      <div id={`${id}-p`} role="region" aria-labelledby={`${id}-b`} className="faq-painel" data-aberto={aberto}>
        <div>
          <p className="max-w-[40rem] pb-6 pr-10 text-musgo">{r}</p>
        </div>
      </div>
    </li>
  )
}

export function Duvidas() {
  if (!CONFIG.faq.length) return null
  return (
    <section id="duvidas" aria-labelledby="t-duvidas" className="border-t border-linha bg-[#F3F7EF] py-20 lg:py-32">
      <div className={`${CONTAINER} grid gap-12 lg:grid-cols-12 lg:gap-8`}>
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-36">
            <TituloSecao id="t-duvidas" rotulo="Dúvidas frequentes" linhas={['Perguntas', 'antes da', 'primeira visita.']} />
          </div>
        </div>
        <ul className="border-t border-linha lg:col-span-8">
          {CONFIG.faq.map((f) => (
            <ItemFaq key={f.p} p={f.p} r={f.r} />
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ---------------- Contato ---------------- */
export function Contato() {
  const { endereco } = CONFIG
  const linhas = [
    {
      rotulo: 'Endereço',
      conteudo: (
        <>
          {endereco.logradouro}
          {temTexto(endereco.complemento) && `, ${endereco.complemento}`}
          <br />
          {endereco.bairro}, {endereco.cidadeUf}
          {temTexto(endereco.cep) && <><br />CEP {endereco.cep}</>}
          <br />
          <a href={endereco.mapsUrl} target="_blank" rel="noopener noreferrer" className="link-sublinhado mt-2 inline-flex min-h-12 items-center font-semibold text-floresta">
            Como chegar <span className="sr-only">(abre o Google Maps em nova aba)</span>
          </a>
        </>
      ),
    },
    {
      rotulo: 'WhatsApp',
      conteudo: (
        <a href={`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(CONFIG.mensagens.geral)}`} target="_blank" rel="noopener noreferrer" className="link-sublinhado inline-flex min-h-12 items-center numeral">
          {CONFIG.whatsappExibicao}
        </a>
      ),
    },
    temTexto(CONFIG.telefone) && {
      rotulo: 'Telefone',
      conteudo: (
        <a href={`tel:${CONFIG.telefoneLink}`} className="link-sublinhado inline-flex min-h-12 items-center numeral">
          {CONFIG.telefone}
        </a>
      ),
    },
    temTexto(CONFIG.email) && {
      rotulo: 'E-mail',
      conteudo: (
        <a href={`mailto:${CONFIG.email}`} className="link-sublinhado inline-flex min-h-12 items-center">
          {CONFIG.email}
        </a>
      ),
    },
    temTexto(CONFIG.instagram) && {
      rotulo: 'Instagram',
      conteudo: (
        <a href={CONFIG.instagram} target="_blank" rel="noopener noreferrer" className="link-sublinhado inline-flex min-h-12 items-center">
          {CONFIG.instagramUsuario}
        </a>
      ),
    },
    {
      rotulo: 'Horários',
      conteudo: (
        <>
          {CONFIG.agenda.textoDias}
          <br />
          {CONFIG.agenda.textoHorarios.join(' e ')}
        </>
      ),
    },
  ].filter(Boolean) as { rotulo: string; conteudo: ReactNode }[]

  return (
    <section id="contato" aria-labelledby="t-contato" className="border-t border-linha py-20 lg:py-32">
      <div className={`${CONTAINER} grid gap-12 lg:grid-cols-12 lg:gap-8`}>
        <div className="lg:col-span-4">
          <TituloSecao id="t-contato" rotulo="Contato" linhas={['Fale com', 'a clínica.']} />
          <BotaoWhats className="btn btn-principal mt-8" />
        </div>
        <dl className="grid gap-x-10 border-t border-linha sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
          {linhas.map((l) => (
            <div key={l.rotulo} className="border-b border-linha py-6">
              <dt className="text-sm font-semibold text-musgo">{l.rotulo}</dt>
              <dd className="mt-1 text-[1.125rem] text-tinta">{l.conteudo}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

/* ---------------- CTA final ---------------- */
export function CtaFinal() {
  return (
    <section aria-labelledby="t-cta" className="sobre-escuro relative isolate overflow-hidden bg-floresta py-24 text-papel lg:py-36">
      <svg viewBox="0 0 120 130" className="pointer-events-none absolute -right-24 -top-10 -z-10 h-[140%] w-auto opacity-90 sm:right-0" aria-hidden="true">
        <path d="M50 16C18 34 6 78 26 108C44 132 86 134 116 116" fill="none" stroke="#3E7D45" strokeWidth="0.5" strokeLinecap="round" />
        <path d="M60 10C26 30 14 78 34 106C52 130 90 130 118 112" fill="none" stroke="#2F6F38" strokeWidth="0.3" strokeLinecap="round" />
      </svg>
      <div className={CONTAINER}>
        <h2 id="t-cta" className="display max-w-[14ch] text-papel" style={{ fontSize: 'clamp(3rem, 9vw, 6.6rem)' }}>
          O primeiro passo é uma conversa.
        </h2>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <BotaoWhats className="btn btn-claro" />
          <a href={CONFIG.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-linha-claro">
            Ver no Instagram <span className="sr-only">(abre em nova aba)</span>
          </a>
        </div>
        {CONFIG.secoes.agendar && (
          <p className="mt-8 text-[#d9e8d1]">
            Prefere escolher dia e horário antes?{' '}
            <a href="#agendar" className="link-sublinhado font-semibold text-papel">
              Use o formulário de agendamento
            </a>
            .
          </p>
        )}
      </div>
    </section>
  )
}

/* ---------------- Rodapé ---------------- */
export function Rodape() {
  const { endereco } = CONFIG
  return (
    <footer className="bg-papel py-14">
      <div className={`${CONTAINER} grid gap-10 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Marca />
          <p className="mt-5 max-w-[28rem] text-sm text-musgo">
            Conteúdo informativo, sem finalidade de diagnóstico. A indicação de cada atendimento depende de avaliação profissional.
          </p>
        </div>
        <div className="text-sm text-musgo lg:col-span-4">
          <p className="font-semibold text-tinta">Endereço</p>
          <p className="mt-1">
            {endereco.logradouro}, {endereco.bairro}
            <br />
            {endereco.cidadeUf}
          </p>
          <a href={endereco.mapsUrl} target="_blank" rel="noopener noreferrer" className="link-sublinhado mt-1 inline-flex min-h-12 items-center font-semibold text-floresta">
            Como chegar <span className="sr-only">(abre o Google Maps em nova aba)</span>
          </a>
        </div>
        <div className="text-sm text-musgo lg:col-span-3">
          <p className="font-semibold text-tinta">Contato</p>
          <ul className="mt-1">
            <li>
              <a className="inline-flex min-h-12 items-center hover:text-floresta" href={`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(CONFIG.mensagens.geral)}`} target="_blank" rel="noopener noreferrer">
                WhatsApp {CONFIG.whatsappExibicao}
              </a>
            </li>
            {temTexto(CONFIG.telefone) && (
              <li>
                <a className="inline-flex min-h-12 items-center hover:text-floresta" href={`tel:${CONFIG.telefoneLink}`}>
                  Telefone {CONFIG.telefone}
                </a>
              </li>
            )}
            <li>
              <a className="inline-flex min-h-12 items-center hover:text-floresta" href={CONFIG.instagram} target="_blank" rel="noopener noreferrer">
                Instagram {CONFIG.instagramUsuario}
              </a>
            </li>
            <li>
              <a className="inline-flex min-h-12 items-center hover:text-floresta" href="/privacidade.html">
                Privacidade
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className={`${CONTAINER} mt-10 flex items-center gap-3 border-t border-linha pt-6 text-xs text-musgo`}>
        <Simbolo className="h-6 w-auto" />
        <span>{CONFIG.marca}, fisioterapia em {CONFIG.cidade} - {CONFIG.uf}.</span>
      </div>
    </footer>
  )
}

/* ---------------- WhatsApp fixo ---------------- */
export function WhatsFixo() {
  return (
    <>
      <a
        href={`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(CONFIG.mensagens.geral)}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Agendar pelo WhatsApp (abre em nova aba)"
        className="fixed bottom-6 right-6 z-30 hidden h-14 w-14 items-center justify-center rounded-full bg-floresta text-white shadow-[0_6px_20px_rgb(18_57_31/0.25)] transition-colors hover:bg-profundo md:flex"
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3.5 20.5l1.2-4.1A8.6 8.6 0 1 1 8 19.6Z" />
          <path d="M9.2 8.4c.2-.5.7-.6 1-.4l.8 1.6c.1.3 0 .6-.2.8l-.5.5c.5 1.1 1.4 2 2.5 2.5l.5-.5c.2-.2.5-.3.8-.2l1.6.8c.3.2.3.7-.1 1-.6.6-1.5.9-2.3.6-2-.7-3.6-2.3-4.3-4.3-.3-.8 0-1.7.2-2.4Z" />
        </svg>
      </a>
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-linha bg-papel/95 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur-sm md:hidden">
        <BotaoWhats className="btn btn-principal w-full" />
      </div>
    </>
  )
}
