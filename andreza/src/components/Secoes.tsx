import { useId, useState } from 'react'
import { CONFIG, enderecoLinha, linkWhatsapp, nomeProfissional } from '../config'
import { Caduceu, MarcaTipografica } from './Marca'
import { BotaoLink, BotaoWhatsapp } from './Botoes'
import { TituloSecao } from './Titulo'

/* ---------- Atendimento ---------- */
export function Atendimento() {
  const extras = CONFIG.servicosAdicionais.filter(Boolean)
  return (
    <section id="atendimento" className="secao" aria-labelledby="h-atendimento">
      <div className="envelope lateral">
        <div className="lateral__fixo">
          <TituloSecao id="h-atendimento" linhas={['Atendimento']} />
        </div>
        <div className="lateral__conteudo">
          <article className="verbete">
            <h3 className="verbete__termo">Fisioterapia</h3>
            <p className="verbete__def">
              Área da saúde que estuda o movimento humano e trabalha a função do corpo nas atividades do dia a dia.
            </p>
          </article>
          <article className="verbete">
            <h3 className="verbete__termo verbete__termo--menor">Avaliação individual</h3>
            <p className="verbete__def">
              É o primeiro passo. Uma conversa sobre a sua rotina e o seu histórico, seguida de avaliação, para
              entender o seu momento e combinar com você os próximos passos.
            </p>
          </article>
          {extras.length > 0 && (
            <ul className="lista-nomes" aria-label="Outros atendimentos">
              {extras.map((s) => <li key={s}>{s}</li>)}
            </ul>
          )}
          <div className="fecho">
            <p>A indicação depende de avaliação individual.</p>
            <BotaoWhatsapp />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- Quem atende ---------- */
export function QuemAtende() {
  const p = CONFIG.profissional
  if (!p.nome || !p.foto.src480) return null
  return (
    <section id="quem-atende" className="secao secao--quem" aria-labelledby="h-quem">
      <div className="envelope quem">
        <figure className="quem__foto">
          <picture>
            <source type="image/webp" srcSet={`${p.foto.src480}.webp 480w, ${p.foto.src800}.webp 800w`} sizes="(min-width: 900px) 420px, 88vw" />
            <img
              src={`${p.foto.src800}.jpg`}
              srcSet={`${p.foto.src480}.jpg 480w, ${p.foto.src800}.jpg 800w`}
              sizes="(min-width: 900px) 420px, 88vw"
              width={800} height={1000} loading="lazy" decoding="async"
              alt={p.foto.alt}
            />
          </picture>
          <span className="quem__fio" aria-hidden="true" />
        </figure>
        <div className="quem__texto">
          <TituloSecao id="h-quem" rotulo="Quem atende" linhas={[nomeProfissional()]} />
          {p.crefito && <p className="quem__registro">{p.crefito}</p>}
          <p className="paragrafo">
            A clínica leva o nome de Andreza Poveda, que recebe cada pessoa com hora marcada, na Vila Conrado, em
            São João da Boa Vista.
          </p>
          <p className="paragrafo paragrafo--suave">
            O atendimento começa sempre por uma conversa e uma avaliação individual.
          </p>
        </div>
      </div>
    </section>
  )
}

/* ---------- A clínica ---------- */
function Horarios({ claro }: { claro?: boolean }) {
  return (
    <div className={`horarios ${claro ? 'horarios--claro' : ''}`}>
      <dl>
        {CONFIG.horarios.resumo.map((h) => (
          <div key={h.dias} className="horarios__linha">
            <dt>{h.dias}</dt>
            <dd>{h.horas}</dd>
          </div>
        ))}
      </dl>
      {CONFIG.horarios.aviso && <p className="horarios__aviso">{CONFIG.horarios.aviso}</p>}
    </div>
  )
}

export function Clinica() {
  const e = CONFIG.endereco
  return (
    <section id="clinica" className="secao secao--escura" aria-labelledby="h-clinica">
      <Caduceu variante="traco" className="textura-caduceu" espessura={0.6} />
      <div className="envelope clinica">
        <div className="clinica__topo">
          <TituloSecao id="h-clinica" claro linhas={['A clínica']} />
          <p className="clinica__descritor">Fisioterapia, saúde e bem-estar na {e.bairro}, com hora marcada.</p>
        </div>
        <div className="clinica__grade">
          <address className="endereco">
            <span className="endereco__rua">{e.rua}</span>
            <span>{e.bairro}</span>
            <span>{e.cidade} - {e.uf}</span>
            <span className="endereco__cep">CEP {e.cep}</span>
            <BotaoLink href={e.mapsUrl} externo variante="claro" className="endereco__botao">Como chegar</BotaoLink>
          </address>
          <div className="clinica__horas">
            <h3 className="sub-rotulo">Horários</h3>
            <Horarios claro />
            <BotaoWhatsapp variante="claro" />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- Como funciona ---------- */
const ETAPAS = [
  { t: 'Contato pelo WhatsApp', d: 'Você manda uma mensagem e combinamos o dia e o horário da primeira avaliação.' },
  { t: 'Avaliação individual', d: 'Conversa sobre o seu histórico e a sua rotina, seguida de avaliação.' },
  { t: 'Plano explicado com clareza', d: 'Se houver indicação, você recebe a explicação do plano: frequência das sessões e próximos passos.' },
  { t: 'Acompanhamento', d: 'Ao longo dos atendimentos, o plano é revisto e ajustado em conversa com você.' },
]

export function ComoFunciona() {
  return (
    <section id="como-funciona" className="secao" aria-labelledby="h-como">
      <div className="envelope lateral lateral--invertida">
        <div className="lateral__fixo">
          <TituloSecao id="h-como" linhas={['Como', 'funciona']} />
          <p className="nota">As etapas variam conforme cada caso.</p>
        </div>
        <ol className="linha-tempo lateral__conteudo">
          {ETAPAS.map((e, i) => (
            <li key={e.t} className="linha-tempo__item">
              <span className="linha-tempo__num" aria-hidden="true">{i + 1}</span>
              <div>
                <h3 className="linha-tempo__t">{e.t}</h3>
                <p className="linha-tempo__d">{e.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------- Dúvidas ---------- */
const PERGUNTAS: { p: string; r: string }[] = [
  { p: 'O que é fisioterapia, em termos gerais?', r: 'É a área da saúde que estuda o movimento humano. A avaliação observa a função do corpo e, quando há indicação, define um plano de atendimento.' },
  { p: 'Preciso de indicação médica para agendar?', r: 'Você pode entrar em contato diretamente pelo WhatsApp para agendar ou tirar dúvidas. Se tiver pedido médico ou exames, leve no dia da avaliação.' },
  { p: 'Como é a primeira avaliação?', r: 'Uma conversa sobre a sua rotina e o seu histórico, seguida de avaliação individual. No final, você recebe a explicação do que foi observado e dos próximos passos, se houver indicação.' },
  { p: 'O que levar no dia?', r: 'Um documento e, se tiver, pedidos médicos e exames. Roupas confortáveis facilitam a avaliação.' },
  { p: 'Quantas sessões serão necessárias?', r: 'Isso é combinado na avaliação, conforme cada caso.' },
  { p: 'Quais são os horários?', r: 'De segunda a sexta, das 07h30 às 19h30, com hora marcada. Aos sábados e domingos a clínica fica fechada. Horários podem variar em feriados.' },
  { p: 'Onde fica a clínica?', r: `${enderecoLinha}. O botão "Como chegar" abre a localização no Google Maps.` },
  { p: 'Como agendar?', r: `Pelo WhatsApp ${CONFIG.whatsappExibicao} ou pelo formulário desta página, que monta a mensagem para você. A clínica responde confirmando a disponibilidade.` },
  { p: 'Posso tirar dúvidas antes de agendar?', r: 'Sim. Mande a sua pergunta pelo WhatsApp.' },
  { p: 'A clínica atende urgências?', r: 'Não. O atendimento é com hora marcada. Em caso de urgência, busque um pronto-atendimento ou ligue 192 (SAMU).' },
]

function ItemDuvida({ p, r }: { p: string; r: string }) {
  const [aberto, setAberto] = useState(false)
  const id = useId()
  return (
    <li className={`duvida ${aberto ? 'is-open' : ''}`}>
      <h3 className="duvida__h">
        <button type="button" aria-expanded={aberto} aria-controls={`${id}-r`} id={`${id}-p`} onClick={() => setAberto((v) => !v)}>
          <span>{p}</span>
          <span className="duvida__sinal" aria-hidden="true" />
        </button>
      </h3>
      <div id={`${id}-r`} role="region" aria-labelledby={`${id}-p`} className="duvida__r" hidden={!aberto}>
        <p>{r}</p>
      </div>
    </li>
  )
}

export function Duvidas() {
  return (
    <section id="duvidas" className="secao secao--tinta" aria-labelledby="h-duvidas">
      <div className="envelope lateral">
        <div className="lateral__fixo">
          <TituloSecao id="h-duvidas" linhas={['Dúvidas', 'frequentes']} />
          <p className="nota">Conteúdo informativo. Cada caso é conversado na avaliação.</p>
        </div>
        <ul className="duvidas lateral__conteudo">
          {PERGUNTAS.map((q) => <ItemDuvida key={q.p} {...q} />)}
        </ul>
      </div>
    </section>
  )
}

/* ---------- Contato ---------- */
export function Contato() {
  const linhas = [
    CONFIG.whatsapp && { rotulo: 'WhatsApp', valor: CONFIG.whatsappExibicao, href: linkWhatsapp(), externo: true },
    CONFIG.email && { rotulo: 'E-mail', valor: CONFIG.email, href: `mailto:${CONFIG.email}`, externo: false },
    CONFIG.instagram.url && { rotulo: 'Instagram', valor: CONFIG.instagram.usuario, href: CONFIG.instagram.url, externo: true },
    { rotulo: 'Endereço', valor: enderecoLinha, href: CONFIG.endereco.mapsUrl, externo: true, acao: 'Como chegar' },
  ].filter(Boolean) as { rotulo: string; valor: string; href: string; externo: boolean; acao?: string }[]

  return (
    <section id="contato" className="secao" aria-labelledby="h-contato">
      <div className="envelope">
        <TituloSecao id="h-contato" linhas={['Contato']} />
        <ul className="contatos">
          {linhas.map((l) => (
            <li key={l.rotulo} className="contatos__linha">
              <span className="contatos__rotulo">{l.rotulo}</span>
              <a className="contatos__valor" href={l.href} {...(l.externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                {l.valor}
                {l.externo && <span className="sr-only"> (abre em nova aba)</span>}
              </a>
              {l.acao && <a className="contatos__acao" href={l.href} target="_blank" rel="noopener noreferrer">{l.acao}</a>}
            </li>
          ))}
          <li className="contatos__linha">
            <span className="contatos__rotulo">Horários</span>
            <div className="contatos__valor contatos__valor--bloco"><Horarios /></div>
          </li>
        </ul>
      </div>
    </section>
  )
}

/* ---------- CTA final ---------- */
export function CtaFinal() {
  return (
    <section className="secao secao--escura cta" aria-labelledby="h-cta">
      <svg viewBox="0 0 1200 120" className="cta__fio" aria-hidden="true" preserveAspectRatio="none">
        <line x1="0" y1="60" x2="1200" y2="60" stroke="var(--c-dourado)" strokeWidth="1" vectorEffect="non-scaling-stroke" opacity="0.7" />
        <path d="M0 60 C 200 0, 400 0, 600 60 S 1000 120, 1200 60" fill="none" stroke="var(--c-esmeralda)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="envelope cta__conteudo">
        <h2 id="h-cta" className="cta__h">O primeiro passo é uma conversa.</h2>
        <div className="acoes">
          <BotaoWhatsapp variante="claro" />
          <BotaoLink href={CONFIG.instagram.url} externo variante="contorno" className="botao--sobre-escuro">Ver no Instagram</BotaoLink>
          {CONFIG.secoes.agendar && <BotaoLink href="#agendar" variante="texto" className="botao--sobre-escuro">Solicitar agendamento</BotaoLink>}
        </div>
      </div>
    </section>
  )
}

/* ---------- Rodapé ---------- */
export function Rodape() {
  return (
    <footer className="rodape">
      <div className="envelope rodape__grade">
        <div>
          <MarcaTipografica />
          <p className="rodape__descritor">{CONFIG.marca.descritor.join(' | ')}</p>
        </div>
        <address className="rodape__col">
          <span>{CONFIG.endereco.rua}, {CONFIG.endereco.bairro}</span>
          <span>{CONFIG.endereco.cidade} - {CONFIG.endereco.uf}, {CONFIG.endereco.cep}</span>
        </address>
        <ul className="rodape__col">
          <li><a href={linkWhatsapp()} target="_blank" rel="noopener noreferrer">WhatsApp {CONFIG.whatsappExibicao}</a></li>
          {CONFIG.email && <li><a href={`mailto:${CONFIG.email}`}>{CONFIG.email}</a></li>}
          <li><a href={CONFIG.instagram.url} target="_blank" rel="noopener noreferrer">Instagram</a></li>
          <li><a href="/privacidade.html">Privacidade</a></li>
        </ul>
      </div>
      <p className="envelope rodape__aviso">
        Conteúdo informativo, sem finalidade de diagnóstico. A indicação de cada atendimento depende de avaliação profissional.
      </p>
    </footer>
  )
}
