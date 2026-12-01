import { config } from '../config'
import { Reveal } from '../motion/Reveal'

export function Oferta() {
  const { oferta } = config
  return (
    <section id="investimento" className="secao oferta container" aria-labelledby="oferta-titulo">
      <p className="rotulo">{oferta.rotulo}</p>
      <h2 id="oferta-titulo" className="titulo-secao">{oferta.titulo}</h2>
      <Reveal className="oferta__cartao">
        <div className="oferta__preco">
          <p className="oferta__valor">{oferta.preco}</p>
          <p className="oferta__condicao">{oferta.precoCondicao}</p>
          <p className="oferta__mensal">+ {oferta.mensalidade}</p>
        </div>
        <dl className="oferta__blocos">
          {oferta.blocos.map((b) => (
            <div key={b.titulo} className="oferta__bloco">
              <dt className="rotulo">{b.titulo}</dt>
              <dd>{b.texto}</dd>
            </div>
          ))}
        </dl>
        <p className="oferta__dominio">{oferta.dominio}</p>
      </Reveal>
    </section>
  )
}
