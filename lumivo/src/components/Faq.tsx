import { config } from '../config'

/** Acordeão nativo (details/summary): funciona sem JS e com teclado. */
export function Faq() {
  const { faq } = config
  if (!faq.itens.length) return null
  return (
    <section id="perguntas" className="secao faq container" aria-labelledby="faq-titulo">
      <p className="rotulo">{faq.rotulo}</p>
      <h2 id="faq-titulo" className="titulo-secao">{faq.titulo}</h2>
      <div className="faq__lista">
        {faq.itens.map((f) => (
          <details key={f.pergunta} className="faq__item">
            <summary>
              <span>{f.pergunta}</span>
              <span className="faq__icone" aria-hidden="true" />
            </summary>
            <p>{f.resposta}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
