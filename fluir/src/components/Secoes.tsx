import { useId, useState } from 'react'
import { CONFIG, enderecoLinha } from '../config'
import { BotaoWhatsapp, Imagem, TituloSecao } from '../lib/ui'

const container = 'mx-auto max-w-[78rem] px-4 sm:px-6'
const e = CONFIG.endereco

export function Atendimento() {
  const itens = CONFIG.atendimentos
  if (!itens.length) return null
  return (
    <section id="atendimento" aria-labelledby="t-atendimento" className="claro bg-marfim py-20 md:py-32">
      <div className={container}>
        <div className="grid gap-6 md:grid-cols-12">
          <TituloSecao id="t-atendimento" linhas={['O que você', 'encontra na Fluir.']} className="md:col-span-7" />
          <p className="self-end text-cinza md:col-span-4 md:col-start-9">
            Os dois atendimentos acontecem no mesmo endereço. Cada pessoa começa por uma avaliação.
          </p>
        </div>

        <ul className="mt-14 border-t border-tinta/80 md:mt-20">
          {itens.map((a) => (
            <li key={a.nome} className="grid gap-3 border-b border-fio py-8 md:grid-cols-12 md:items-baseline md:gap-8 md:py-12">
              <h3 className="text-[clamp(3rem,2rem+5vw,6.5rem)] leading-[.95] tracking-[-.02em] text-tinta md:col-span-7">{a.nome}</h3>
              <p className="max-w-[26rem] text-[1.125rem] md:col-span-5">{a.texto}</p>
            </li>
          ))}
          <li className="grid gap-3 border-b border-fio py-8 md:grid-cols-12 md:items-baseline md:gap-8 md:py-10">
            <div className="md:col-span-7">
              <p className="rotulo text-ouro-texto">Primeiro passo</p>
              <h3 className="mt-2 text-[clamp(1.9rem,1.4rem+2vw,2.75rem)] leading-tight text-tinta">{CONFIG.primeiroPasso.nome}</h3>
            </div>
            <p className="max-w-[26rem] text-[1.125rem] md:col-span-5">{CONFIG.primeiroPasso.texto}</p>
          </li>
        </ul>

        <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-[1.5rem] leading-snug">A indicação depende de avaliação individual.</p>
          <BotaoWhatsapp className="btn-verde" />
        </div>
      </div>
    </section>
  )
}

