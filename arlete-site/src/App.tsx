import { CONFIG } from "./config";
import { Header, Hero } from "./components/Topo";
import { Atuacao, ComoFunciona, Contato, CtaFinal, Duvidas, OndeQuando, Sobre } from "./components/Secoes";
import { Agendar } from "./components/Agendar";
import { AcoesFixas, Rodape } from "./components/Rodape";

export default function App() {
  const s = CONFIG.secoes;
  return (
    <>
      <a className="pular" href="#conteudo">
        Pular para o conteúdo
      </a>
      {CONFIG.rascunho && (
        <div className="faixa-rascunho" role="note">
          Rascunho para avaliação. Informações sujeitas a confirmação.
        </div>
      )}
      <Header />
      <main id="conteudo" tabIndex={-1} className="outline-none">
        <Hero />
        {s.atuacao && <Atuacao />}
        {s.sobre && <Sobre />}
        {s.ondeQuando && <OndeQuando />}
        {s.comoFunciona && <ComoFunciona />}
        {s.duvidas && <Duvidas />}
        {s.contato && <Contato />}
        {s.agendar && <Agendar />}
        {s.ctaFinal && <CtaFinal />}
      </main>
      <Rodape />
      <AcoesFixas />
    </>
  );
}
