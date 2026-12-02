import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { CONFIG, profissionalLinha } from '../config'
import { Botao, BotaoWa, Foto, IconeWa, Marca } from './ui'

const LINKS = [
  { href: '#atendimento', label: 'Atendimento', on: CONFIG.secoes.atendimento },
  { href: '#sobre', label: 'Sobre', on: CONFIG.secoes.sobre },
  { href: '#como-funciona', label: 'Como funciona', on: CONFIG.secoes.comoFunciona },
  { href: '#duvidas', label: 'Dúvidas', on: CONFIG.secoes.duvidas },
  { href: '#contato', label: 'Contato', on: CONFIG.secoes.contato },
  { href: '#agendar', label: 'Agendar', on: CONFIG.secoes.agendar },
].filter((l) => l.on)

export function FaixaRascunho() {
  if (!CONFIG.rascunho) return null
  return (
    <div className="fixed inset-x-0 top-0 z-[60] flex h-8 items-center justify-center bg-petroleo-fundo px-4 text-center text-[0.78rem] leading-tight text-nevoa">
      Rascunho para avaliação. Informações sujeitas a confirmação.
    </div>
  )
}

export function Cabecalho() {
  const [solido, setSolido] = useState(false)
  const [aberto, setAberto] = useState(false)
  useEffect(() => {
    const f = () => setSolido(window.scrollY > 24)
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  useEffect(() => {
    if (!aberto) return
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setAberto(false)
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [aberto])
  const topo = CONFIG.rascunho ? 'top-8' : 'top-0'
  return (
    <header className={`fixed inset-x-0 ${topo} z-50 transition-[background-color,border-color] duration-300 ${solido || aberto ? 'border-b border-petroleo/10 bg-base/95 backdrop-blur-sm' : 'border-b border-transparent bg-transparent'}`}>
      <div className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between gap-6 px-4 sm:px-8">
        <a href="#inicio" aria-label="Ana Paula, Fisioterapeuta: início" className="shrink-0"><Marca /></a>
        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {LINKS.map((l) => (
              <li key={l.href}><a href={l.href} className="font-display text-[0.98rem] text-tinta/80 transition-colors hover:text-petroleo">{l.label}</a></li>
            ))}
          </ul>
        </nav>
        <BotaoWa className="hidden !min-h-[44px] lg:inline-flex" />
        <button
          type="button"
          className="inline-flex min-h-[48px] min-w-[48px] items-center justify-center gap-2 rounded-full border border-petroleo/25 px-4 font-display text-petroleo lg:hidden"
          aria-expanded={aberto} aria-controls="menu-movel" onClick={() => setAberto((a) => !a)}
        >
          <span>{aberto ? 'Fechar' : 'Menu'}</span>
          <span aria-hidden="true" className="relative block h-3 w-4">
            <span className={`absolute left-0 top-0 h-px w-4 bg-current transition-transform ${aberto ? 'translate-y-1.5 rotate-45' : ''}`} />
            <span className={`absolute bottom-0 left-0 h-px w-4 bg-current transition-transform ${aberto ? '-translate-y-1.5 -rotate-45' : ''}`} />
          </span>
        </button>
      </div>
      <nav id="menu-movel" aria-label="Menu" hidden={!aberto} className="border-t border-petroleo/10 bg-base px-4 pb-6 lg:hidden">
        <ul>
          {LINKS.map((l) => (
            <li key={l.href} className="border-b border-petroleo/10">
              <a href={l.href} onClick={() => setAberto(false)} className="flex min-h-[56px] items-center font-display text-2xl font-light text-petroleo">{l.label}</a>
            </li>
          ))}
        </ul>
        <BotaoWa className="mt-6 w-full" />
      </nav>
    </header>
  )
}

/* ---------- Hero com a assinatura "o apoio" ---------- */
export function Hero() {
  const reduz = useReducedMotion()
  const p = CONFIG.profissional
  return (
    <section id="inicio" aria-labelledby="titulo-hero" className={`relative ${CONFIG.rascunho ? 'pt-[136px]' : 'pt-[104px]'} pb-16 lg:pb-24`}>
      <div className="mx-auto grid max-w-[1240px] gap-12 px-4 sm:px-8 lg:grid-cols-12 lg:gap-8">
        <div className="relative z-10 lg:col-span-7 lg:pt-6">
          <p className="font-display text-[0.8rem] tracking-[0.22em] text-oliva">FISIOTERAPIA · CONTAGEM - MG</p>

          <h1 id="titulo-hero" className="mt-5 whitespace-nowrap font-display font-light leading-[0.9] tracking-[-0.045em] text-petroleo"
            style={{ fontSize: 'clamp(4.1rem, 13.2vw, 10rem)' }}>
            <span className="block overflow-hidden pb-[0.06em]">
              <motion.span className="block"
                initial={reduz ? false : { y: '102%' }} animate={{ y: '0%' }}
                transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}>
                {CONFIG.marca.nome}
              </motion.span>
            </span>
          </h1>

          {/* O apoio: arco que se desenha uma vez e um ponto que assenta no centro */}
          <svg viewBox="0 0 600 96" className="-mt-2 block w-full max-w-[600px] overflow-visible" aria-hidden="true" focusable="false">
            <motion.path
              d="M6 22 Q300 118 594 22" fill="none" stroke="#1B5468" strokeWidth="1.6" strokeLinecap="round"
              initial={reduz ? false : ({ pathLength: 0 } as any)} animate={({ pathLength: 1 } as any)}
              transition={{ duration: 1.6, delay: 0.35, ease: [0.65, 0, 0.35, 1] }}
            />
            <motion.circle
              cx="300" cy="57" r="11" fill="#8CC63F"
              initial={reduz ? false : { opacity: 0, y: -34 }} animate={{ opacity: 1, y: 0 }}
              transition={reduz ? { duration: 0 } : { delay: 1.9, type: 'spring', stiffness: 260, damping: 15, mass: 0.9 }}
            />
          </svg>

          <p className="mt-4 font-display text-[1.15rem] text-tinta sm:text-xl">{profissionalLinha()}</p>
          <p className="mt-3 max-w-[30rem] text-[1.08rem] text-tinta/85">
            Atendimento individual no bairro Riacho, em Contagem. Peça o seu horário pelo WhatsApp.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <BotaoWa />
            <Botao href="#atendimento" variante="linha">Conhecer o atendimento</Botao>
          </div>
          {p.formacao && (
            <p className="mt-10 flex items-center gap-3 text-[0.95rem] text-suave">
              <span aria-hidden="true" className="h-px w-10 bg-petroleo/40" />
              {p.formacao}
            </p>
          )}
        </div>

        {CONFIG.fotos.hero && (
          <div className="relative lg:col-span-5">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-[460px] overflow-hidden rounded-[18px] bg-faixa lg:ml-auto lg:mr-0">
              <Foto src={CONFIG.fotos.hero} alt="Ana Paula S. Araujo, fisioterapeuta, de blazer azul-marinho e blusa branca" w={1170} h={1614} posicao="50% 22%" prioridade sizes="(min-width: 1024px) 460px, 92vw" />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

/* ---------- Conversão fixa: barra no celular, botão flutuante no desktop ---------- */
export function WhatsFixo() {
  const href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(CONFIG.mensagemWhatsApp)}`
  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-petroleo/10 bg-base/95 px-4 pb-[max(10px,env(safe-area-inset-bottom))] pt-2.5 backdrop-blur-sm lg:hidden">
        <a href={href} target="_blank" rel="noopener noreferrer"
          className="flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-full bg-petroleo font-display text-white">
          <IconeWa /> Agendar pelo WhatsApp
        </a>
      </div>
      <a href={href} target="_blank" rel="noopener noreferrer" aria-label="Agendar pelo WhatsApp (abre em nova aba)"
        className="fixed bottom-6 right-6 z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-petroleo text-white shadow-[0_6px_20px_-8px_rgba(18,58,73,0.55)] transition-colors hover:bg-petroleo-fundo lg:flex">
        <IconeWa className="h-6 w-6" />
      </a>
    </>
  )
}
