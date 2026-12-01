import { CONFIG } from './config';
import { Agendar } from './components/Agendar';
import { Hero } from './components/Hero';
import { Atendimento, Clinica, ComoFunciona, Contato, CtaFinal, Duvidas, Rodape, WhatsAppFixo } from './components/Secoes';
import { FaixaRascunho, Topo } from './components/Topo';

export default function App() {
  const s = CONFIG.secoes;
  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-12 focus:z-[60] focus:rounded-full focus:bg-bordo focus:px-5 focus:py-3 focus:text-marfim">
        Pular para o conteúdo
      </a>
      <FaixaRascunho />
      <Topo />
      <main id="conteudo">
        <Hero />
        {s.atendimento && <Atendimento />}
        {s.clinica && <Clinica />}
        {s.comoFunciona && <ComoFunciona />}
        {s.duvidas && <Duvidas />}
        {s.contato && <Contato />}
        {s.agendar && <Agendar />}
        {s.ctaFinal && <CtaFinal />}
      </main>
      <Rodape />
      <WhatsAppFixo />
    </>
  );
}
