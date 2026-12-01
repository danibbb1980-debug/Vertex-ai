import { useEffect, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'motion/react'
import { CONFIG, enderecoCompleto, waLink } from './config'
import { AreaOrbit, HeroOrbit, OrbitMark } from './components/Orbit'
import { BtnRing, ChatIcon, SectionTitle, WhatsButton } from './components/ui'
import { Agendamento } from './components/Agendamento'

const S = CONFIG.secoes
const E = CONFIG.endereco

const NAV = [
  { href: '#atendimento', label: 'Atendimento', on: S.atendimento && CONFIG.atendimentos.length > 0 },
  { href: '#clinica', label: 'A clínica', on: S.clinica },
  { href: '#convenios', label: 'Convênios', on: S.convenios && CONFIG.convenios.length > 0 },
  { href: '#como-funciona', label: 'Como funciona', on: S.comoFunciona },
  { href: '#duvidas', label: 'Dúvidas', on: S.duvidas },
  { href: '#agendar', label: 'Agendar', on: S.agendar },
  { href: '#contato', label: 'Contato', on: S.contato },
].filter((n) => n.on)

function Wordmark({ dark = false }: { dark?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <OrbitMark size={34} mono={dark ? '#FFFFFF' : undefined} />
      <span className="leading-none">
        <span className={`block font-display text-[1.3rem] font-light tracking-[0.08em] ${dark ? 'text-white' : 'text-petrol'}`}>
          SPECTRUM
        </span>
        <span className={`mt-1 block font-display text-[0.6rem] font-semibold tracking-[0.24em] ${dark ? 'text-white/80' : 'text-ink'}`}>
          RE-HABILITAR
        </span>
      </span>
    </span>
  )
}

/* ---------------- Header ---------------- */
function Header() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const btnRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => {
    if (!open) return
    const esc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        btnRef.current?.focus()
      }
    }
    document.addEventListener('keydown', esc)
    return () => document.removeEventListener('keydown', esc)
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {CONFIG.rascunho && (
        <div className="bg-deep px-4 py-1.5 text-center text-[0.8rem] leading-snug text-white">
          Rascunho para avaliação. Informações sujeitas a confirmação.
        </div>
      )}
      <div
        className={`transition-[background-color,box-shadow] duration-300 ${
          solid || open ? 'bg-paper/95 shadow-[0_1px_0_#D5E2E3] backdrop-blur-sm' : 'bg-transparent'
        }`}
      >
        <div className="wrap flex h-[4.25rem] items-center justify-between gap-4">
          <a href="#topo" className="shrink-0">
            <Wordmark />
          </a>
          <nav aria-label="Principal" className="hidden xl:block">
            <ul className="flex items-center gap-6 font-display text-[0.98rem] font-semibold text-ink">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="py-2 hover:text-petrol">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <WhatsButton className="hidden !min-h-11 !px-4 sm:inline-flex">Agendar pelo WhatsApp</WhatsButton>
            <button
              ref={btnRef}
              type="button"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full text-deep hover:bg-mist xl:hidden"
              aria-expanded={open}
              aria-controls="menu-movel"
              onClick={() => setOpen((v) => !v)}
            >
              <span className="sr-only">{open ? 'Fechar menu' : 'Abrir menu'}</span>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
              </svg>
            </button>
          </div>
        </div>
        <AnimatePresence>
          {open && (
            <motion.nav
              id="menu-movel"
              aria-label="Menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-line xl:hidden"
            >
              <ul className="wrap py-3">
                {NAV.map((n) => (
                  <li key={n.href}>
                    <a
                      href={n.href}
                      onClick={() => setOpen(false)}
                      className="flex min-h-12 items-center border-b border-line/70 font-display text-[1.25rem] font-light text-deep"
                    >
                      {n.label}
                    </a>
                  </li>
                ))}
                <li className="pt-4 pb-2">
                  <WhatsButton className="w-full" />
                </li>
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}

/* ---------------- Hero ---------------- */
function Hero() {
  return (
    <section id="topo" aria-labelledby="hero-titulo" className="relative overflow-hidden pt-36 pb-16 sm:pt-44 lg:pb-24">
      <div className="wrap relative grid items-center gap-10 lg:grid-cols-12">
        <div className="relative z-10 lg:col-span-7">
          <p className="label text-slate">Clínica multidisciplinar · Centro de Contagem - MG</p>
          <h1 id="hero-titulo" className="mt-6 text-deep">
            <span className="mask-word">
              <span className="display block text-[clamp(3.1rem,13.6vw,7.4rem)] leading-[0.95] tracking-[0.05em] text-petrol">
                SPECTRUM
              </span>
            </span>
            <span className="mask-word second">
              <span className="mt-3 block pl-[0.2em] font-display text-[clamp(0.95rem,3.4vw,1.5rem)] font-semibold tracking-[0.34em] text-ink uppercase">
                Re-habilitar
              </span>
            </span>
          </h1>
          <p className="mt-8 max-w-[33rem] text-[1.12rem] leading-relaxed text-ink sm:text-[1.2rem]">
            Fonoaudiologia, psicologia, fisioterapia, nutrição e psicopedagogia em um só lugar, no Centro de Contagem.
            Peça o seu horário pelo WhatsApp.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <WhatsButton />
            {S.clinica && (
              <a href="#clinica" className="btn btn-ghost">
                <BtnRing />
                Conhecer a clínica
              </a>
            )}
          </div>
        </div>
        <div className="relative mx-auto w-[min(78vw,22rem)] sm:w-[24rem] lg:col-span-5 lg:w-full lg:max-w-[30rem] lg:pr-12">
          <HeroOrbit labels={CONFIG.atendimentos.map((a) => a.nome.split(' ')[0])} />
        </div>
      </div>
    </section>
  )
}

/* ---------------- Atendimento ---------------- */
function Atendimento() {
  const [lit, setLit] = useState<Set<number>>(new Set())
  const items = useRef<(HTMLLIElement | null)[]>([])

  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      setLit(new Set(CONFIG.atendimentos.map((_, i) => i)))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const i = Number((e.target as HTMLElement).dataset.i)
            setLit((prev) => (prev.has(i) ? prev : new Set(prev).add(i)))
          }
        })
      },
      { rootMargin: '0px 0px -35% 0px' },
    )
    items.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  const light = (i: number) => setLit((prev) => (prev.has(i) ? prev : new Set(prev).add(i)))

  return (
    <section id="atendimento" aria-labelledby="atendimento-titulo" className="border-t border-line py-20 sm:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionTitle id="atendimento-titulo" lines={['Cinco áreas,', 'uma mesma casa.']} />
            <p className="mt-8 max-w-[30rem] text-[1.15rem] leading-relaxed">
              Cuidamos da saúde física, mental e emocional, com acolhimento e respeito ao tempo de cada pessoa.
            </p>
            <div className="mt-10 hidden w-[17rem] lg:block">
              <AreaOrbit lit={lit} />
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ol className="border-t border-ink/15">
            <li className="grid grid-cols-[3rem_1fr] gap-4 border-b border-ink/15 py-7 sm:grid-cols-[4rem_1fr] sm:py-9">
              <span className="pt-1">
                <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
                  <circle cx="20" cy="20" r="17" fill="none" stroke="#16808B" strokeWidth="1.2" />
                  <circle cx="20" cy="20" r="5" fill="#16808B" />
                </svg>
              </span>
              <div>
                <p className="label text-petrol">Primeiro passo</p>
                <h3 className="mt-2 font-display text-[1.7rem] font-light leading-tight text-deep sm:text-[2.1rem]">
                  {CONFIG.primeiroPasso.nome}
                </h3>
                <p className="mt-3 max-w-[34rem] text-slate">{CONFIG.primeiroPasso.frase}</p>
              </div>
            </li>
            {CONFIG.atendimentos.map((a, i) => (
              <li
                key={a.id}
                data-i={i}
                ref={(el) => {
                  items.current[i] = el
                }}
                tabIndex={-1}
                onFocus={() => light(i)}
                onMouseEnter={() => light(i)}
                className="grid grid-cols-[3rem_1fr] gap-4 border-b border-ink/15 py-7 sm:grid-cols-[4rem_1fr] sm:py-9"
              >
                <span className="pt-1">
                  <OrbitMark size={40} lit={i} />
                </span>
                <div>
                  <h3 className="font-display text-[1.7rem] font-light leading-tight text-deep sm:text-[2.1rem]">{a.nome}</h3>
                  <p className="mt-3 max-w-[34rem] text-slate">{a.frase}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-display text-[1.15rem] font-semibold text-ink">A indicação depende de avaliação individual.</p>
            <WhatsButton />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- Profissionais (só aparece com dados) ---------------- */
function Profissionais() {
  const lista = CONFIG.profissionais.filter((p) => p.nome.trim())
  if (!lista.length) return null
  return (
    <section aria-labelledby="equipe-titulo" className="border-t border-line py-20 sm:py-24">
      <div className="wrap">
        <SectionTitle id="equipe-titulo" lines={['Equipe']} size="md" />
        <ul className="mt-10 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {lista.map((p) => (
            <li key={p.nome} className="border-t border-ink/15 py-5">
              <p className="font-display text-[1.35rem] font-light text-deep">{p.nome}</p>
              {[p.titulo, p.registro].filter((x) => x.trim()).length > 0 && (
                <p className="mt-1 text-slate">{[p.titulo, p.registro].filter((x) => x.trim()).join(' · ')}</p>
              )}
              {p.area.trim() && <p className="mt-1 text-[0.95rem] text-slate">{p.area}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ---------------- A clínica ---------------- */
function Rings({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 800 800" className={`pointer-events-none absolute ${className}`} aria-hidden="true">
      {[120, 190, 260, 330, 390].map((r, i) => (
        <circle key={r} cx="400" cy="400" r={r} fill="none" stroke="#FFFFFF" strokeOpacity={i % 2 ? 0.05 : 0.08} strokeWidth="1" />
      ))}
    </svg>
  )
}

function Horarios({ dark = false }: { dark?: boolean }) {
  return (
    <div>
      <dl className={`divide-y ${dark ? 'divide-white/15' : 'divide-ink/15'}`}>
        {CONFIG.horarios.map((h) => (
          <div key={h.dias} className="flex justify-between gap-6 py-3">
            <dt>{h.dias}</dt>
            <dd className="font-display font-semibold tabular-nums">{h.horas}</dd>
          </div>
        ))}
      </dl>
      {CONFIG.avisoHorarios && <p className={`mt-3 text-[0.92rem] ${dark ? 'text-white/75' : 'text-slate'}`}>{CONFIG.avisoHorarios}</p>}
    </div>
  )
}

function ComoChegar({ className = 'btn-ghost' }: { className?: string }) {
  return (
    <a href={E.mapsUrl} target="_blank" rel="noopener noreferrer" className={`btn ${className}`}>
      <BtnRing />
      Como chegar
      <span className="sr-only"> (abre o Google Maps em nova aba)</span>
    </a>
  )
}

const LEGENDAS = ['Recepção', 'Sala de atendimento', 'Espaldar e materiais', 'Sala com maca', 'Fachada na Rua Manoel Alves']

function Clinica() {
  const fotos = CONFIG.fotoClinica
  return (
    <section id="clinica" aria-labelledby="clinica-titulo" className="on-dark relative overflow-hidden bg-deep py-20 text-white sm:py-28">
      <Rings className="-top-40 -right-56 w-[46rem] sm:w-[60rem]" />
      <Rings className="-bottom-72 -left-80 w-[40rem]" />
      <div className="wrap relative grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionTitle id="clinica-titulo" dark lines={['A clínica', 'fica no Centro', 'de Contagem.']} />
            <address className="mt-10 not-italic">
              <p className="font-display text-[1.45rem] font-light leading-snug">
                {E.rua}
                <br />
                {E.bairro}, {E.cidade} - {E.uf}
                <br />
                <span className="text-white/75">{E.cep}</span>
              </p>
            </address>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <ComoChegar />
              <WhatsButton />
            </div>
            <div className="mt-12 max-w-[26rem]">
              <h3 className="label mb-2 text-[#9BE6EC]">Horários</h3>
              <Horarios dark />
            </div>
          </div>
        </div>

        {fotos.length > 0 && (
          <div className="lg:col-span-7">
            <ul className="grid grid-cols-2 gap-3 sm:gap-4">
              {fotos.map((f, i) => (
                <li key={f.src} className={i === 0 ? 'col-span-2' : i === fotos.length - 1 && fotos.length % 2 === 0 ? 'col-span-2' : ''}>
                  <figure>
                    <img
                      src={f.src}
                      alt={f.alt}
                      width={f.largura}
                      height={f.altura}
                      loading="lazy"
                      decoding="async"
                      className={`w-full rounded-xl object-cover ${i === 0 ? 'aspect-[4/3]' : 'aspect-[4/5]'}`}
                    />
                    {LEGENDAS[i] && <figcaption className="mt-2 text-[0.88rem] text-white/75">{LEGENDAS[i]}</figcaption>}
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  )
}

/* ---------------- Convênios ---------------- */
function Convenios() {
  if (!CONFIG.convenios.length) return null
  return (
    <section id="convenios" aria-labelledby="convenios-titulo" className="bg-mist py-16 sm:py-20">
      <div className="wrap grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <SectionTitle id="convenios-titulo" lines={['Convênios']} size="md" />
        </div>
        <div className="lg:col-span-9">
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-3 font-display text-[1.25rem] font-light text-deep sm:text-[1.5rem]">
            {CONFIG.convenios.map((c, i) => (
              <li key={c} className="flex items-center gap-5">
                <span>{c}</span>
                {i < CONFIG.convenios.length - 1 && (
                  <svg width="9" height="9" viewBox="0 0 10 10" aria-hidden="true">
                    <circle cx="5" cy="5" r="3.6" fill="none" stroke="#16808B" strokeWidth="1.2" />
                  </svg>
                )}
              </li>
            ))}
          </ul>
          {CONFIG.notaConvenios && <p className="mt-7 max-w-[40rem] text-slate">{CONFIG.notaConvenios}</p>}
        </div>
      </div>
    </section>
  )
}

/* ---------------- Como funciona ---------------- */
const ETAPAS = [
  {
    t: 'Contato pelo WhatsApp',
    d: 'Você manda uma mensagem dizendo qual atendimento deseja. A clínica responde com os dias e horários disponíveis.',
  },
  {
    t: 'Avaliação individual',
    d: 'O primeiro encontro serve para conhecer a pessoa, ouvir a história e entender a necessidade.',
  },
  {
    t: 'Plano explicado com clareza',
    d: 'O profissional conta o que observou e como o acompanhamento pode ser organizado, com espaço para perguntas.',
  },
  {
    t: 'Acompanhamento',
    d: 'Os encontros seguem a frequência combinada, com conversas sobre o andamento ao longo do caminho.',
  },
]

function ComoFunciona() {
  const ref = useRef<HTMLOListElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })
  return (
    <section id="como-funciona" aria-labelledby="como-titulo" className="py-20 sm:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionTitle id="como-titulo" lines={['Como funciona']} />
          <p className="mt-8 max-w-[26rem] text-slate">As etapas variam conforme cada caso e cada área.</p>
        </div>
        <ol ref={ref} className="relative lg:col-span-7">
          <span className="absolute top-3 bottom-3 left-[1.45rem] w-px bg-line sm:left-[2.2rem]" aria-hidden="true" />
          <motion.span
            className="absolute top-3 bottom-3 left-[1.45rem] w-px origin-top bg-petrol sm:left-[2.2rem]"
            style={{ scaleY: reduce ? 1 : scaleY }}
            aria-hidden="true"
          />
          {ETAPAS.map((e, i) => (
            <li key={e.t} className="relative grid grid-cols-[3rem_1fr] gap-5 pb-12 last:pb-0 sm:grid-cols-[4.5rem_1fr] sm:gap-8">
              <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-petrol bg-paper font-display text-[1.6rem] font-light text-petrol sm:h-[4.4rem] sm:w-[4.4rem] sm:text-[2.2rem]">
                {i + 1}
              </span>
              <div className="pt-2 sm:pt-4">
                <h3 className="font-display text-[1.5rem] font-light leading-tight text-deep sm:text-[1.9rem]">{e.t}</h3>
                <p className="mt-3 max-w-[32rem] text-slate">{e.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------------- Dúvidas ---------------- */
const FAQ: { q: string; a: ReactNode }[] = [
  {
    q: 'Quais áreas a clínica atende?',
    a: `${CONFIG.atendimentos.map((a) => a.nome.toLowerCase()).join(', ').replace(/, ([^,]*)$/, ' e $1')}, no mesmo endereço.`.replace(/^./, (c) => c.toUpperCase()),
  },
  {
    q: 'Preciso de indicação médica para agendar?',
    a: 'Depende da área e, no caso de convênio, das regras do plano. Pergunte pelo WhatsApp antes do primeiro encontro: a clínica orienta sobre o que levar.',
  },
  {
    q: 'Como é a primeira avaliação?',
    a: 'É um encontro para conhecer a pessoa, ouvir a história e entender a necessidade. Se houver exames ou relatórios anteriores, vale levar. Duração e próximos passos são combinados na avaliação.',
  },
  {
    q: 'A clínica atende por convênio?',
    a: `Sim, com os convênios listados nesta página. ${CONFIG.notaConvenios}`,
  },
  {
    q: 'Quanto custa um atendimento particular?',
    a: 'Os valores não são publicados no site. A clínica informa pelo WhatsApp ou pelo telefone.',
  },
  {
    q: 'Dá para agendar mais de uma área?',
    a: 'Sim, você pode falar de mais de uma área no mesmo contato. A organização dos horários é combinada com a clínica.',
  },
  {
    q: 'Qual o horário de atendimento?',
    a: `${CONFIG.horarios.map((h) => `${h.dias}: ${h.horas.toLowerCase()}`).join('. ')}. ${CONFIG.avisoHorarios}`,
  },
  {
    q: 'Onde fica a clínica?',
    a: (
      <>
        {enderecoCompleto()}.{' '}
        <a className="link text-deep" href={E.mapsUrl} target="_blank" rel="noopener noreferrer">
          Abrir no Google Maps
        </a>
        .
      </>
    ),
  },
  {
    q: 'Como agendar?',
    a: `Pelo WhatsApp ${CONFIG.whatsappExibicao}, pelo telefone ${CONFIG.telefone} ou pelo formulário desta página, que monta a mensagem para você. A clínica confirma o dia e o horário pelo WhatsApp.`,
  },
  {
    q: 'A clínica atende urgências?',
    a: 'Não. A clínica não é um serviço de urgência. Em uma emergência, ligue 192 (SAMU) ou vá ao pronto-socorro mais próximo.',
  },
]

function Duvidas() {
  const [open, setOpen] = useState<number | null>(0)
  const reduce = useReducedMotion()
  return (
    <section id="duvidas" aria-labelledby="duvidas-titulo" className="border-t border-line py-20 sm:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <SectionTitle id="duvidas-titulo" lines={['Dúvidas', 'frequentes']} />
          </div>
        </div>
        <div className="lg:col-span-8">
          <ul className="border-t border-ink/15">
            {FAQ.map((f, i) => {
              const isOpen = open === i
              return (
                <li key={f.q} className="border-b border-ink/15">
                  <h3>
                    <button
                      type="button"
                      id={`faq-b-${i}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-p-${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="flex min-h-16 w-full items-center justify-between gap-6 py-5 text-left font-display text-[1.2rem] font-semibold text-ink hover:text-petrol sm:text-[1.3rem]"
                    >
                      <span>{f.q}</span>
                      <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true" className="shrink-0">
                        <circle cx="11" cy="11" r="10" fill="none" stroke="#16808B" strokeWidth="1.2" />
                        <path d="M6.5 11h9" stroke="#16808B" strokeWidth="1.4" />
                        <path
                          d="M11 6.5v9"
                          stroke="#16808B"
                          strokeWidth="1.4"
                          style={{ transform: isOpen ? 'scaleY(0)' : 'none', transformOrigin: 'center', transition: 'transform .3s' }}
                        />
                      </svg>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-p-${i}`}
                        role="region"
                        aria-labelledby={`faq-b-${i}`}
                        initial={reduce ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.32, ease: [0.3, 0.7, 0.2, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-[40rem] pb-6 text-slate">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}

/* ---------------- Contato ---------------- */
function Contato() {
  return (
    <section id="contato" aria-labelledby="contato-titulo" className="border-t border-line bg-white py-20 sm:py-28">
      <div className="wrap">
        <SectionTitle id="contato-titulo" lines={['Contato']} />
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="label text-petrol">Endereço</h3>
            <address className="mt-3 not-italic">
              {E.rua}
              <br />
              {E.bairro}, {E.cidade} - {E.uf}
              <br />
              {E.cep}
            </address>
            <a href={E.mapsUrl} target="_blank" rel="noopener noreferrer" className="link mt-3 inline-flex min-h-12 items-center text-deep">
              Como chegar
              <span className="sr-only"> (abre o Google Maps em nova aba)</span>
            </a>
          </div>
          <div>
            <h3 className="label text-petrol">Horários</h3>
            <div className="mt-1">
              <Horarios />
            </div>
          </div>
          <div>
            <h3 className="label text-petrol">WhatsApp</h3>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="link mt-3 inline-flex min-h-12 items-center font-display text-[1.3rem] text-deep">
              {CONFIG.whatsappExibicao}
            </a>
            <h3 className="label mt-6 text-petrol">Telefone</h3>
            <a href={`tel:${CONFIG.telefoneLink}`} className="link mt-3 inline-flex min-h-12 items-center font-display text-[1.3rem] text-deep">
              {CONFIG.telefone}
            </a>
            {CONFIG.email && (
              <>
                <h3 className="label mt-6 text-petrol">E-mail</h3>
                <a href={`mailto:${CONFIG.email}`} className="link mt-3 inline-flex min-h-12 items-center text-deep">
                  {CONFIG.email}
                </a>
              </>
            )}
          </div>
          <div>
            <h3 className="label text-petrol">Instagram</h3>
            <a href={CONFIG.instagram} target="_blank" rel="noopener noreferrer" className="link mt-3 inline-flex min-h-12 items-center font-display text-[1.3rem] text-deep">
              {CONFIG.instagramUsuario}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- CTA final ---------------- */
function CtaFinal() {
  return (
    <section aria-labelledby="cta-titulo" className="on-dark relative overflow-hidden bg-deep py-24 text-white sm:py-32">
      <div className="pointer-events-none absolute top-1/2 right-[-8rem] w-[26rem] -translate-y-1/2 opacity-[0.16] sm:right-[-4rem] sm:w-[34rem]" aria-hidden="true">
        <OrbitMark size={544} mono="#FFFFFF" className="h-auto w-full" />
      </div>
      <div className="wrap relative">
        <h2 id="cta-titulo" className="display max-w-[14ch] text-[2.6rem] sm:text-[4.2rem] lg:text-[5rem]">
          O primeiro passo é uma conversa.
        </h2>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <WhatsButton />
          {S.agendar && (
            <a href="#agendar" className="btn btn-ghost">
              <BtnRing />
              Solicitar agendamento
            </a>
          )}
          <a href={CONFIG.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            <BtnRing />
            Ver no Instagram
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
        </div>
      </div>
    </section>
  )
}

/* ---------------- Rodapé ---------------- */
function Rodape() {
  return (
    <footer className="bg-deeper py-14 text-white/85 on-dark">
      <div className="wrap grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Wordmark dark />
          <p className="mt-6 max-w-[22rem] text-[0.95rem] text-white/75">
            Conteúdo informativo, sem finalidade de diagnóstico. A indicação de cada atendimento depende de avaliação
            profissional.
          </p>
        </div>
        <div className="text-[0.95rem] lg:col-span-4">
          <address className="not-italic">{enderecoCompleto()}</address>
          <p className="mt-3">
            WhatsApp{' '}
            <a className="link" href={waLink()} target="_blank" rel="noopener noreferrer">
              {CONFIG.whatsappExibicao}
            </a>
          </p>
          <p className="mt-1">
            Telefone{' '}
            <a className="link" href={`tel:${CONFIG.telefoneLink}`}>
              {CONFIG.telefone}
            </a>
          </p>
          <p className="mt-1">
            Instagram{' '}
            <a className="link" href={CONFIG.instagram} target="_blank" rel="noopener noreferrer">
              {CONFIG.instagramUsuario}
            </a>
          </p>
        </div>
        <div className="text-[0.95rem] lg:col-span-4">
          <a className="link" href="/privacidade.html">
            Privacidade
          </a>
          <p className="mt-3 text-white/60">© {new Date().getFullYear()} {CONFIG.marca}</p>
        </div>
      </div>
    </footer>
  )
}

/* ---------------- WhatsApp fixo ---------------- */
function WhatsFixo() {
  return (
    <>
      <a
        href={waLink()}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed right-6 bottom-6 z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-petrol text-white shadow-[0_6px_20px_rgba(12,78,87,0.25)] hover:bg-deep md:flex"
      >
        <ChatIcon className="h-6 w-6" />
        <span className="sr-only">Agendar pelo WhatsApp (abre em nova aba)</span>
      </a>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/95 px-4 py-2.5 backdrop-blur-sm md:hidden">
        <WhatsButton className="w-full" />
      </div>
    </>
  )
}

export default function App() {
  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded-lg focus:bg-white focus:p-3">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        {S.atendimento && CONFIG.atendimentos.length > 0 && <Atendimento />}
        {S.profissionais && <Profissionais />}
        {S.clinica && <Clinica />}
        {S.convenios && <Convenios />}
        {S.comoFunciona && <ComoFunciona />}
        {S.duvidas && <Duvidas />}
        {S.agendar && <Agendamento />}
        {S.contato && <Contato />}
        {S.ctaFinal && <CtaFinal />}
      </main>
      <Rodape />
      <WhatsFixo />
    </>
  )
}
