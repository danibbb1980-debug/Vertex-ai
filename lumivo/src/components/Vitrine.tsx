import { useRef } from 'react'
import { m, useInView } from 'motion/react'
import { config } from '../config'
import { dur, ease } from '../motion/tokens'
import { Marquee } from './Marquee'
import { Reveal } from '../motion/Reveal'
import { CAPTURAS, captura, projetoVitrine } from '../projects'

/** Notebook com a captura real de um projeto (src/projects.ts: projetoVitrine) + marquee de tecnologias. */
export function Vitrine() {
  const { tecnologia } = config
  // a captura só ganha endereço perto da tela: não disputa banda com o início da página
  const cenaRef = useRef<HTMLDivElement>(null)
  const perto = useInView(cenaRef, { once: true, margin: '300px 0px' })
  return (
    <section id="tecnologia" className="secao vitrine" aria-labelledby="tecnologia-titulo">
      <div className="container">
        <p className="rotulo">{tecnologia.rotulo}</p>
        <Reveal>
          <h2 id="tecnologia-titulo" className="titulo-secao">{tecnologia.titulo}</h2>
        </Reveal>
        {tecnologia.texto && <p className="texto-corpo vitrine__texto">{tecnologia.texto}</p>}
        <div className="notebook-cena" ref={cenaRef}>
          <m.figure
            className="notebook"
            initial={{ opacity: 0, rotateX: 12, y: 40 }}
            whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: dur.longa, ease: ease.outExpo }}
          >
            <div className="notebook__tela">
              <img
                className="notebook__captura"
                src={perto ? captura(projetoVitrine.id, 'desktop') : undefined}
                width={CAPTURAS.desktop.largura}
                height={CAPTURAS.desktop.altura}
                alt={`Topo do site ${projetoVitrine.nome} na tela de um notebook`}
                loading="lazy"
                decoding="async"
                fetchPriority="low"
              />
            </div>
            <div className="notebook__base" />
            <figcaption className="vitrine__legenda">
              <span className="rotulo">Projeto real: {projetoVitrine.nome}</span>
              <a className="link-secundario" href="/projetos/">Ver projetos</a>
            </figcaption>
          </m.figure>
          <div className="notebook-sombra" aria-hidden="true" />
        </div>
      </div>
      <Marquee itens={tecnologia.itens} />
    </section>
  )
}
