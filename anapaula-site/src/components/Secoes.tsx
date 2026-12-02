import { useId, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { CONFIG, enderecoLinha, waLink } from '../config'
import { Botao, BotaoWa, Foto, IconeWa, Marca, Simbolo, TituloSecao } from './ui'

const W = 'mx-auto max-w-[1240px] px-4 sm:px-8'

/* Arco grande em tom sobre tom: só textura */
function ArcoFundo({ className = '', cor = '#1B5468' }: { className?: string; cor?: string }) {
  return (
    <svg viewBox="0 0 1200 400" preserveAspectRatio="none" aria-hidden="true" focusable="false" className={`pointer-events-none absolute ${className}`}>
      <path d="M-20 60 Q600 520 1220 60" fill="none" stroke={cor} strokeWidth="1.5" />
      <path d="M-20 10 Q600 470 1220 10" fill="none" stroke={cor} strokeWidth="1" opacity="0.6" />
    </svg>
  )
}

/* ---------- Atendimento: índice editorial ---------- */
export function Atendimento() {
  if (!CONFIG.secoes.atendimento || CONFIG.atendimentos.length === 0) return null
  return (
    <section id="atendimento" aria-labelledby="t-atendimento" className="border-t border-petroleo/10 py-20 lg:py-32">
      <div className={`${W} grid gap-12 lg:grid-cols-12`}>
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-40">
            <TituloSecao id="t-atendimento" linhas={['Atendimento']} />
            <p className="mt-6 max-w-[22rem] text-tinta/85">
              Fisioterapia individual no consultório do bairro Riacho, ou na sua casa, combinada pelo WhatsApp.
            </p>
          </div>
        </div>
        <ol className="lg:col-span-8" aria-label="Áreas de atendimento">
          {CONFIG.atendimentos.map((g) => {
            const unico = g.itens.length === 1
            return (
              <li key={g.titulo} className="grid gap-4 border-t border-petroleo/15 py-8 first:border-t-0 first:pt-0 sm:grid-cols-[minmax(0,15rem)_1fr] sm:gap-10 lg:py-10">
                <h3 className="font-display text-[1.7rem] font-light leading-tight tracking-[-0.015em] text-petroleo sm:text-[2rem]">{g.titulo}</h3>
                <dl className="space-y-5">
                  {g.itens.map((it) => (
                    <div key={it.nome}>
                      {!(unico && it.nome === g.titulo) && (
                        <dt className="flex items-baseline gap-3 font-display text-[1.12rem] text-tinta">
                          <span aria-hidden="true" className="relative top-[-2px] inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-limao" />
                          {it.nome}
                        </dt>
                      )}
                      <dd className={`${unico && it.nome === g.titulo ? '' : 'mt-1 pl-[1.125rem]'} max-w-[34rem] text-tinta/80`}>{it.texto}</dd>
                    </div>
                  ))}
                </dl>
              </li>
            )
          })}
        </ol>
        <div className="lg:col-span-8 lg:col-start-5">
          <div className="flex flex-col gap-6 rounded-[18px] bg-faixa p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9">
            <div>
              <p className="font-display text-[1.45rem] font-light leading-snug text-petroleo">O primeiro passo é sempre a avaliação individual.</p>
              <p className="mt-1 text-[0.98rem] text-tinta/80">A indicação depende de avaliação individual.</p>
            </div>
            <BotaoWa className="shrink-0" />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- Sobre: seção profunda com arco tom sobre tom ---------- */
export function Sobre() {
  if (!CONFIG.secoes.sobre || CONFIG.sobre.length === 0) return null
  const p = CONFIG.profissional
  return (
    <section id="sobre" aria-labelledby="t-sobre" className="on-dark relative overflow-hidden bg-petroleo-fundo py-20 text-nevoa lg:py-32">
      <ArcoFundo className="inset-x-0 top-10 h-[70%] w-full" />
      <div className={`${W} relative grid gap-12 lg:grid-cols-12 lg:items-center`}>
        {CONFIG.fotos.sobre && (
          <div className="order-2 lg:order-1 lg:col-span-5">
            <div className="aspect-[4/5] overflow-hidden rounded-[18px] bg-petroleo">
              <Foto src={CONFIG.fotos.sobre} alt="Ana Paula S. Araujo sentada no chão ao lado de uma poltrona, sorrindo" w={1170} h={1614} posicao="55% 40%" />
            </div>
          </div>
        )}
        <div className={`order-1 lg:order-2 ${CONFIG.fotos.sobre ? 'lg:col-span-6 lg:col-start-7' : 'lg:col-span-8'}`}>
          <TituloSecao id="t-sobre" escuro linhas={[p.nome + ',', (p.titulo || '').toLowerCase()]} />
          <div className="mt-8 space-y-5 text-[1.08rem] leading-[1.7] text-[#D7E6E3]">
            {CONFIG.sobre.map((t) => <p key={t.slice(0, 20)}>{t}</p>)}
          </div>
          {(p.formacao || p.crefito) && (
            <dl className="mt-10 grid gap-6 border-t border-white/15 pt-6 sm:grid-cols-2">
              {p.formacao && (<div><dt className="font-display text-[0.85rem] tracking-[0.14em] text-limao">Formação</dt><dd className="mt-1 text-white">{p.formacao}</dd></div>)}
              {p.crefito && (<div><dt className="font-display text-[0.85rem] tracking-[0.14em] text-limao">Registro</dt><dd className="mt-1 text-white">{p.crefito}</dd></div>)}
            </dl>
          )}
        </div>
      </div>
    </section>
  )
}

function Horarios({ escuro = false }: { escuro?: boolean }) {
  if (CONFIG.horarios.length === 0) return null
  return (
    <div>
      <dl className="divide-y divide-petroleo/15 border-y border-petroleo/15">
        {CONFIG.horarios.map((h) => (
          <div key={h.dias} className="flex items-baseline justify-between gap-4 py-3">
            <dt className={escuro ? 'text-white' : 'text-tinta'}>{h.dias}</dt>
            <dd className={`num font-display ${h.faixa === 'Fechado' ? 'text-suave' : 'text-petroleo'}`}>{h.faixa}</dd>
          </div>
        ))}
      </dl>
      {CONFIG.avisoHorarios && <p className="mt-3 text-[0.9rem] text-suave">{CONFIG.avisoHorarios}</p>}
    </div>
  )
}

/* ---------- Onde e quando ---------- */
export function Onde() {
  if (!CONFIG.secoes.onde) return null
  const e = CONFIG.endereco
  return (
    <section id="onde" aria-labelledby="t-onde" className="bg-faixa py-20 lg:py-28">
      <div className={`${W} grid gap-12 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <TituloSecao id="t-onde" linhas={['Onde e quando']} />
          {CONFIG.fotos.local && (
            <div className="mt-10 aspect-[16/11] overflow-hidden rounded-[18px] bg-base">
              <Foto src={CONFIG.fotos.local} alt="Ana Paula sorrindo ao lado de um modelo anatômico da coluna" w={1170} h={1094} posicao="40% 40%" />
            </div>
          )}
        </div>
        <div className="lg:col-span-6 lg:col-start-7 lg:pt-3">
          <address className="not-italic">
            <p className="font-display text-[2rem] font-light leading-[1.12] tracking-[-0.02em] text-petroleo sm:text-[2.6rem]">{e.rua}</p>
            <p className="mt-2 text-[1.1rem] text-tinta">{e.bairro}, {e.cidade} - {e.uf}</p>
            <p className="num text-tinta/75">CEP {e.cep}</p>
          </address>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Botao href={e.mapsUrl} externo variante="cheio" ariaLabel="Como chegar (abre o Google Maps em nova aba)">Como chegar</Botao>
            <BotaoWa variante="linha" />
          </div>
          <h3 className="mt-12 font-display text-[1.25rem] text-petroleo">Horários</h3>
          <div className="mt-3"><Horarios /></div>
        </div>
      </div>
    </section>
  )
}

/* ---------- Como funciona: linha do tempo vertical com progresso ---------- */
export function ComoFunciona() {
  const ref = useRef<HTMLOListElement>(null)
  const reduz = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] })
  const escala = useTransform(scrollYProgress, [0, 1], [0, 1])
  if (!CONFIG.secoes.comoFunciona || CONFIG.etapas.length === 0) return null
  return (
    <section id="como-funciona" aria-labelledby="t-como" className="py-20 lg:py-32">
      <div className={`${W} grid gap-12 lg:grid-cols-12`}>
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-40">
            <TituloSecao id="t-como" linhas={['Como', 'funciona']} />
            <p className="mt-6 max-w-[20rem] text-tinta/80">As etapas variam conforme cada caso.</p>
          </div>
        </div>
        <ol ref={ref} className="relative lg:col-span-7 lg:col-start-6">
          <span aria-hidden="true" className="absolute bottom-8 left-[27px] top-8 w-px bg-petroleo/15" />
          <motion.span aria-hidden="true" style={{ scaleY: reduz ? 1 : escala }}
            className="absolute bottom-8 left-[27px] top-8 w-px origin-top bg-petroleo" />
          {CONFIG.etapas.map((et, i) => (
            <li key={et.titulo} className="relative grid grid-cols-[56px_1fr] gap-6 pb-12 last:pb-0 sm:gap-8">
              <span className="num relative z-[1] flex h-14 w-14 items-center justify-center rounded-full border border-petroleo/25 bg-base font-display text-[1.5rem] font-light text-petroleo">
                {i + 1}
              </span>
              <div className="pt-2.5">
                <h3 className="font-display text-[1.55rem] font-light leading-tight tracking-[-0.01em] text-petroleo sm:text-[1.9rem]">{et.titulo}</h3>
                <p className="mt-2 max-w-[30rem] text-tinta/80">{et.texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------- Dúvidas: acordeão acessível ---------- */
function ItemFaq({ p, r, aberto, onToggle }: { p: string; r: string; aberto: boolean; onToggle: () => void }) {
  const id = useId()
  return (
    <li className="border-b border-petroleo/15">
      <h3>
        <button type="button" aria-expanded={aberto} aria-controls={`${id}-r`} id={`${id}-b`} onClick={onToggle}
          className="flex min-h-[64px] w-full items-center justify-between gap-6 py-4 text-left font-display text-[1.15rem] text-tinta transition-colors hover:text-petroleo sm:text-[1.25rem]">
          <span>{p}</span>
          <span aria-hidden="true" className="relative h-4 w-4 shrink-0 text-petroleo">
            <span className="absolute left-0 top-1/2 h-px w-4 bg-current" />
            <span className={`absolute left-1/2 top-0 h-4 w-px bg-current transition-transform duration-300 ${aberto ? 'scale-y-0' : ''}`} />
          </span>
        </button>
      </h3>
      <div id={`${id}-r`} role="region" aria-labelledby={`${id}-b`}
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${aberto ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <div className={`overflow-hidden transition-[visibility] duration-300 ${aberto ? 'visible' : 'invisible'}`}>
          <p className="max-w-[38rem] pb-6 pr-8 text-tinta/80">{r}</p>
        </div>
      </div>
    </li>
  )
}

export function Duvidas() {
  const [aberto, setAberto] = useState<number | null>(0)
  if (!CONFIG.secoes.duvidas || CONFIG.faq.length === 0) return null
  return (
    <section id="duvidas" aria-labelledby="t-duvidas" className="border-t border-petroleo/10 py-20 lg:py-32">
      <div className={`${W} grid gap-12 lg:grid-cols-12`}>
        <div className="lg:col-span-4">
          <TituloSecao id="t-duvidas" linhas={['Dúvidas', 'frequentes']} />
          <p className="mt-6 max-w-[20rem] text-tinta/80">Não encontrou a sua pergunta? Escreva pelo WhatsApp.</p>
          <a href={waLink('Olá, Ana Paula! Vim pelo site e tenho uma dúvida.')} target="_blank" rel="noopener noreferrer"
            className="mt-4 inline-flex min-h-[48px] items-center gap-2 font-display text-petroleo underline decoration-limao decoration-2 underline-offset-[6px]">
            <IconeWa /> Perguntar pelo WhatsApp
          </a>
        </div>
        <ul className="border-t border-petroleo/15 lg:col-span-8">
          {CONFIG.faq.map((f, i) => (
            <ItemFaq key={f.p} p={f.p} r={f.r} aberto={aberto === i} onToggle={() => setAberto(aberto === i ? null : i)} />
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ---------- Contato: régua de quatro colunas ---------- */
export function Contato() {
  if (!CONFIG.secoes.contato) return null
  const e = CONFIG.endereco
  const col = 'border-t border-petroleo/20 pt-5'
  const rot = 'font-display text-[0.85rem] tracking-[0.14em] text-oliva'
  return (
    <section id="contato" aria-labelledby="t-contato" className="bg-faixa py-20 lg:py-28">
      <div className={W}>
        <TituloSecao id="t-contato" linhas={['Contato']} />
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div className={col}>
            <h3 className={rot}>WhatsApp</h3>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="num mt-2 block min-h-[48px] font-display text-[1.6rem] font-light text-petroleo underline-offset-4 hover:underline">{CONFIG.whatsappExibicao}</a>
            <p className="text-[0.95rem] text-tinta/75">Agendamento e dúvidas.</p>
          </div>
          {CONFIG.instagram.url && (
            <div className={col}>
              <h3 className={rot}>Instagram</h3>
              <a href={CONFIG.instagram.url} target="_blank" rel="noopener noreferrer" className="mt-2 block min-h-[48px] break-all font-display text-[1.15rem] text-petroleo underline-offset-4 hover:underline">{CONFIG.instagram.usuario}</a>
            </div>
          )}
          <div className={col}>
            <h3 className={rot}>Endereço</h3>
            <address className="mt-2 not-italic text-tinta">{e.rua}<br />{e.bairro}, {e.cidade} - {e.uf}<br /><span className="num">{e.cep}</span></address>
            <a href={e.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-[48px] items-center font-display text-petroleo underline decoration-limao decoration-2 underline-offset-[6px]">Como chegar</a>
          </div>
          <div className={col}>
            <h3 className={rot}>Horários</h3>
            <div className="mt-2"><Horarios /></div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- CTA final ---------- */
export function CtaFinal() {
  if (!CONFIG.secoes.ctaFinal) return null
  return (
    <section aria-labelledby="t-cta" className="on-dark relative overflow-hidden bg-petroleo py-24 lg:py-36">
      <ArcoFundo className="inset-x-0 bottom-0 h-[85%] w-full" cor="#2A6A80" />
      <div className={`${W} relative`}>
        <h2 id="t-cta" className="max-w-[14ch] font-display text-[2.8rem] font-light leading-[1.02] tracking-[-0.03em] text-white sm:text-6xl lg:text-[5rem]">
          O primeiro passo é uma conversa.
        </h2>
        <span aria-hidden="true" className="mt-8 block h-4 w-4 rounded-full bg-limao" />
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <BotaoWa variante="claro" />
          {CONFIG.secoes.agendar && <Botao href="#agendar" variante="linhaClara">Solicitar agendamento</Botao>}
          {CONFIG.instagram.url && <Botao href={CONFIG.instagram.url} externo variante="linhaClara" ariaLabel="Ver no Instagram (abre em nova aba)">Ver no Instagram</Botao>}
        </div>
      </div>
    </section>
  )
}

/* ---------- Rodapé ---------- */
export function Rodape() {
  return (
    <footer className="on-dark bg-petroleo-fundo pb-28 pt-16 text-nevoa lg:pb-14">
      <div className={`${W} grid gap-10 lg:grid-cols-12`}>
        <div className="lg:col-span-4"><Marca claro /></div>
        <div className="text-[0.98rem] lg:col-span-4">
          <p>{enderecoLinha()}</p>
          <p className="mt-3"><a className="underline-offset-4 hover:text-white hover:underline" href={waLink()} target="_blank" rel="noopener noreferrer">WhatsApp {CONFIG.whatsappExibicao}</a></p>
          {CONFIG.instagram.url && <p className="mt-1"><a className="underline-offset-4 hover:text-white hover:underline" href={CONFIG.instagram.url} target="_blank" rel="noopener noreferrer">Instagram {CONFIG.instagram.usuario}</a></p>}
          <p className="mt-1"><a className="underline-offset-4 hover:text-white hover:underline" href="/privacidade.html">Privacidade</a></p>
        </div>
        <p className="text-[0.9rem] leading-relaxed lg:col-span-4">
          Conteúdo informativo, sem finalidade de diagnóstico. A indicação de cada atendimento depende de avaliação profissional.
        </p>
      </div>
      <div className={`${W} mt-12 flex items-center gap-3 border-t border-white/10 pt-6 text-[0.85rem]`}>
        <Simbolo size={18} /> <span>{CONFIG.profissional.nome} · {CONFIG.profissional.titulo}</span>
      </div>
    </footer>
  )
}
