import { CONFIG } from './config'
import { Cabecalho, Hero } from './components/Topo'
import { Atendimento, Clinica, ComoFunciona, Contato, CtaFinal, Duvidas, Profissionais, Rodape, WhatsFixo } from './components/Secoes'
import { Agendar } from './components/Agendar'

export function App() {
  const s = CONFIG.secoes
  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-floresta focus:px-5 focus:py-3 focus:text-white">
        Pular para o conteúdo
      </a>
      <Cabecalho />
      <main id="conteudo">
        <Hero />
        {s.atendimento && <Atendimento />}
        {s.clinica && <Clinica />}
        {s.profissionais && <Profissionais />}
        {s.comoFunciona && <ComoFunciona />}
        {s.duvidas && <Duvidas />}
        {s.agendar && <Agendar />}
        {s.contato && <Contato />}
        {s.ctaFinal && <CtaFinal />}
      </main>
      <Rodape />
      <WhatsFixo />
    </>
  )
}
