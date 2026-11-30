import { CONFIG } from './config'
import { Cabecalho, Hero } from './components/Topo'
import { Atendimento, Clinica, ComoFunciona, Contato, CtaFinal, Duvidas, QuemAtende, Rodape } from './components/Secoes'
import { Agendar } from './components/Agendar'
import { BotaoWhatsapp, IconeWhatsapp } from './components/Botoes'
import { linkWhatsapp } from './config'

export default function App() {
  const s = CONFIG.secoes
  return (
    <>
      <a href="#conteudo" className="pular">Pular para o conteúdo</a>
      <Cabecalho />
      <main id="conteudo">
        <Hero />
        {s.atendimento && <Atendimento />}
        {s.quemAtende && <QuemAtende />}
        {s.clinica && <Clinica />}
        {s.comoFunciona && <ComoFunciona />}
        {s.duvidas && <Duvidas />}
        {s.agendar && <Agendar />}
        {s.contato && <Contato />}
        {s.ctaFinal && <CtaFinal />}
      </main>
      <Rodape />
      <a className="wa-flutuante" href={linkWhatsapp()} target="_blank" rel="noopener noreferrer" aria-label="Agendar pelo WhatsApp (abre em nova aba)">
        <IconeWhatsapp />
      </a>
      <div className="barra-celular">
        <BotaoWhatsapp className="botao--largo" />
      </div>
    </>
  )
}
