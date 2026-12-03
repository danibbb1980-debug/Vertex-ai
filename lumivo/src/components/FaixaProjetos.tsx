import { Seta } from './Seta'

/** Faixa curta antes do CTA final: só um link para /projetos/, sem prévias pesadas. */
export function FaixaProjetos() {
  return (
    <section className="faixa-projetos container" aria-labelledby="faixa-projetos-titulo">
      <div className="faixa-projetos__caixa">
        <div>
          <h2 id="faixa-projetos-titulo" className="faixa-projetos__titulo">Projetos no ar</h2>
          <p className="faixa-projetos__texto">Veja sites que já estão publicados e navegue por eles sem sair daqui.</p>
        </div>
        <a className="botao botao--contorno faixa-projetos__botao" href="/projetos/">
          Ver projetos
          <Seta className="botao__seta" />
        </a>
      </div>
    </section>
  )
}
