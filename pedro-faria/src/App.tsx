import { Agendar } from './components/Agendar'
import { Atendimento, Atuacao, ComoFunciona, Contato, CtaFinal, Duvidas, Rodape, Sobre, WhatsAppFixo } from './components/Secoes'
import { Cabecalho, FaixaRascunho, Hero } from './components/Topo'

export default function App() {
  return (
    <>
      <FaixaRascunho />
      <Cabecalho />
      <main id="conteudo" tabIndex={-1} className="outline-none">
        <Hero />
        <Atuacao />
        <Sobre />
        <Atendimento />
        <ComoFunciona />
        <Agendar />
        <Duvidas />
        <Contato />
        <CtaFinal />
      </main>
      <Rodape />
      <WhatsAppFixo />
    </>
  )
}
