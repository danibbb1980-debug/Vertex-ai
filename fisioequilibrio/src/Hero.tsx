import { motion, useReducedMotion } from 'motion/react'
import { useLayoutEffect, useRef, useState } from 'react'
import { CONFIG, MSG_GERAL, wa } from './config'
import { Foto, IconeWhats, temFoto } from './ui'

// Geometria da composição (viewBox 600 x 640). A foto em arco ocupa x 170–430, y 140–520.
const AZUL = 'M520 290 C 575 500, 330 640, 150 540 C 95 508, 62 450, 70 380'
const OURO = 'M60 440 C 90 590, 340 615, 468 520 C 572 444, 566 270, 440 178 C 400 150, 352 118, 300 96'
const REPOUSO = { x: 300, y: 96 }
const DURACAO = 1.8

export function Assinatura() {
  const reduz = useReducedMotion()
  const ouro = useRef<SVGPathElement>(null)
  const [pontos, setPontos] = useState<{ x: number[]; y: number[] } | null>(null)

  useLayoutEffect(() => {
    if (reduz || !ouro.current) return
    const p = ouro.current
    const L = p.getTotalLength()
    const xs: number[] = []
    const ys: number[] = []
    for (let i = 0; i <= 40; i++) {
      const pt = p.getPointAtLength((L * i) / 40)
      xs.push(pt.x - REPOUSO.x)
      ys.push(pt.y - REPOUSO.y)
    }
    setPontos({ x: xs, y: ys })
  }, [reduz])

  const traco = (atraso: number) =>
    reduz ? { duration: 0 } : { duration: DURACAO, delay: atraso, ease: [0.6, 0, 0.3, 1] as const }

  return (
    <svg viewBox="0 0 600 640" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden="true" fill="none">
      <motion.path
        d={AZUL}
        stroke="var(--color-petroleo)"
        strokeWidth="3"
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray="1"
        initial={{ strokeDashoffset: reduz ? 0 : 1 }}
        animate={{ strokeDashoffset: 0 }}
        transition={traco(0.1)}
      />
      <motion.path
        ref={ouro}
        d={OURO}
        stroke="var(--color-dourado)"
        strokeWidth="3"
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray="1"
        initial={{ strokeDashoffset: reduz ? 0 : 1 }}
        animate={{ strokeDashoffset: 0 }}
        transition={traco(0.25)}
      />
      <motion.circle
        cx={REPOUSO.x}
        cy={REPOUSO.y}
        r="13"
        fill="var(--color-dourado)"
        initial={reduz || !pontos ? { x: 0, y: 0, opacity: reduz ? 1 : 0 } : { x: pontos.x[0], y: pontos.y[0], opacity: 0 }}
        animate={reduz || !pontos ? { x: 0, y: 0, opacity: reduz ? 1 : 0 } : { x: pontos.x, y: pontos.y, opacity: 1 }}
        transition={
          reduz || !pontos
            ? { duration: 0 }
            : {
                x: { duration: DURACAO, delay: 0.25, ease: [0.6, 0, 0.3, 1] },
                y: { duration: DURACAO, delay: 0.25, ease: [0.6, 0, 0.3, 1] },
                opacity: { duration: 0.2, delay: 0.25 },
              }
        }
      />
    </svg>
  )
}

export function Hero() {
  const reduz = useReducedMotion()
  const foto = temFoto(CONFIG.fotoHero)
  return (
    <section aria-labelledby="titulo-hero" className="grao relative">
      <div className="mx-auto grid max-w-[78rem] gap-10 px-4 pb-16 pt-8 sm:px-8 lg:grid-cols-12 lg:gap-6 lg:pb-24 lg:pt-14">
        <div className="lg:col-span-7 lg:pt-10">
          <p className="rotulo text-[#77591c]">
            Fisioterapia &amp; Pilates <span aria-hidden="true">·</span> {CONFIG.cidade} - {CONFIG.uf}
          </p>
          <h1 id="titulo-hero" className="display mt-6 text-petroleo text-[3.1rem] min-[400px]:text-[3.5rem] sm:text-[5.5rem] lg:text-[6.6rem] xl:text-[7.4rem]" style={{ letterSpacing: '-0.035em', lineHeight: 0.95 }}>
            Fisio<wbr />Equilíbrio
          </h1>
          <p className="display mt-5 text-[1.9rem] text-tinta sm:text-[2.6rem]">
            <span className="mascara">
              <motion.span
                className="block"
                initial={{ y: reduz ? 0 : '105%' }}
                animate={{ y: 0 }}
                transition={reduz ? { duration: 0 } : { duration: 0.9, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
              >
                {CONFIG.lema}
              </motion.span>
            </span>
          </p>
          <p className="mt-6 max-w-[32rem] text-lg text-cinza">
            Fisioterapia e Pilates em {CONFIG.cidade}. Peça o seu horário pelo WhatsApp.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a className="btn btn-primario" href={wa(MSG_GERAL)} target="_blank" rel="noopener">
              <IconeWhats /> Agendar pelo WhatsApp
            </a>
            <a className="btn btn-linha" href="#servicos">
              Conhecer os serviços
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative mx-auto w-full max-w-[30rem]" style={{ aspectRatio: '600 / 640' }}>
            {foto && (
              <div
                className="absolute overflow-hidden bg-marfim-2"
                style={{ left: '28.33%', width: '43.33%', top: '21.875%', height: '59.375%', borderRadius: '999px 999px 14px 14px' }}
              >
                <Foto nome={CONFIG.fotoHero} prioridade sizes="(min-width: 1024px) 14rem, 45vw" className="h-full" />
              </div>
            )}
            <Assinatura />
          </div>
        </div>
      </div>
    </section>
  )
}
