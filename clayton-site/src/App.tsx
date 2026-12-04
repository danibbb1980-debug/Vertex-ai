import { LazyMotion, domAnimation } from 'motion/react'
import { Topo, WhatsappFixo } from './components/Topo'
import { Hero } from './components/Hero'
import { Atuacao, ComoFunciona, Contato, CtaFinal, Duvidas, OndeQuando, Rodape, Sobre } from './components/Secoes'
import { Agendar } from './components/Agendar'

export default function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <Topo />
      <main id="conteudo" className="pb-[84px] md:pb-0">
        <Hero />
        <Atuacao />
        <Sobre />
        <ComoFunciona />
        <OndeQuando />
        <Duvidas />
        <Agendar />
        <Contato />
        <CtaFinal />
      </main>
      <Rodape />
      <WhatsappFixo />
    </LazyMotion>
  )
}
