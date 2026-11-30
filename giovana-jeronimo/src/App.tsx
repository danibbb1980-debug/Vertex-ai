import { CONFIG } from './config';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Atendimento, ComoFunciona, Contato, CtaFinal, OndeAtendo, Sobre } from './components/Secoes';
import { Duvidas } from './components/Duvidas';
import { Agendar } from './components/Agendar';
import { Rodape, WhatsFixo } from './components/Rodape';

export default function App() {
  const s = CONFIG.secoes;
  return (
    <>
      <Header />
      <main id="conteudo" className="pb-20 md:pb-0">
        {s.hero && <Hero />}
        {s.atendimento && <Atendimento />}
        {s.ondeAtendo && <OndeAtendo />}
        {s.comoFunciona && <ComoFunciona />}
        {s.sobre && <Sobre />}
        {s.duvidas && <Duvidas />}
        {s.contato && <Contato />}
        {s.agendar && <Agendar />}
        {s.ctaFinal && <CtaFinal />}
      </main>
      <Rodape />
      <WhatsFixo />
    </>
  );
}
