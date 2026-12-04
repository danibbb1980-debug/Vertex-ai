import { useId, useRef, useState } from 'react'
import { m as motion, useReducedMotion, useScroll } from 'motion/react'
import { CONFIG, enderecoLinha, linkWhatsapp } from '../config'
import { Titulo } from './Fio'
import { Foto } from './Foto'
import { IconeInstagram, IconeMapa, IconeWhatsapp } from './Icones'

const AVISO = 'Cada caso exige análise individual.'

function BotaoWhats({ texto = 'Agendar conversa pelo WhatsApp', variante = 'btn-ouro' }: { texto?: string; variante?: string }) {
  const wa = linkWhatsapp()
  if (!wa) return null
  return (
    <a href={wa} target="_blank" rel="noopener noreferrer" className={`btn ${variante}`}>
      <IconeWhatsapp className="size-[18px]" />
      {texto}
    </a>
  )
}

/* ---------------- Atuação: índice editorial com título fixo ---------------- */
export function Atuacao() {
  if (!CONFIG.secoes.atuacao || CONFIG.areas.length === 0) return null
  return (
    <section id="atuacao" aria-labelledby="t-atuacao" className="py-20 lg:py-32">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-36">
            <Titulo id="t-atuacao">Atuação</Titulo>
            <p className="mt-6 max-w-[22rem] text-tinta-2">
              Família e sucessões são assuntos que atravessam gerações. O escritório atua nestas frentes, sempre com atendimento individual.
            </p>
          </div>
        </div>
        <div className="lg:col-span-8">
          <ul className="border-t border-marinho/20">
            {CONFIG.areas.map((a) => (
              <li key={a.titulo} className="grid gap-3 border-b border-marinho/20 py-9 sm:py-11 md:grid-cols-[1.1fr_1fr] md:gap-10">
                <div>
                  <h3 className="text-[clamp(1.9rem,3.6vw,2.85rem)] leading-[1.04] tracking-[-0.02em] text-marinho font-[420]">{a.titulo}</h3>
                  {a.temas && <p className="mt-3 font-serif italic text-[1.15rem] text-ouro-texto">{a.temas}</p>}
                </div>
                <p className="text-tinta-2 md:pt-2">{a.frase}</p>
              </li>
            ))}
          </ul>
          {CONFIG.conversaInicial && (
            <div className="mt-12 grid gap-6 rounded-[10px] bg-marinho p-7 text-marfim sm:p-10 md:grid-cols-[1fr_auto] md:items-end">
              <div>
                <p className="text-ouro-claro text-[0.95rem]">O primeiro passo</p>
                <h3 className="mt-2 text-[clamp(1.8rem,3vw,2.4rem)] leading-tight tracking-[-0.015em] font-[420]">Conversa inicial</h3>
                <p className="mt-3 max-w-[30rem] text-marfim/85">{CONFIG.conversaInicial}</p>
                <p className="mt-4 text-[0.95rem] text-marfim/70">{AVISO}</p>
              </div>
              <BotaoWhats texto="Agendar conversa" />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

/* ---------------- Sobre ---------------- */
export function Sobre() {
  if (!CONFIG.secoes.sobre) return null
  const p = CONFIG.profissional
  const temFoto = !!p.fotos.sobre?.base
  const areas = CONFIG.areas.map((a) => a.titulo)
  return (
    <section id="sobre" aria-labelledby="t-sobre" className="relative overflow-hidden bg-areia py-20 lg:py-32">
      {/* o fio, tom sobre tom, como textura */}
      <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 1440 900">
        <path d="M-20 640 C 260 700, 420 420, 720 470 S 1180 760, 1460 300" fill="none" stroke="#DDD3C1" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
        <path d="M-20 668 C 270 728, 430 448, 730 498 S 1190 788, 1460 328" fill="none" stroke="#E3DACA" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className={`wrap relative grid gap-12 ${temFoto ? 'lg:grid-cols-12 lg:items-center' : ''}`}>
        {temFoto && (
          <div className="lg:col-span-5">
            <div className="moldura mx-auto aspect-square max-w-[420px] lg:max-w-none bg-marinho/10">
              <Foto foto={p.fotos.sobre} sizes="(min-width: 1024px) 34vw, (min-width: 640px) 420px, 92vw" posicao="50% 50%" />
            </div>
          </div>
        )}
        <div className={temFoto ? 'lg:col-span-6 lg:col-start-7' : 'grid gap-x-12 lg:grid-cols-12'}>
          <div className={temFoto ? '' : 'lg:col-span-5'}>
            <Titulo id="t-sobre">Sobre</Titulo>
            <p className="mt-8 font-serif text-[clamp(1.6rem,2.8vw,2.2rem)] leading-[1.2] tracking-[-0.01em] text-marinho">
              {[p.nome, p.titulo.toLowerCase(), p.oab].filter(Boolean).join(', ')}.
            </p>
          </div>
          <div className={temFoto ? '' : 'lg:col-span-6 lg:col-start-7 lg:pt-3'}>
          <p className={`max-w-[36rem] text-tinta-2 ${temFoto ? 'mt-6' : 'mt-6 lg:mt-0'}`}>
            Atende no escritório {CONFIG.marca.nome}, no bairro {CONFIG.endereco.bairro}, em {CONFIG.endereco.cidade}. Cada pessoa é recebida individualmente, com tempo
            para explicar a situação e entender os caminhos possíveis.
          </p>
          <dl className="mt-10 grid gap-x-10 gap-y-6 border-t border-marinho/20 pt-8 sm:grid-cols-2">
            {areas.length > 0 && (
              <div>
                <dt className="text-[0.9rem] text-ouro-texto">Áreas de atuação</dt>
                <dd className="mt-2">
                  <ul className="space-y-1 text-marinho">
                    {areas.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            )}
            {p.posGraduacao && (
              <div>
                <dt className="text-[0.9rem] text-ouro-texto">Formação</dt>
                <dd className="mt-2 text-marinho">{p.posGraduacao}</dd>
              </div>
            )}
            {CONFIG.instagram.url && (
              <div>
                <dt className="text-[0.9rem] text-ouro-texto">Instagram</dt>
                <dd className="mt-2">
                  <a href={CONFIG.instagram.url} target="_blank" rel="noopener noreferrer" className="link-sublinhado text-marinho inline-flex min-h-[48px] items-center">
                    {CONFIG.instagram.usuario}
                  </a>
                </dd>
              </div>
            )}
          </dl>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- Como funciona: linha do tempo com o fio em progresso ---------------- */
export function ComoFunciona() {
  if (!CONFIG.secoes.comoFunciona || CONFIG.etapas.length === 0) return null
  return <LinhaDoTempo />
}

function LinhaDoTempo() {
  const ref = useRef<HTMLOListElement>(null)
  const reduz = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] })
  return (
    <section id="como-funciona" aria-labelledby="t-como" className="bg-marinho py-20 text-marfim lg:py-32">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-36">
            <Titulo id="t-como" claro>
              Como funciona
            </Titulo>
            <p className="mt-6 max-w-[24rem] text-marfim/80">As etapas variam conforme cada caso.</p>
          </div>
        </div>
        <ol ref={ref} className="relative lg:col-span-7">
          <span aria-hidden="true" className="absolute left-[27px] top-3 bottom-3 w-px bg-marfim/15" />
          <motion.span
            aria-hidden="true"
            className="absolute left-[27px] top-3 bottom-3 w-px origin-top bg-ouro"
            style={{ scaleY: reduz ? 1 : scrollYProgress }}
          />
          {CONFIG.etapas.map((e, i) => (
            <li key={e.titulo} className="relative grid grid-cols-[56px_1fr] gap-5 pb-14 last:pb-0 sm:gap-8">
              <span className="relative z-10 flex size-14 items-center justify-center rounded-full bg-marinho ring-1 ring-ouro/60 font-serif text-[1.6rem] text-ouro-claro num">
                {i + 1}
              </span>
              <div className="pt-2">
                <h3 className="text-[clamp(1.6rem,2.6vw,2.15rem)] leading-tight tracking-[-0.015em] font-[420]">{e.titulo}</h3>
                <p className="mt-3 max-w-[32rem] text-marfim/80">{e.texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------------- Onde e quando ---------------- */
function Horarios({ escuro = false }: { escuro?: boolean }) {
  if (CONFIG.horarios.length === 0) return null
  return (
    <div>
      <table className="w-full text-left num">
        <caption className="sr-only">Horários de atendimento</caption>
        <tbody>
          {CONFIG.horarios.map((h) => (
            <tr key={h.dias} className={`border-b ${escuro ? 'border-marfim/15' : 'border-marinho/15'}`}>
              <th scope="row" className="py-3 pr-4 font-normal">
                {h.dias}
              </th>
              <td className={`py-3 text-right ${h.horas === 'Fechado' ? (escuro ? 'text-marfim/60' : 'text-tinta-2') : 'font-semibold'}`}>{h.horas}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {CONFIG.avisoHorarios && <p className={`mt-3 text-[0.92rem] ${escuro ? 'text-marfim/70' : 'text-tinta-2'}`}>{CONFIG.avisoHorarios}</p>}
    </div>
  )
}

export function OndeQuando() {
  if (!CONFIG.secoes.ondeQuando) return null
  const e = CONFIG.endereco
  const p = CONFIG.profissional
  const temFoto = !!p.fotos.escritorio?.base
  return (
    <section id="onde" aria-labelledby="t-onde" className="py-20 lg:py-32">
      <div className={`wrap grid gap-12 ${temFoto ? 'lg:grid-cols-12' : ''}`}>
        <div className={temFoto ? 'lg:col-span-7' : ''}>
          <Titulo id="t-onde">Onde e quando</Titulo>
          <div className="mt-10 grid gap-10 md:grid-cols-[1.15fr_1fr]">
            <address className="not-italic">
              <p className="text-[0.9rem] text-ouro-texto">Endereço</p>
              <p className="mt-2 font-serif text-[1.65rem] leading-[1.25] text-marinho">
                {e.rua}
                <br />
                {e.bairro}, {e.cidade} - {e.uf}
              </p>
              {e.cep && <p className="mt-2 text-tinta-2 num">CEP {e.cep}</p>}
              <div className="mt-6 flex flex-col gap-3">
                {e.mapsUrl && (
                  <a href={e.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-marinho self-start">
                    <IconeMapa className="size-[18px]" />
                    Como chegar
                  </a>
                )}
              </div>
            </address>
            <div>
              <p className="text-[0.9rem] text-ouro-texto">Horários</p>
              <div className="mt-2">
                <Horarios />
              </div>
              <div className="mt-6">
                <BotaoWhats texto="Agendar pelo WhatsApp" variante="btn-linha-escura" />
              </div>
            </div>
          </div>
        </div>
        {temFoto && (
          <div className="hidden lg:col-span-4 lg:col-start-9 lg:block">
            <div className="moldura aspect-[3/4] bg-areia">
              <Foto foto={p.fotos.escritorio} sizes="30vw" posicao="30% 40%" />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

/* ---------------- Dúvidas frequentes: acordeão acessível ---------------- */
function ItemDuvida({ p, r }: { p: string; r: string }) {
  const [aberto, setAberto] = useState(false)
  const id = useId()
  return (
    <li className="border-b border-marinho/20">
      <h3 className="font-sans">
        <button
          type="button"
          aria-expanded={aberto}
          aria-controls={`${id}-r`}
          id={`${id}-p`}
          onClick={() => setAberto((v) => !v)}
          className="group flex w-full min-h-[64px] items-center justify-between gap-6 py-5 text-left text-[1.08rem] font-semibold text-marinho"
        >
          <span>{p}</span>
          <span aria-hidden="true" className="relative size-5 shrink-0">
            <span className="absolute left-0 top-1/2 h-px w-5 bg-ouro-texto" />
            <span className={`absolute left-1/2 top-0 h-5 w-px bg-ouro-texto transition-transform duration-300 ${aberto ? 'scale-y-0' : ''}`} />
          </span>
        </button>
      </h3>
      <div
        id={`${id}-r`}
        role="region"
        aria-labelledby={`${id}-p`}
        className={`grid transition-[grid-template-rows,visibility] duration-300 motion-reduce:transition-none ${aberto ? 'grid-rows-[1fr] visible' : 'grid-rows-[0fr] invisible'}`}
      >
        <div className="overflow-hidden">
          <p className="max-w-[40rem] pb-6 pr-10 text-tinta-2">
            {r} {CONFIG.fechoResposta}
          </p>
        </div>
      </div>
    </li>
  )
}

export function Duvidas() {
  if (!CONFIG.secoes.duvidas || CONFIG.duvidas.length === 0) return null
  return (
    <section id="duvidas" aria-labelledby="t-duvidas" className="bg-areia py-20 lg:py-32">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-36">
            <Titulo id="t-duvidas">Dúvidas frequentes</Titulo>
            <p className="mt-6 max-w-[22rem] text-tinta-2">Respostas gerais e apenas informativas. Elas não substituem a orientação sobre o seu caso.</p>
          </div>
        </div>
        <ul className="border-t border-marinho/20 lg:col-span-8">
          {CONFIG.duvidas.map((d) => (
            <ItemDuvida key={d.p} p={d.p} r={d.r} />
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ---------------- Contato: o número em destaque, o resto em colunas ---------------- */
export function Contato() {
  if (!CONFIG.secoes.contato) return null
  const e = CONFIG.endereco
  const abertos = CONFIG.horarios.filter((h) => h.horas !== 'Fechado')
  return (
    <section id="contato" aria-labelledby="t-contato" className="py-20 lg:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Titulo id="t-contato">Contato</Titulo>
          {CONFIG.whatsapp && (
            <p className="mt-10">
              <span className="block text-[0.9rem] text-ouro-texto">WhatsApp</span>
              <a
                href={linkWhatsapp()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block font-serif text-[clamp(2.1rem,5vw,3.2rem)] leading-tight tracking-[-0.02em] text-marinho num hover:text-marinho-2"
              >
                {CONFIG.whatsappExibicao}
              </a>
            </p>
          )}
        </div>
        <dl className="grid gap-x-10 gap-y-8 self-end sm:grid-cols-2 lg:col-span-7">
          {e.rua && (
            <div className="border-t border-marinho/20 pt-5 text-marinho">
              <dt className="text-[0.9rem] text-ouro-texto">Endereço</dt>
              <dd className="mt-1">
                <p>{enderecoLinha()}</p>
                {e.mapsUrl && (
                  <a href={e.mapsUrl} target="_blank" rel="noopener noreferrer" className="link-sublinhado mt-1 inline-flex min-h-[48px] items-center gap-2">
                    <IconeMapa className="size-[18px] text-ouro-texto" />
                    Como chegar
                  </a>
                )}
              </dd>
            </div>
          )}
          {abertos.length > 0 && (
            <div className="border-t border-marinho/20 pt-5 text-marinho">
              <dt className="text-[0.9rem] text-ouro-texto">Horários</dt>
              <dd className="mt-1 num">
                <ul>
                  {abertos.map((h) => (
                    <li key={h.dias}>
                      {h.dias}, {h.horas}
                    </li>
                  ))}
                </ul>
                {CONFIG.avisoHorarios && <p className="mt-1 text-[0.92rem] text-tinta-2">{CONFIG.avisoHorarios}</p>}
              </dd>
            </div>
          )}
          {CONFIG.instagram.url && (
            <div className="border-t border-marinho/20 pt-5 text-marinho">
              <dt className="text-[0.9rem] text-ouro-texto">Instagram</dt>
              <dd className="mt-1">
                <a href={CONFIG.instagram.url} target="_blank" rel="noopener noreferrer" className="link-sublinhado inline-flex min-h-[48px] items-center gap-2">
                  <IconeInstagram className="size-[18px] text-ouro-texto" />
                  {CONFIG.instagram.usuario}
                </a>
              </dd>
            </div>
          )}
          {CONFIG.email && (
            <div className="border-t border-marinho/20 pt-5 text-marinho">
              <dt className="text-[0.9rem] text-ouro-texto">E-mail</dt>
              <dd className="mt-1">
                <a href={`mailto:${CONFIG.email}`} className="link-sublinhado inline-flex min-h-[48px] items-center">
                  {CONFIG.email}
                </a>
              </dd>
            </div>
          )}
        </dl>
      </div>
    </section>
  )
}

/* ---------------- CTA final ---------------- */
export function CtaFinal() {
  if (!CONFIG.secoes.ctaFinal) return null
  const p = CONFIG.profissional
  const temFoto = !!p.fotos.mesa?.base
  return (
    <section aria-labelledby="t-cta" className="relative overflow-hidden bg-marinho py-20 text-marfim lg:py-28">
      <div className={`wrap grid gap-12 ${temFoto ? 'md:grid-cols-12 md:items-center' : ''}`}>
        {temFoto && (
          <div className="md:col-span-5 lg:col-span-4">
            <div className="moldura mx-auto aspect-[4/5] max-w-[360px] bg-marinho-2">
              <Foto foto={p.fotos.mesa} sizes="(min-width: 768px) 32vw, 90vw" posicao="30% 30%" />
            </div>
          </div>
        )}
        <div className={temFoto ? 'md:col-span-7 lg:col-span-7 lg:col-start-6' : ''}>
          <Titulo id="t-cta" claro>
            O primeiro passo é uma conversa.
          </Titulo>
          <p className="mt-6 max-w-[30rem] text-marfim/80">
            Envie uma mensagem pelo WhatsApp e combine um horário. {AVISO}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <BotaoWhats />
            {CONFIG.instagram.url && (
              <a href={CONFIG.instagram.url} target="_blank" rel="noopener noreferrer" className="btn btn-linha-clara">
                <IconeInstagram className="size-[18px]" />
                Ver no Instagram
              </a>
            )}
          </div>
          {CONFIG.secoes.agendar && (
            <p className="mt-6">
              <a href="#agendar" className="link-sublinhado text-marfim/85 inline-flex min-h-[48px] items-center">
                Prefere escolher o dia? Solicite uma conversa pelo formulário.
              </a>
            </p>
          )}
        </div>
      </div>
    </section>
  )
}

/* ---------------- Rodapé ---------------- */
export function Rodape() {
  const p = CONFIG.profissional
  return (
    <footer className="border-t border-ouro/25 bg-marinho pb-28 pt-14 text-marfim/80 md:pb-14">
      <div className="wrap grid gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <img src={CONFIG.marca.logoClaro} alt={CONFIG.marca.nome} width={935} height={220} loading="lazy" className="h-[52px] w-auto" />
          <p className="mt-6 text-marfim">{[p.nome, p.titulo, p.oab].filter(Boolean).join(', ')}</p>
        </div>
        <div className="md:col-span-4">
          <p className="text-marfim">Endereço</p>
          <p className="mt-1">{enderecoLinha()}</p>
        </div>
        <div className="md:col-span-3">
          <p className="text-marfim">Contato</p>
          <ul className="mt-1">
            {CONFIG.whatsapp && (
              <li>
                <a href={linkWhatsapp()} target="_blank" rel="noopener noreferrer" className="link-sublinhado inline-flex min-h-[44px] items-center num">
                  WhatsApp {CONFIG.whatsappExibicao}
                </a>
              </li>
            )}
            {CONFIG.instagram.url && (
              <li>
                <a href={CONFIG.instagram.url} target="_blank" rel="noopener noreferrer" className="link-sublinhado inline-flex min-h-[44px] items-center">
                  Instagram {CONFIG.instagram.usuario}
                </a>
              </li>
            )}
            <li>
              <a href="/privacidade.html" className="link-sublinhado inline-flex min-h-[44px] items-center">
                Privacidade
              </a>
            </li>
          </ul>
        </div>
        <p className="border-t border-marfim/15 pt-6 text-[0.9rem] text-marfim/65 md:col-span-12">
          Conteúdo meramente informativo, sem caráter de consultoria jurídica nem promessa de resultado. {AVISO}
        </p>
      </div>
    </footer>
  )
}
