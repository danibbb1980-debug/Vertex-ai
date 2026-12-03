import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { animate, m, useInView } from 'motion/react'
import { config } from '../config'
import { dur, ease } from '../motion/tokens'
import { useReducedMotion } from '../motion/useReducedMotion'
import { CAPTURAS, captura, projetoVitrine, type Dispositivo } from '../projects'

const DISPOSITIVOS: { id: Dispositivo; nome: string }[] = [
  { id: 'desktop', nome: 'Desktop' },
  { id: 'tablet', nome: 'Tablet' },
  { id: 'celular', nome: 'Celular' },
]

/** Pré-carrega a captura de um aparelho (ao passar o mouse, tocar ou focar o botão). */
const precarregadas = new Set<string>()
function precarregar(d: Dispositivo) {
  const src = captura(projetoVitrine.id, d)
  if (precarregadas.has(src)) return
  precarregadas.add(src)
  const img = new Image()
  img.decoding = 'async'
  img.src = src
}

export function SeletorDispositivo() {
  const { seletorDispositivo: s } = config
  const [atual, setAtual] = useState<Dispositivo>('desktop')
  const secaoRef = useRef<HTMLElement>(null)
  const numRef = useRef<HTMLSpanElement>(null)
  const chipsRef = useRef<HTMLDivElement>(null)
  const visivel = useInView(secaoRef, { amount: 0.4 })
  // a captura só ganha endereço perto da tela
  const perto = useInView(secaoRef, { once: true, margin: '300px 0px' })
  const reduzido = useReducedMotion()

  // Contagem 0 → numeral, uma vez.
  const contou = useRef(false)
  useEffect(() => {
    if (!visivel || contou.current || !numRef.current) return
    contou.current = true
    if (reduzido) return
    const el = numRef.current
    const ctrl = animate(0, s.numeral, {
      duration: dur.longa,
      ease: ease.outExpo,
      onUpdate: (v) => (el.textContent = String(Math.round(v))),
    })
    return () => ctrl.stop()
  }, [visivel, reduzido, s.numeral])

  // Setas do teclado entre os botões
  const aoTeclar = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    const i = DISPOSITIVOS.findIndex((d) => d.id === atual)
    const prox = DISPOSITIVOS[(i + (e.key === 'ArrowRight' ? 1 : -1) + DISPOSITIVOS.length) % DISPOSITIVOS.length]
    e.preventDefault()
    setAtual(prox.id)
    chipsRef.current?.querySelector<HTMLButtonElement>(`[data-d="${prox.id}"]`)?.focus()
  }

  const transicao = { layout: { duration: reduzido ? 0 : dur.morph, ease: ease.inOut } }
  const nomeAtual = DISPOSITIVOS.find((d) => d.id === atual)!.nome
  const dim = CAPTURAS[atual]

  return (
    <section ref={secaoRef} id="telas" className="secao telas container" aria-labelledby="telas-titulo">
      <p className="rotulo">{s.rotulo}</p>
      <h2 id="telas-titulo" className="telas__titulo">
        <span ref={numRef} className="telas__numeral">{s.numeral}</span>
        <span className="telas__texto-titulo">{s.titulo}</span>
      </h2>
      <p className="texto-corpo telas__texto">{s.texto}</p>

      <div className="chips" role="group" aria-label={`Ver o site ${projetoVitrine.nome} em`} ref={chipsRef} onKeyDown={aoTeclar}>
        {DISPOSITIVOS.map((d) => (
          <button
            key={d.id}
            data-d={d.id}
            className={`chip ${atual === d.id ? 'chip--ativo' : ''}`}
            aria-pressed={atual === d.id}
            onPointerEnter={() => precarregar(d.id)}
            onTouchStart={() => precarregar(d.id)}
            onFocus={() => precarregar(d.id)}
            onClick={() => setAtual(d.id)}
          >
            {d.nome}
          </button>
        ))}
      </div>

      <div className="telas__palco">
        <m.div layout transition={transicao} className={`dispositivo dispositivo--${atual}`} style={{ borderRadius: atual === 'desktop' ? 14 : atual === 'tablet' ? 22 : 30 }}>
          <m.div layout transition={transicao} className="dispositivo__tela">
            {/* só a captura do aparelho ativo existe no DOM: as outras só baixam quando escolhidas */}
            <m.img
              key={atual}
              layout
              transition={{ ...transicao, opacity: { duration: reduzido ? 0 : dur.curta } }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="dispositivo__captura"
              src={perto ? captura(projetoVitrine.id, atual) : undefined}
              width={dim.largura}
              height={dim.altura}
              alt={`Site ${projetoVitrine.nome} na tela de ${atual === 'desktop' ? 'um notebook' : atual === 'tablet' ? 'um tablet' : 'um celular'}`}
              loading="lazy"
              decoding="async"
              fetchPriority="low"
            />
          </m.div>
        </m.div>
        <p className="rotulo telas__legenda" aria-live="polite">
          {projetoVitrine.nome} · {nomeAtual}
        </p>
      </div>
      <a className="link-secundario telas__ao-vivo" href={projetoVitrine.paginas[0].url} target="_blank" rel="noopener noreferrer">
        Ver ao vivo
      </a>
    </section>
  )
}
