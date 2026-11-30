import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useEffect, useId, useRef, useState } from 'react'
import { CONFIG, MSG_GERAL, enderecoCompleto, mapsLink, msgServico, wa } from './config'
import { Hero } from './Hero'
import { Agendar } from './Agendar'
import { Foto, IconeWhats, Titulo, listaFotos, temFoto } from './ui'

const S = CONFIG.secoes
const LINKS = [
  { href: '#servicos', rotulo: 'Serviços', on: S.servicos },
  { href: '#clinica', rotulo: 'Clínica', on: S.clinica },
  { href: '#como-funciona', rotulo: 'Como funciona', on: S.comoFunciona },
  { href: '#duvidas', rotulo: 'Dúvidas', on: S.duvidas },
  { href: '#contato', rotulo: 'Contato', on: S.contato },
  { href: '#agendar', rotulo: 'Agendar', on: S.agendar },
].filter((l) => l.on)

const wrap = 'mx-auto max-w-[78rem] px-4 sm:px-8'

function Marca({ pequeno = false }: { pequeno?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <img src="/logo-simbolo.svg" width="48" height="45" alt="" className="h-[2.85rem] w-12" />
      <span className="leading-tight">
        <span className={`display block text-petroleo ${pequeno ? 'text-lg' : 'text-xl'}`} style={{ letterSpacing: '-0.01em' }}>
          {CONFIG.marca}
        </span>
        <span className="block text-[0.8rem] text-cinza">{CONFIG.descritor}</span>
      </span>
    </span>
  )
}

function Rascunho() {
  if (!CONFIG.rascunho) return null
  return (
    <div className="bg-petroleo-2 px-4 py-1.5 text-center text-[0.8rem] text-marfim/90" role="note">
      Rascunho para avaliação. Informações sujeitas a confirmação.
    </div>
  )
}

