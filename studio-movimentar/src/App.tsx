import { CONFIG } from "./config";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Atendimento } from "./components/Atendimento";
import { Espaco } from "./components/Espaco";
import { OndeQuando } from "./components/OndeQuando";
import { ComoFunciona } from "./components/ComoFunciona";
import { Duvidas } from "./components/Duvidas";
import { Contato } from "./components/Contato";
import { Agendar } from "./components/Agendar";
import { CtaFinal, Footer, WhatsFixos } from "./components/Final";

export default function App() {
  const s = CONFIG.secoes;
  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-deep focus:px-5 focus:py-3 focus:text-white">
        Pular para o conteúdo
      </a>
      <Header />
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
      <Footer />
      <WhatsFixos />
    </>
  );
}