export function Espaco() {
  const f = CONFIG.fotos
  return (
    <section id="espaco" aria-labelledby="t-espaco" className="claro relative overflow-hidden bg-areia py-20 md:py-32">
      {/* elipse em tom sobre tom: só textura */}
      <svg className="pointer-events-none absolute -right-[30%] top-[8%] h-[80%] w-[110%] md:-right-[12%] md:w-[80%]" viewBox="0 0 800 500" preserveAspectRatio="none" aria-hidden="true">
        <ellipse cx="400" cy="250" rx="392" ry="236" transform="rotate(-8 400 250)" fill="none" stroke="#DCCFB6" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className={`${container} relative grid gap-12 md:grid-cols-12`}>
        <div className="md:col-span-5">
          <div className="md:sticky md:top-32">
            <TituloSecao id="t-espaco" linhas={['Pilates e fisioterapia', 'no mesmo endereço.']} />
            <p className="mt-8 max-w-[24rem] text-[1.125rem]">
              {e.edificio}, {e.complemento}. {e.rua.replace('R. ', 'Rua ')}, {e.bairro}, {e.cidade}.
            </p>
            {CONFIG.profissionais.length > 0 && (
              <ul className="mt-8 space-y-2">
                {CONFIG.profissionais.map((p) => (
                  <li key={p.nome}><strong className="font-semibold">{p.nome}</strong>{p.registro && <span className="text-cinza">, {p.registro}</span>}</li>
                ))}
              </ul>
            )}
            {CONFIG.foto && <img src={CONFIG.foto} alt="Profissional da Fluir" className="mt-8 w-48 rounded-[16px]" loading="lazy" />}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 md:col-span-7 md:gap-6">
          <figure className="col-span-2 sm:col-span-1">
            <Imagem foto={f.sala} sizes="(min-width: 768px) 30vw, 100vw" className="aspect-[3/4] w-full rounded-[16px] object-cover" />
            <figcaption className="mt-3 text-[.875rem] text-cinza">{f.sala.legenda}</figcaption>
          </figure>
          <figure className="col-span-2 sm:col-span-1 sm:mt-28">
            <Imagem foto={f.recepcao} sizes="(min-width: 768px) 30vw, 100vw" className="aspect-[3/4] w-full rounded-[16px] object-cover" />
            <figcaption className="mt-3 text-[.875rem] text-cinza">{f.recepcao.legenda}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}

export function Horarios({ tom = 'escuro' }: { tom?: 'claro' | 'escuro' }) {
  const fio = tom === 'escuro' ? 'border-white/15' : 'border-fio'
  const suave = tom === 'escuro' ? 'text-[#B9B2A5]' : 'text-cinza'
  return (
    <div>
      <dl className={`border-t ${fio}`}>
        {CONFIG.horarios.map((h) => (
          <div key={h.dias} className={`flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b ${fio} py-4`}>
            <dt>{h.dias}</dt>
            <dd className={`tabular-nums ${h.faixas.length ? '' : suave}`}>{h.faixas.length ? h.faixas.join(' e ') : 'Fechado'}</dd>
          </div>
        ))}
      </dl>
      <p className={`mt-3 text-[.875rem] ${suave}`}>{CONFIG.avisoHorarios}</p>
    </div>
  )
}

export function OndeQuando() {
  const f = CONFIG.fotos.fachada
  return (
    <section id="onde" aria-labelledby="t-onde" className="escuro bg-carvao py-20 text-marfim md:py-32">
      <div className={`${container} grid gap-14 lg:grid-cols-12`}>
        <div className="lg:col-span-6">
          <TituloSecao id="t-onde" tom="escuro" linhas={['Na Arcádia,', 'no número 173.']} />
          <figure className="mt-12">
            <Imagem foto={f} sizes="(min-width: 1024px) 560px, 100vw" className="aspect-[12/11] w-full rounded-[16px] object-cover" />
            <figcaption className="mt-3 text-[.875rem] text-[#B9B2A5]">Procure o letreiro preto com o nome em dourado. A Fluir fica na {e.complemento}.</figcaption>
          </figure>
        </div>
        <div className="lg:col-span-5 lg:col-start-8 lg:pt-40">
          <h3 className="rotulo text-ouro">Endereço</h3>
          <address className="mt-4 font-display text-[1.75rem] not-italic leading-snug">
            {e.rua}, {e.complemento}<br />
            {e.edificio}<br />
            {e.bairro}, {e.cidade} - {e.uf}<br />
            <span className="font-sans text-[1rem] text-[#B9B2A5]">CEP {e.cep}</span>
          </address>
          <a className="btn btn-fio-claro mt-7" href={e.maps} target="_blank" rel="noopener noreferrer">
            Como chegar<span className="sr-only"> (abre o Google Maps em nova aba)</span>
          </a>
          <h3 className="rotulo mt-14 text-ouro">Horários</h3>
          <div className="mt-4"><Horarios /></div>
          <div className="mt-9"><BotaoWhatsapp /></div>
        </div>
      </div>
    </section>
  )
}

const etapas = [
  { t: 'Contato pelo WhatsApp', d: 'Você manda uma mensagem e a equipe combina com você o dia e o horário da avaliação.' },
  { t: 'Avaliação individual', d: 'Uma conversa sobre a sua rotina e o que você busca, e uma avaliação do movimento.' },
  { t: 'Plano explicado com clareza', d: 'Você entende o que foi indicado para o seu caso, com que frequência e por quê.' },
  { t: 'Acompanhamento', d: 'As sessões seguem o plano combinado, que é revisto ao longo do caminho.' },
]

export function ComoFunciona() {
  return (
    <section id="como-funciona" aria-labelledby="t-como" className="claro bg-marfim py-20 md:py-32">
      <div className={`${container} grid gap-12 md:grid-cols-12`}>
        <div className="md:col-span-6">
          <div className="md:sticky md:top-32">
            <TituloSecao id="t-como" linhas={['Do primeiro contato', 'ao acompanhamento.']} />
            <p className="mt-8 max-w-[22rem] text-cinza">As etapas variam conforme cada caso.</p>
          </div>
        </div>
        <ol className="relative md:col-span-6 md:col-start-7 md:pt-4">
          <span aria-hidden="true" className="absolute bottom-6 left-[1.45rem] top-6 w-px bg-fio md:left-[2.1rem]" />
          {etapas.map((et, i) => (
            <li key={et.t} className="relative grid grid-cols-[3rem_1fr] gap-5 pb-12 last:pb-0 md:grid-cols-[4.25rem_1fr] md:gap-8 md:pb-16">
              <span aria-hidden="true" className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-ouro bg-marfim font-display text-[1.6rem] text-ouro-texto md:h-[4.25rem] md:w-[4.25rem] md:text-[2.1rem]">
                {i + 1}
              </span>
              <div className="pt-1.5 md:pt-3">
                <h3 className="text-[1.75rem] leading-tight md:text-[2.1rem]"><span className="sr-only">Etapa {i + 1}: </span>{et.t}</h3>
                <p className="mt-2 max-w-[30rem]">{et.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

const perguntas = [
  { p: 'O que é Pilates, em termos gerais?', r: 'É um método de exercícios que trabalha controle do movimento, respiração e postura, em aparelhos próprios e no solo. O que cada pessoa faz é definido a partir da avaliação.' },
  { p: 'O que é fisioterapia?', r: 'É a área da saúde que avalia o movimento e acompanha processos de reabilitação. Na Fluir, todo atendimento de fisioterapia começa por uma avaliação individual.' },
  { p: 'Preciso de indicação médica?', r: 'Para pedir um horário, não. Se você tiver pedido médico ou exames, leve no dia da avaliação. O que mais for necessário para o seu caso é combinado nessa conversa.' },
  { p: 'Como é a primeira avaliação?', r: 'É uma conversa sobre a sua rotina, o seu histórico e o que você busca, seguida de uma avaliação do movimento. Ao final, você recebe uma explicação do que é indicado e dos próximos passos.' },
  { p: 'Pilates e fisioterapia são feitos no mesmo lugar?', r: `Sim. Os dois atendimentos acontecem no mesmo endereço, na ${e.complemento} do ${e.edificio}.` },
  { p: 'Onde fica a Fluir?', r: `${enderecoLinha()}. O botão “Como chegar” abre a localização no Google Maps.` },
  { p: 'Quais são os horários?', r: 'Segunda a quinta, das 06h às 12h e das 14h às 20h. Sexta, das 06h às 12h. Sábado e domingo, fechado. Horários podem variar em feriados.' },
  { p: 'Que roupa devo usar?', r: 'Uma roupa confortável, que permita se movimentar com facilidade. Outros detalhes são combinados na avaliação.' },
  { p: 'Como faço para agendar?', r: 'Pelo WhatsApp, ou pelo formulário “Solicitar agendamento” desta página, que abre o WhatsApp com a sua mensagem pronta. A equipe confirma o dia e o horário pela conversa.' },
  { p: 'Quanto custa?', r: 'Valores e formas de atendimento são informados diretamente pelo WhatsApp.' },
]

function ItemFaq({ p, r }: { p: string; r: string }) {
  const [aberto, setAberto] = useState(false)
  const id = useId()
  return (
    <li className="border-b border-fio">
      <h3 className="font-sans text-[1.0625rem]">
        <button type="button" className="flex min-h-14 w-full items-center justify-between gap-6 py-5 text-left font-semibold" aria-expanded={aberto} aria-controls={`${id}-r`} id={`${id}-p`} onClick={() => setAberto((a) => !a)}>
          <span>{p}</span>
          <svg className="faq-sinal size-4 shrink-0 text-ouro-texto" viewBox="0 0 16 16" aria-hidden="true" stroke="currentColor" strokeWidth="1.4"><path d="M8 1v14M1 8h14" /></svg>
        </button>
      </h3>
      <div id={`${id}-r`} role="region" aria-labelledby={`${id}-p`} className="faq-corpo" data-aberto={aberto} inert={!aberto}>
        <div><p className="max-w-[38rem] pb-6 pr-8 text-cinza">{r}</p></div>
      </div>
    </li>
  )
}

export function Duvidas() {
  return (
    <section id="duvidas" aria-labelledby="t-duvidas" className="claro bg-areia py-20 md:py-32">
      <div className={`${container} grid gap-12 md:grid-cols-12`}>
        <div className="md:col-span-4">
          <div className="md:sticky md:top-32">
            <TituloSecao id="t-duvidas" linhas={['Dúvidas', 'frequentes']} />
            <p className="mt-8 max-w-[20rem] text-cinza">Conteúdo informativo. O que depende do seu caso é combinado na avaliação.</p>
          </div>
        </div>
        <ul className="border-t border-tinta/80 md:col-span-7 md:col-start-6">
          {perguntas.map((q) => <ItemFaq key={q.p} {...q} />)}
        </ul>
      </div>
    </section>
  )
}

export function Contato() {
  const linhas = [
    { rotulo: 'WhatsApp', valor: CONFIG.whatsappExibicao, href: `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(CONFIG.mensagemWhatsapp)}`, extra: 'abre o WhatsApp em nova aba' },
    { rotulo: 'Instagram', valor: CONFIG.instagram.usuario, href: CONFIG.instagram.url, extra: 'abre o Instagram em nova aba' },
    { rotulo: 'E-mail', valor: CONFIG.email, href: `mailto:${CONFIG.email}`, extra: '' },
    { rotulo: 'Endereço', valor: `${e.rua}, ${e.complemento}, ${e.bairro}, ${e.cidade}`, href: e.maps, extra: 'abre o Google Maps em nova aba' },
  ].filter((l) => l.valor)
  return (
    <section id="contato" aria-labelledby="t-contato" className="claro bg-marfim py-20 md:py-28">
      <div className={`${container} grid gap-12 md:grid-cols-12`}>
        <TituloSecao id="t-contato" linhas={['Fale com', 'a Fluir.']} className="md:col-span-4" />
        <div className="md:col-span-7 md:col-start-6">
          <ul className="border-t border-tinta/80">
            {linhas.map((l) => (
              <li key={l.rotulo} className="grid gap-1 border-b border-fio py-5 sm:grid-cols-[9rem_1fr] sm:items-baseline">
                <span className="rotulo text-ouro-texto">{l.rotulo}</span>
                <a className="link w-fit text-[1.125rem] !text-tinta" href={l.href} target={l.href.startsWith('mailto') ? undefined : '_blank'} rel="noopener noreferrer">
                  {l.valor}{l.extra && <span className="sr-only"> ({l.extra})</span>}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-10"><Horarios tom="claro" /></div>
        </div>
      </div>
    </section>
  )
}
