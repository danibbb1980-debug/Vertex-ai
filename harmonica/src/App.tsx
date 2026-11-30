import { CONFIG, temWhatsapp } from "./config";
import { BarraCelular, Cabecalho, FaixaRascunho } from "./components/Topo";
import { Hero } from "./components/Hero";
import { ComoFunciona, Contato, CtaFinal, Duvidas, Equipe, Espaco, Estudio, Galeria, Rodape } from "./components/Secoes";
import { Agendar } from "./components/Agendar";

export default function App() {
  const s = CONFIG.secoes;
  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:top-12 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-cafe focus:px-5 focus:py-3 focus:text-areia">
        Pular para o conteúdo
      </a>
      <FaixaRascunho />
      <Cabecalho />
      <main id="conteudo">
        <Hero />
        {s.estudio && <Estudio />}
        {s.galeria && <Galeria />}
        {s.comoFunciona && <ComoFunciona />}
        {s.espaco && <Espaco />}
        {s.equipe && <Equipe />}
        {s.duvidas && <Duvidas />}
        {s.agendar && temWhatsapp && <Agendar />}
        {s.contato && <Contato />}
        {s.ctaFinal && <CtaFinal />}
      </main>
      <Rodape />
      <BarraCelular />
    </>
  );
}
