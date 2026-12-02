import { CONFIG } from './config'
import { Cabecalho, Faixa, Hero } from './components/Topo'
import { Atendimento, ComoFunciona, Contato, Duvidas, Espaco, OndeQuando } from './components/Secoes'
import { Agendar } from './components/Agendar'
import { CtaFinal, Rodape, WhatsappFixo } from './components/Final'

export default function App() {
  const s = CONFIG.secoes
  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-marfim focus:px-4 focus:py-3 focus:text-tinta">Pular para o conteúdo</a>
      <Faixa />
      <Cabecalho />
      <main id="conteudo">
        <Hero />
        {s.atendimento && <Atendimento />}
        {s.espaco && <Espaco />}
        {s.ondeQuando && <OndeQuando />}
        {s.comoFunciona && <ComoFunciona />}
        {s.duvidas && <Duvidas />}
        {s.contato && <Contato />}
        {s.agendar && <Agendar />}
        {s.ctaFinal && <CtaFinal />}
      </main>
      <Rodape />
      <WhatsappFixo />
    </>
  )
}
