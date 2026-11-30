import { useEffect, useRef, useState } from 'react'
import { scroll } from 'motion'
import { CONFIG, enderecoCompleto, horaCurta, waLink } from '../config'
import type { Foto } from '../config'
import { SectionTitle, WaButton } from '../components/ui'
import { Mark, Wordmark } from '../components/Brand'

function Img({ f, sizes, className = '' }: { f: Foto; sizes: string; className?: string }) {
  return (
    <img
      className={className}
      src={f.src}
      srcSet={`${f.src640} 640w, ${f.src} ${f.largura}w`}
      sizes={sizes}
      width={f.largura}
      height={f.altura}
      alt={f.alt}
      loading="lazy"
      decoding="async"
      style={f.posicao ? { objectPosition: f.posicao } : undefined}
    />
  )
}

/* ---------- Atuação: índice editorial com título fixo lateral ---------- */
export function Atuacao() {
  if (!CONFIG.areas.length) return null
  return (
    <section id="atuacao" className="sec sec--bone" aria-labelledby="atuacao-t">
      <div className="wrap split">
        <div className="split__aside">
          <SectionTitle id="atuacao-t" rotulo="Atuação" linhas={['Três frentes,', 'um endereço.']} />
        </div>
        <div className="split__main">
          <ol className="index">
            {CONFIG.areas.map((a, i) => (
              <li key={a.chave} className="index__row">
                <span className="index__n" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="index__name">{a.nome}</h3>
                <p className="index__text">{a.texto}</p>
                <a className="index__link" href={waLink(CONFIG.mensagens.area(a.chave))} target="_blank" rel="noopener noreferrer">
                  Perguntar sobre {a.nome.toLowerCase()}
                </a>
              </li>
            ))}
          </ol>
          <div className="index__foot">
            <p>A indicação depende de avaliação individual.</p>
            <WaButton variant="solid" />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- Médico ---------- */
export function Medico() {
  const p = CONFIG.profissional
  if (!p.nome) return null
  return (
    <section id="medico" className="sec sec--ink medico" aria-labelledby="medico-t">
      <div className="wrap">
        <p className="label">Corpo clínico</p>
        <div className="medico__grid">
          <h2 id="medico-t" className="medico__name">
            {p.nome}
          </h2>
          <div className="medico__info">
            <p className="medico__cred">
              {p.titulo} <span aria-hidden="true">/</span> {p.crm} <span aria-hidden="true">/</span> {p.rqe}
            </p>
            {p.areaDeAtuacao && (
              <dl className="medico__area">
                <dt className="label">Área de atuação</dt>
                <dd>{p.areaDeAtuacao}</dd>
              </dl>
            )}
            <p className="medico__text">
              Atende na Clínica Atlética, com foco em trauma do esporte e cirurgia do joelho. A conduta de cada caso é
              definida depois da avaliação.
            </p>
          </div>
          {p.foto && <img className="medico__foto" src={p.foto} alt={`Retrato de ${p.nome}`} width={600} height={750} loading="lazy" />}
        </div>
      </div>
    </section>
  )
}

/* ---------- A clínica ---------- */
export function Clinica() {
  const galeria = CONFIG.fotos.galeria
  const estrutura = CONFIG.areasDaEstrutura.filter((a) => a.confirmado)
  const e = CONFIG.endereco
  return (
    <section id="clinica" className="sec sec--dark cobogo-bg" aria-labelledby="clinica-t">
      <div className="wrap">
        <SectionTitle id="clinica-t" rotulo="A clínica" linhas={['Jardim Santarém,', 'número 197.']} />

        {galeria.length > 0 && (
          <div className={`gallery gallery--${Math.min(galeria.length, 4)}`}>
            {galeria.map((f, i) => (
              <figure key={f.src} className={`gallery__item gallery__item--${i + 1}`}>
                <Img f={f} sizes={i === 0 ? '(min-width: 900px) 34vw, 100vw' : '(min-width: 900px) 32vw, 100vw'} />
              </figure>
            ))}
          </div>
        )}

        <div className="clinica__info">
          <div>
            <h3 className="label">Endereço</h3>
            <address>
              {e.rua}
              <br />
              {e.bairro}
              <br />
              {e.cidade} - {e.uf}, {e.cep}
            </address>
            <a className="btn btn--light" href={e.mapsUrl} target="_blank" rel="noopener noreferrer">
              <span>Como chegar</span>
            </a>
          </div>
          <div>
            <h3 className="label">Horário de funcionamento</h3>
            <Horarios />
          </div>
          <div className="clinica__cta">
            <WaButton variant="line" />
          </div>
        </div>

        {estrutura.length > 0 && (
          <div className="estrutura">
            <h3 className="estrutura__t">A clínica reúne profissionais de áreas como</h3>
            <ul>
              {estrutura.map((a) => (
                <li key={a.nome}>{a.nome}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  )
}

export function Horarios({ notas = true }: { notas?: boolean }) {
  return (
    <>
      <dl className="horarios">
        {CONFIG.horarios.map((h) => (
          <div key={h.rotulo}>
            <dt>{h.rotulo}</dt>
            <dd>
              {horaCurta(h.abre)} às {horaCurta(h.fecha)}
            </dd>
          </div>
        ))}
      </dl>
      {notas && (
        <p className="small muted">
          Horários podem variar em feriados. O horário de cada profissional é confirmado pelo WhatsApp.
        </p>
      )}
    </>
  )
}

/* ---------- Como funciona: linha do tempo vertical com progresso ---------- */
const ETAPAS = [
  { t: 'Contato pelo WhatsApp', d: 'Você conta o que procura e combina o primeiro horário.' },
  { t: 'Avaliação', d: 'Na consulta, o profissional escuta, examina e, se for preciso, pede exames.' },
  { t: 'Plano explicado com clareza', d: 'Você entende cada etapa proposta e tira as suas dúvidas antes de começar.' },
  { t: 'Acompanhamento', d: 'Os retornos são marcados conforme a evolução de cada caso.' },
]

export function ComoFunciona() {
  const ref = useRef<HTMLOListElement>(null)
  const fill = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const el = ref.current
    const f = fill.current
    if (!el || !f) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    f.style.transform = 'scaleY(0)'
    // linha de progresso: só transform, ligada à rolagem
    return scroll((p: number) => (f.style.transform = `scaleY(${p})`), { target: el, offset: ['start 75%', 'end 60%'] })
  }, [])
  return (
    <section id="como-funciona" className="sec sec--bone" aria-labelledby="como-t">
      <div className="wrap split">
        <div className="split__aside">
          <SectionTitle id="como-t" rotulo="Como funciona" linhas={['Do primeiro', 'contato ao', 'acompanhamento.']} />
          <p className="muted split__note">As etapas variam conforme cada caso.</p>
        </div>
        <ol ref={ref} className="timeline split__main">
          <span className="timeline__track" aria-hidden="true">
            <span ref={fill} className="timeline__fill" />
          </span>
          {ETAPAS.map((s, i) => (
            <li key={s.t} className="timeline__step">
              <span className="timeline__n" aria-hidden="true">
                {i + 1}
              </span>
              <div>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------- Dúvidas ---------- */
const hor = CONFIG.horarios.map((h) => `${h.rotulo.toLowerCase()}, das ${horaCurta(h.abre)} às ${horaCurta(h.fecha)}`).join('; ')
const FAQ = [
  {
    q: 'O que é ortopedia?',
    a: 'É a área da medicina dedicada ao sistema musculoesquelético: ossos, articulações, músculos, ligamentos e tendões. Inclui avaliação clínica, exames e, quando indicado, cirurgia.',
  },
  {
    q: 'O que é reabilitação?',
    a: 'É o acompanhamento que ajuda a recuperar movimento, força e função depois de uma lesão ou de uma cirurgia. O plano é definido pelos profissionais depois de uma avaliação.',
  },
  {
    q: 'O que é medicina esportiva, em termos gerais?',
    a: 'É o campo que olha para a saúde de quem pratica atividade física e esporte, do amador ao competitivo: avaliação de lesões, orientação para a prática e retorno ao treino.',
  },
  {
    q: 'Preciso de pedido médico para a reabilitação?',
    a: 'Depende do tipo de atendimento. Isso é combinado com a clínica pelo WhatsApp, antes do primeiro horário.',
  },
  {
    q: 'Vocês atendem por convênio?',
    a: 'Formas de atendimento e de pagamento são combinadas com a clínica pelo WhatsApp.',
  },
  {
    q: 'O que levar na primeira consulta?',
    a: 'Se você tiver exames, laudos ou relatórios ligados ao motivo da consulta, leve-os. Outras orientações são passadas no agendamento.',
  },
  { q: 'Quais são os horários?', a: `A clínica funciona ${hor}. Os horários podem variar em feriados, e o horário de cada profissional é confirmado pelo WhatsApp.` },
  { q: 'Onde fica a clínica?', a: `${enderecoCompleto()}. O botão "Como chegar" abre a rota no Google Maps.` },
  {
    q: 'Como agendar?',
    a: `Pelo WhatsApp ${CONFIG.whatsappExibicao}, pelo telefone ${CONFIG.telefone} ou pelo formulário desta página, que monta a mensagem e abre o WhatsApp para você enviar.`,
  },
  {
    q: 'O site atende urgências?',
    a: 'Não. O agendamento pelo site não é um serviço de urgência. Em uma emergência, procure um pronto-atendimento ou ligue 192.',
  },
]

export function Duvidas() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="duvidas" className="sec sec--paper" aria-labelledby="duvidas-t">
      <div className="wrap faq-wrap">
        <SectionTitle id="duvidas-t" rotulo="Dúvidas frequentes" linhas={['Antes de', 'marcar.']} />
        <div className="faq">
          {FAQ.map((f, i) => {
            const isOpen = open === i
            return (
              <div key={f.q} className={`faq__item ${isOpen ? 'is-open' : ''}`}>
                <h3>
                  <button
                    id={`faq-b-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-p-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                  >
                    <span>{f.q}</span>
                    <span className="faq__sign" aria-hidden="true" />
                  </button>
                </h3>
                <div id={`faq-p-${i}`} role="region" aria-labelledby={`faq-b-${i}`} className="faq__panel" hidden={!isOpen}>
                  <p>{f.a}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ---------- Para profissionais ---------- */
export function Profissionais() {
  const f = CONFIG.fotos.galeria[3]
  return (
    <section id="profissionais" className="sec sec--bone profis" aria-labelledby="profis-t">
      <div className="wrap profis__grid">
        {f && (
          <figure className="profis__img">
            <Img f={f} sizes="(min-width: 900px) 40vw, 100vw" />
          </figure>
        )}
        <div className="profis__text">
          <p className="label">Para profissionais de saúde</p>
          <h2 id="profis-t" className="h2-sm">
            Salas equipadas e ambiente confortável para atendimentos.
          </h2>
          <p>
            Se você é profissional de saúde e procura um espaço para atender em São João da Boa Vista, venha conhecer a
            estrutura da clínica. As condições são conversadas diretamente com a equipe.
          </p>
          <WaButton variant="line" msg={CONFIG.mensagens.profissionais}>
            Quero conhecer o espaço
          </WaButton>
        </div>
      </div>
    </section>
  )
}

/* ---------- Contato ---------- */
export function Contato() {
  const e = CONFIG.endereco
  return (
    <section id="contato" className="sec sec--ink" aria-labelledby="contato-t">
      <div className="wrap contato">
        <SectionTitle id="contato-t" rotulo="Contato" linhas={['Fale com', 'a clínica.']} />
        <div className="contato__cols">
          <div>
            <h3 className="label">WhatsApp</h3>
            <a className="contato__big" href={waLink()} target="_blank" rel="noopener noreferrer">
              {CONFIG.whatsappExibicao}
            </a>
            {CONFIG.telefone && (
              <>
                <h3 className="label">Telefone</h3>
                <a className="contato__mid" href={`tel:${CONFIG.telefoneLink}`}>
                  {CONFIG.telefone}
                </a>
              </>
            )}
            {CONFIG.email && (
              <>
                <h3 className="label">E-mail</h3>
                <a className="contato__mid" href={`mailto:${CONFIG.email}`}>
                  {CONFIG.email}
                </a>
              </>
            )}
            {CONFIG.instagram.url && (
              <>
                <h3 className="label">Instagram</h3>
                <a className="contato__mid" href={CONFIG.instagram.url} target="_blank" rel="noopener noreferrer">
                  {CONFIG.instagram.usuario}
                </a>
              </>
            )}
          </div>
          <div>
            <h3 className="label">Endereço</h3>
            <address className="contato__addr">
              {e.rua}, {e.bairro}
              <br />
              {e.cidade} - {e.uf}, {e.cep}
            </address>
            <a className="btn btn--light" href={e.mapsUrl} target="_blank" rel="noopener noreferrer">
              <span>Como chegar</span>
            </a>
            <h3 className="label contato__h">Horários</h3>
            <Horarios />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- CTA final ---------- */
export function CtaFinal() {
  const f = CONFIG.fotos.galeria[1]
  return (
    <section className="cta" aria-labelledby="cta-t">
      {f && (
        <div className="cta__photo" aria-hidden="true">
          <img src={f.src} srcSet={`${f.src640} 640w, ${f.src} 1170w`} sizes="60vw" width={f.largura} height={f.altura} alt="" loading="lazy" />
        </div>
      )}
      <Mark className="cta__mark" />
      <div className="wrap cta__in">
        <SectionTitle id="cta-t" linhas={['O primeiro passo', 'é uma conversa.']} />
        <div className="hero__actions">
          <WaButton />
          {CONFIG.instagram.url && (
            <a className="btn btn--line" href={CONFIG.instagram.url} target="_blank" rel="noopener noreferrer">
              <span>Ver no Instagram</span>
            </a>
          )}
        </div>
      </div>
    </section>
  )
}

/* ---------- Rodapé ---------- */
export function Footer() {
  const p = CONFIG.profissional
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__top">
          <Wordmark descritor className="footer__wm" />
          <div className="footer__cols">
            <div>
              <p className="footer__strong">
                <span className="nowrap">{p.nome}</span> · <span className="nowrap">{p.crm}</span> ·{' '}
                <span className="nowrap">{p.rqe}</span>
              </p>
              <address>{enderecoCompleto()}</address>
            </div>
            <ul className="footer__links">
              <li>
                <a href={waLink()} target="_blank" rel="noopener noreferrer">
                  WhatsApp {CONFIG.whatsappExibicao}
                </a>
              </li>
              <li>
                <a href={`tel:${CONFIG.telefoneLink}`}>Telefone {CONFIG.telefone}</a>
              </li>
              {CONFIG.email && (
                <li>
                  <a href={`mailto:${CONFIG.email}`}>{CONFIG.email}</a>
                </li>
              )}
              <li>
                <a href={CONFIG.instagram.url} target="_blank" rel="noopener noreferrer">
                  Instagram {CONFIG.instagram.usuario}
                </a>
              </li>
              <li>
                <a href="/privacidade.html">Privacidade</a>
              </li>
            </ul>
          </div>
        </div>
        <p className="footer__legal">
          Conteúdo informativo, sem finalidade de diagnóstico. A indicação de cada atendimento depende de avaliação
          profissional.
        </p>
      </div>
    </footer>
  )
}