function Header() {
  const [rolou, setRolou] = useState(false)
  const [aberto, setAberto] = useState(false)
  useEffect(() => {
    const f = () => setRolou(window.scrollY > 24)
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  useEffect(() => {
    if (!aberto) return
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setAberto(false)
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [aberto])
  return (
    <header className={`sticky top-0 z-40 transition-colors duration-300 ${rolou || aberto ? 'border-b fio bg-marfim' : 'bg-marfim/0'}`}>
      <div className={`${wrap} flex h-[4.5rem] items-center justify-between gap-4`}>
        <a href="#topo">
          <Marca pequeno />
        </a>
        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-7 text-[0.95rem]">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="py-3 text-tinta hover:text-petroleo hover:underline decoration-dourado underline-offset-8">
                  {l.rotulo}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <a className="btn btn-primario hidden !min-h-11 !px-5 text-[0.95rem] sm:inline-flex" href={wa(MSG_GERAL)} target="_blank" rel="noopener">
            <IconeWhats /> Agendar pelo WhatsApp
          </a>
          <button
            type="button"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full text-petroleo lg:hidden"
            aria-expanded={aberto}
            aria-controls="menu-movel"
            onClick={() => setAberto((v) => !v)}
          >
            <span className="sr-only">{aberto ? 'Fechar menu' : 'Abrir menu'}</span>
            <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
              {aberto ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M3 8h18M3 16h18" />}
            </svg>
          </button>
        </div>
      </div>
      {aberto && (
        <nav id="menu-movel" aria-label="Menu" className="border-t fio bg-marfim lg:hidden">
          <ul className={`${wrap} py-3`}>
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setAberto(false)} className="display block border-b fio py-3.5 text-2xl text-petroleo">
                  {l.rotulo}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}

function Servicos() {
  if (!S.servicos || CONFIG.servicos.length === 0) return null
  return (
    <section id="servicos" aria-labelledby="t-servicos" className="border-t fio">
      <div className={`${wrap} py-20 lg:py-28`}>
        <div className="grid gap-10 lg:grid-cols-12">
          <Titulo id="t-servicos" rotulo="Serviços" linhas={['O que fazemos', 'na clínica']} className="lg:col-span-4" />
          <ol className="lg:col-span-8">
            {CONFIG.servicos.map((s, i) => (
              <li key={s.nome} className="grid grid-cols-[3.2rem_1fr] gap-x-4 border-t fio py-8 first:border-t-0 first:pt-0 sm:grid-cols-[5.5rem_1fr] lg:first:pt-2">
                <span className="display num text-[2.6rem] leading-none text-[#977330] sm:text-[3.6rem]" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="display text-[1.9rem] leading-tight text-petroleo sm:text-[2.4rem]">{s.nome}</h3>
                  <p className="mt-3 max-w-[34rem] text-cinza">{s.frase}</p>
                  <a className="link mt-4 inline-flex min-h-12 items-center gap-2 font-medium" href={wa(msgServico(s.chave))} target="_blank" rel="noopener">
                    Perguntar sobre {s.nome.toLowerCase() === 'pilates' ? 'Pilates' : s.nome.toLowerCase()} no WhatsApp
                  </a>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-14 grid gap-10 border-t fio pt-12 lg:grid-cols-12">
          {CONFIG.primeiroPasso && (
            <div className="lg:col-span-4">
              <p className="rotulo text-[#77591c]">Primeiro passo</p>
              <p className="display mt-3 text-[1.7rem] leading-tight text-petroleo">{CONFIG.primeiroPasso}</p>
            </div>
          )}
          {CONFIG.recursos.length > 0 && (
            <div className="lg:col-span-8">
              <p className="rotulo text-[#77591c]">Recursos</p>
              <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-lg">
                {CONFIG.recursos.map((r) => (
                  <li key={r} className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-dourado" aria-hidden="true" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <div className="mt-12 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-cinza">A indicação depende de avaliação individual.</p>
          <a className="btn btn-primario" href={wa(MSG_GERAL)} target="_blank" rel="noopener">
            <IconeWhats /> Agendar pelo WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}

function Espaco() {
  const excluir = [CONFIG.fotoHero, CONFIG.fotoFachada, CONFIG.fotoEquipe]
  const fotos = listaFotos().filter((f) => !excluir.includes(f))
  if (!S.espaco || fotos.length === 0) return null
  const ordem = ['recepcao-banner', 'exercicio-barril-1', 'chair', 'exercicio-barril-2']
  const pos = (f: string) => (ordem.includes(f) ? ordem.indexOf(f) : ordem.length)
  fotos.sort((a, b) => pos(a) - pos(b))
  return (
    <section aria-labelledby="t-espaco" className="bg-marfim-2/60">
      <div className={`${wrap} grid gap-10 py-20 lg:grid-cols-12 lg:py-28`}>
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <Titulo id="t-espaco" rotulo="O espaço" linhas={['Um estúdio', 'no térreo,', 'de porta para a rua']} />
            <p className="mt-6 max-w-[24rem] text-cinza">
              Fisioterapia e Pilates no mesmo salão, com os aparelhos do estúdio a poucos passos da entrada.
            </p>
          </div>
        </div>
        <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:col-span-8">
          {fotos.map((f, i) => {
            const largo = i % 3 === 0
            return (
              <li key={f} className={`${largo ? 'col-span-2' : i % 3 === 2 ? 'mt-0 sm:mt-16' : ''}`}>
                <figure>
                  <div className="overflow-hidden rounded-[14px] bg-marfim-2" style={largo ? { aspectRatio: '16 / 10' } : { aspectRatio: '3 / 4' }}>
                    <Foto nome={f} comLegenda className="h-full" sizes={largo ? '(min-width: 1024px) 52rem, 100vw' : '(min-width: 1024px) 26rem, 50vw'} />
                  </div>
                  <figcaption className="mt-2.5 text-[0.85rem] leading-snug text-cinza">{CONFIG.legendas[f]}</figcaption>
                </figure>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

function ArcosFundo({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 640" fill="none" aria-hidden="true" className={`pointer-events-none absolute ${className}`}>
      <path d="M520 290 C 575 500, 330 640, 150 540 C 95 508, 62 450, 70 380" stroke="#ffffff" strokeOpacity="0.09" strokeWidth="2" />
      <path d="M60 440 C 90 590, 340 615, 468 520 C 572 444, 566 270, 440 178 C 400 150, 352 118, 300 96" stroke="#d9bd80" strokeOpacity="0.16" strokeWidth="2" />
    </svg>
  )
}

function Clinica() {
  if (!S.clinica) return null
  const e = CONFIG.endereco
  return (
    <section id="clinica" aria-labelledby="t-clinica" className="escuro relative overflow-hidden bg-petroleo text-marfim">
      <ArcosFundo className="-right-40 -top-24 w-[46rem] max-w-none" />
      <div className={`${wrap} relative grid gap-12 py-20 lg:grid-cols-12 lg:py-28`}>
        <div className="lg:col-span-5">
          <Titulo id="t-clinica" rotulo="A clínica" claro linhas={['Rua Santa Maria,', 'número 46']} />
          <address className="mt-8 not-italic text-lg leading-relaxed text-marfim/90">
            {e.rua}
            <br />
            {e.bairro}
            <br />
            {e.cidade} - {e.uf}
            {e.cep && (
              <>
                <br />
                <span className="num">CEP {e.cep}</span>
              </>
            )}
          </address>
          {e.detalhe && (
            <p className="mt-6 flex items-start gap-3 border-t border-white/15 pt-6 text-marfim/85">
              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-dourado-claro" aria-hidden="true" />
              {e.detalhe}
            </p>
          )}
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a className="btn btn-claro" href={mapsLink} target="_blank" rel="noopener">
              Como chegar
            </a>
            <a className="btn btn-linha" href={wa(MSG_GERAL)} target="_blank" rel="noopener">
              <IconeWhats /> Agendar pelo WhatsApp
            </a>
          </div>
        </div>
        {temFoto(CONFIG.fotoFachada) && (
          <figure className="lg:col-span-7 lg:pl-6">
            <div className="overflow-hidden rounded-[14px]">
              <Foto nome={CONFIG.fotoFachada} sizes="(min-width: 1024px) 44rem, 100vw" />
            </div>
            <figcaption className="mt-3 text-[0.85rem] text-marfim/70">A fachada, com a vaga acessível em frente à porta.</figcaption>
          </figure>
        )}
      </div>
    </section>
  )
}

function Equipe() {
  if (!S.equipe || CONFIG.profissionais.length === 0) return null
  const foto = temFoto(CONFIG.fotoEquipe)
  return (
    <section aria-labelledby="t-equipe" className="border-b fio">
      <div className={`${wrap} grid gap-12 py-20 lg:grid-cols-12 lg:items-end lg:py-28`}>
        {foto && (
          <figure className="order-2 lg:order-1 lg:col-span-5">
            <div className="overflow-hidden rounded-[14px]" style={{ aspectRatio: '4 / 5' }}>
              <Foto nome={CONFIG.fotoEquipe} className="h-full object-[50%_30%]" sizes="(min-width: 1024px) 30rem, 100vw" />
            </div>
          </figure>
        )}
        <div className={`order-1 lg:order-2 ${foto ? 'lg:col-span-6 lg:col-start-7' : 'lg:col-span-12'}`}>
          <Titulo id="t-equipe" rotulo="Quem atende" linhas={['Duas fisioterapeutas,', 'registradas no CREFITO-3']} />
          <p className="mt-6 max-w-[30rem] text-cinza">Cada atendimento é conduzido por uma das fisioterapeutas da clínica.</p>
          <ul className="mt-10">
            {CONFIG.profissionais.map((p) => (
              <li key={p.crefito} className="flex flex-col gap-4 border-t fio py-6 sm:flex-row sm:items-center">
                {temFoto(p.foto) && (
                  <div className="h-20 w-20 shrink-0 overflow-hidden rounded-full">
                    <Foto nome={p.foto} className="h-full" sizes="80px" />
                  </div>
                )}
                <div>
                  <p className="display text-[1.6rem] leading-tight text-petroleo">{p.nome}</p>
                  <p className="mt-1 text-cinza">
                    {p.titulo} <span aria-hidden="true" className="px-1 text-dourado">/</span> <span className="num">{p.crefito}</span>
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

const ETAPAS = [
  { t: 'Contato pelo WhatsApp', d: 'Você conta o que busca e a clínica combina um horário com você.' },
  { t: 'Avaliação fisioterapêutica', d: 'Conversa sobre o seu histórico e testes de movimento, com calma.' },
  { t: 'Plano explicado com clareza', d: 'A fisioterapeuta mostra o que propõe, com que frequência e por quê.' },
  { t: 'Acompanhamento', d: 'O plano é revisto ao longo dos atendimentos, conforme a sua evolução.' },
]

function ComoFunciona() {
  const ref = useRef<HTMLOListElement>(null)
  const reduz = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })
  const escala = useTransform(scrollYProgress, [0, 1], [0, 1])
  if (!S.comoFunciona) return null
  return (
    <section id="como-funciona" aria-labelledby="t-como" className="relative">
      <div className={`${wrap} grid gap-12 py-20 lg:grid-cols-12 lg:py-28`}>
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <Titulo id="t-como" rotulo="Como funciona" linhas={['O caminho', 'de quem chega', 'à clínica']} />
            <p className="mt-6 text-cinza">As etapas variam conforme cada caso.</p>
          </div>
        </div>
        <ol ref={ref} className="relative lg:col-span-7 lg:col-start-6">
          <span className="absolute bottom-6 left-[1.35rem] top-6 w-px bg-petroleo/15 sm:left-[2.1rem]" aria-hidden="true" />
          <motion.span
            className="absolute bottom-6 left-[1.35rem] top-6 w-px origin-top bg-dourado sm:left-[2.1rem]"
            style={{ scaleY: reduz ? 1 : escala }}
            aria-hidden="true"
          />
          {ETAPAS.map((e, i) => (
            <li key={e.t} className="relative grid grid-cols-[2.75rem_1fr] gap-x-5 pb-12 last:pb-0 sm:grid-cols-[4.25rem_1fr] sm:gap-x-8">
              <span className="display num relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-petroleo/25 bg-marfim text-xl text-petroleo sm:h-[4.25rem] sm:w-[4.25rem] sm:text-[1.9rem]">
                {i + 1}
              </span>
              <div className="pt-1.5 sm:pt-4">
                <h3 className="display text-[1.55rem] leading-tight text-petroleo sm:text-[1.9rem]">{e.t}</h3>
                <p className="mt-2 max-w-[30rem] text-cinza">{e.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

const FAQ: { p: string; r: string }[] = [
  {
    p: 'O que é fisioterapia?',
    r: 'É a área da saúde dedicada ao movimento do corpo. A fisioterapeuta avalia cada pessoa e conduz exercícios e recursos manuais conforme o que a avaliação indicar.',
  },
  {
    p: 'E o Pilates?',
    r: 'É um método de exercícios que trabalha força, mobilidade e controle do corpo, feito em aparelhos próprios ou no solo. Na FisioEquilíbrio, as aulas são orientadas por fisioterapeutas.',
  },
  {
    p: 'O que é pré e pós-operatório em fisioterapia?',
    r: 'Em termos gerais, é o acompanhamento fisioterapêutico antes de uma cirurgia, para preparar o corpo, e depois dela, na retomada dos movimentos, sempre em conjunto com a orientação médica.',
  },
  {
    p: 'Preciso de indicação médica?',
    r: 'Você pode entrar em contato diretamente. Se tiver pedido médico ou exames, leve no dia. O que for necessário para o seu caso é combinado na avaliação.',
  },
  {
    p: 'Como é a primeira consulta?',
    r: 'Começa pela avaliação fisioterapêutica: uma conversa sobre o seu histórico e alguns testes de movimento. Depois, a fisioterapeuta explica o plano proposto.',
  },
  {
    p: 'Quais são os horários?',
    r: 'De segunda a sexta, das 08h às 19h. Sábado e domingo a clínica fica fechada. Os horários podem variar em feriados.',
  },
  {
    p: 'Onde fica a clínica?',
    r: `${enderecoCompleto}. A entrada tem acessibilidade e há estacionamento gratuito na rua.`,
  },
  {
    p: 'Como agendar?',
    r: 'Pelo WhatsApp ou pelo formulário desta página, que monta a mensagem para você. A clínica responde e confirma a disponibilidade de horário.',
  },
  {
    p: 'Valores e formas de pagamento',
    r: 'Isso é combinado diretamente com a clínica, pelo WhatsApp ou na avaliação.',
  },
]

function Duvidas() {
  const [aberta, setAberta] = useState<number | null>(0)
  const base = useId()
  const reduz = useReducedMotion()
  if (!S.duvidas) return null
  return (
    <section id="duvidas" aria-labelledby="t-duvidas" className="border-t fio bg-marfim-2/60">
      <div className={`${wrap} grid gap-12 py-20 lg:grid-cols-12 lg:py-28`}>
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <Titulo id="t-duvidas" rotulo="Dúvidas frequentes" linhas={['Perguntas', 'antes da', 'primeira visita']} />
          </div>
        </div>
        <div className="lg:col-span-8">
          {FAQ.map((f, i) => {
            const on = aberta === i
            return (
              <div key={f.p} className="border-b fio first:border-t">
                <h3>
                  <button
                    type="button"
                    id={`${base}-b${i}`}
                    aria-expanded={on}
                    aria-controls={`${base}-p${i}`}
                    onClick={() => setAberta(on ? null : i)}
                    className="flex min-h-16 w-full items-center justify-between gap-6 py-5 text-left text-[1.15rem] font-medium text-tinta hover:text-petroleo sm:text-[1.25rem]"
                  >
                    {f.p}
                    <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true" className="shrink-0 text-petroleo" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M4 11h14" />
                      <motion.path d="M11 4v14" animate={{ opacity: on ? 0 : 1, rotate: on ? 90 : 0 }} transition={{ duration: reduz ? 0 : 0.25 }} />
                    </svg>
                  </button>
                </h3>
                <div
                  id={`${base}-p${i}`}
                  role="region"
                  aria-labelledby={`${base}-b${i}`}
                  hidden={!on}
                  className="pb-6 pr-10"
                >
                  <p className="max-w-[40rem] text-cinza">{f.r}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Contato() {
  if (!S.contato) return null
  return (
    <section id="contato" aria-labelledby="t-contato">
      <div className={`${wrap} py-20 lg:py-28`}>
        <Titulo id="t-contato" rotulo="Contato" linhas={['Endereço, horários', 'e telefones']} />
        <div className="mt-12 grid gap-y-10 border-t fio pt-10 sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h3 className="rotulo text-[#77591c]">Endereço</h3>
            <address className="mt-3 not-italic text-lg">{enderecoCompleto}</address>
            <a className="link mt-3 inline-flex min-h-12 items-center font-medium" href={mapsLink} target="_blank" rel="noopener">
              Como chegar no Google Maps
            </a>
          </div>
          <div className="lg:col-span-4">
            <h3 className="rotulo text-[#77591c]">Horários</h3>
            <dl className="mt-3 text-lg">
              {CONFIG.horarios.resumo.map((h) => (
                <div key={h.dias} className="flex justify-between gap-4 border-b fio py-2">
                  <dt>{h.dias}</dt>
                  <dd className="num text-petroleo">{h.horas}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-[0.95rem] text-cinza">{CONFIG.horarios.aviso}</p>
          </div>
          <div className="lg:col-span-4">
            <h3 className="rotulo text-[#77591c]">WhatsApp e Instagram</h3>
            <ul className="mt-2 text-lg">
              {CONFIG.contatos.map((c) => (
                <li key={c.whatsapp}>
                  <a className="link inline-flex min-h-12 items-center gap-2.5" href={wa(MSG_GERAL, c.whatsapp)} target="_blank" rel="noopener">
                    <IconeWhats className="h-5 w-5 text-folha" />
                    <span className="num">{c.exibicao}</span>
                    <span className="text-cinza no-underline">({c.nome})</span>
                  </a>
                </li>
              ))}
              {CONFIG.instagram.url && (
                <li>
                  <a className="link inline-flex min-h-12 items-center" href={CONFIG.instagram.url} target="_blank" rel="noopener">
                    {CONFIG.instagram.usuario}
                  </a>
                </li>
              )}
              {CONFIG.email && (
                <li>
                  <a className="link inline-flex min-h-12 items-center" href={`mailto:${CONFIG.email}`}>
                    {CONFIG.email}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

function CtaFinal() {
  if (!S.ctaFinal) return null
  return (
    <section aria-labelledby="t-cta" className="escuro relative overflow-hidden bg-petroleo text-marfim">
      <ArcosFundo className="-left-48 -bottom-56 w-[48rem] max-w-none" />
      <div className={`${wrap} relative py-24 lg:py-32`}>
        <h2 id="t-cta" className="display max-w-[16ch] text-[2.6rem] sm:text-6xl lg:ml-[33%] lg:text-[4.4rem]">
          O primeiro passo é uma conversa.
        </h2>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row lg:ml-[33%]">
          <a className="btn btn-claro" href={wa(MSG_GERAL)} target="_blank" rel="noopener">
            <IconeWhats /> Agendar pelo WhatsApp
          </a>
          {S.agendar && (
            <a className="btn btn-linha" href="#agendar">
              Solicitar agendamento
            </a>
          )}
          <a className="btn btn-linha" href={CONFIG.instagram.url} target="_blank" rel="noopener">
            Ver no Instagram
          </a>
        </div>
      </div>
    </section>
  )
}

function Rodape() {
  return (
    <footer className="border-t fio pb-28 pt-14 lg:pb-14">
      <div className={`${wrap} grid gap-10 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <img src="/logo-completa.svg" width="128" height="128" alt="Logo da FisioEquilíbrio: Movimento é vida." loading="lazy" className="h-32 w-32 rounded-full shadow-[0_0_0_1px_rgba(14,74,90,0.12)]" />
          <p className="mt-5 text-cinza">
            {CONFIG.marca} | {CONFIG.descritor}
          </p>
          <address className="mt-1 not-italic text-cinza">{enderecoCompleto}</address>
        </div>
        <div className="text-cinza lg:col-span-4">
          <ul>
            {CONFIG.contatos.map((c) => (
              <li key={c.whatsapp}>
                <a className="link inline-flex min-h-12 items-center num" href={wa(MSG_GERAL, c.whatsapp)} target="_blank" rel="noopener">
                  WhatsApp {c.exibicao}
                </a>
              </li>
            ))}
            <li>
              <a className="link inline-flex min-h-12 items-center" href={CONFIG.instagram.url} target="_blank" rel="noopener">
                Instagram {CONFIG.instagram.usuario}
              </a>
            </li>
            <li>
              <a className="link inline-flex min-h-12 items-center" href="/privacidade.html">
                Privacidade
              </a>
            </li>
          </ul>
        </div>
        <p className="text-[0.9rem] leading-relaxed text-cinza lg:col-span-3">
          Conteúdo informativo, sem finalidade de diagnóstico. A indicação de cada atendimento depende de avaliação profissional.
        </p>
      </div>
    </footer>
  )
}

function WhatsFlutuante() {
  return (
    <>
      <a
        href={wa(MSG_GERAL)}
        target="_blank"
        rel="noopener"
        className="fixed bottom-6 right-6 z-30 hidden h-14 w-14 items-center justify-center rounded-full bg-petroleo text-marfim shadow-[0_6px_20px_rgba(14,74,90,0.25)] ring-1 ring-dourado/60 hover:bg-petroleo-2 lg:flex"
      >
        <IconeWhats className="h-6 w-6" />
        <span className="sr-only">Agendar pelo WhatsApp</span>
      </a>
      <div className="fixed inset-x-0 bottom-0 z-30 border-t fio bg-marfim/95 px-4 py-2.5 backdrop-blur-sm lg:hidden" style={{ paddingBottom: 'max(0.625rem, env(safe-area-inset-bottom))' }}>
        <a href={wa(MSG_GERAL)} target="_blank" rel="noopener" className="btn btn-primario w-full">
          <IconeWhats /> Agendar pelo WhatsApp
        </a>
      </div>
    </>
  )
}

export default function App() {
  return (
    <div id="topo">
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-3">
        Pular para o conteúdo
      </a>
      <Rascunho />
      <Header />
      <main id="conteudo">
        <Hero />
        <Servicos />
        <Espaco />
        <Clinica />
        <Equipe />
        <ComoFunciona />
        <Duvidas />
        <Contato />
        {S.agendar && <Agendar />}
        <CtaFinal />
      </main>
      <Rodape />
      <WhatsFlutuante />
    </div>
  )
}
