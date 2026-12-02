import { Cabecalho, FaixaRascunho, Hero, WhatsFixo } from './components/Topo'
import { Atendimento, ComoFunciona, Contato, CtaFinal, Duvidas, Onde, Rodape, Sobre } from './components/Secoes'
import { Agendar } from './components/Agendar'

export default function App() {
  return (
    <>
      <a href="#conteudo" className="skip">Pular para o conteúdo</a>
      <FaixaRascunho />
      <Cabecalho />
      <main id="conteudo">
        <Hero />
        <Atendimento />
        <Sobre />
        <Onde />
        <ComoFunciona />
        <Duvidas />
        <Contato />
        <Agendar />
        <CtaFinal />
      </main>
      <Rodape />
      <WhatsFixo />
    </>
  )
}
