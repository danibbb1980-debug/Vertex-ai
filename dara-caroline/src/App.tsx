import { CONFIG } from "./config";
import { Hero } from "./sections/Hero";
import {
  Atuacao,
  ComoFunciona,
  Contato,
  CtaFinal,
  Duvidas,
  Locais,
  Rodape,
  Sobre,
} from "./sections/Secoes";
import { Agendar } from "./sections/Agendar";
import { FaixaRascunho, Header, WhatsFixo } from "./sections/Moldura";

export default function App() {
  const s = CONFIG.secoes;
  return (
    <>
      <FaixaRascunho />
      <Header />
      <main id="conteudo" className={CONFIG.rascunho ? "pt-7" : ""}>
        <Hero />
        {s.atuacao && <Atuacao />}
        {s.locais && <Locais />}
        {s.sobre && <Sobre />}
        {s.comoFunciona && <ComoFunciona />}
        {s.faq && <Duvidas />}
        {s.contato && <Contato />}
        {s.agendar && <Agendar />}
        {s.ctaFinal && <CtaFinal />}
      </main>
      <Rodape />
      <WhatsFixo />
    </>
  );
}
