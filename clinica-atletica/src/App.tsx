import { CONFIG, waLink } from './config'
import { Header } from './sections/Header'
import { Hero } from './sections/Hero'
import { Atuacao, Clinica, ComoFunciona, Contato, CtaFinal, Duvidas, Footer, Medico, Profissionais } from './sections/Content'
import { Agendar } from './sections/Agendar'
import { IconWhatsApp } from './components/Brand'

export default function App() {
  const s = CONFIG.secoes
  return (
    <>
      <a className="skip" href="#conteudo">
        Pular para o conteúdo
      </a>
      {CONFIG.rascunho && (
        <div className="draft" role="note">
          Rascunho para avaliação. Informações sujeitas a confirmação.
        </div>
      )}
      <Header />
      <main id="conteudo">
        <Hero />
        {s.atuacao && <Atuacao />}
        {s.medico && <Medico />}
        {s.clinica && <Clinica />}
        {s.comoFunciona && <ComoFunciona />}
        {s.agendar && <Agendar />}
        {s.duvidas && <Duvidas />}
        {s.contato && <Contato />}
        {s.profissionais && <Profissionais />}
        {s.ctaFinal && <CtaFinal />}
      </main>
      <Footer />

      <a className="wa-float" href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="Agendar pelo WhatsApp">
        <IconWhatsApp className="wa-float__i" />
      </a>
      <div className="mbar">
        <a className="btn btn--solid btn--block" href={waLink()} target="_blank" rel="noopener noreferrer">
          <IconWhatsApp className="btn__icon" />
          <span>Agendar pelo WhatsApp</span>
        </a>
      </div>
    </>
  )
}
