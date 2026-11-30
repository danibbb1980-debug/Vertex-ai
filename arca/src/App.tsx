import { LazyMotion, MotionConfig } from "motion/react";
import { CONFIG } from "./config";
import { Top } from "./components/Top";
import { Hero } from "./components/Hero";
import { Atuacao } from "./components/Atuacao";
import { Atendimento } from "./components/Atendimento";
import { Espaco, Sobre } from "./components/Sobre";
import { ComoFunciona } from "./components/ComoFunciona";
import { Duvidas } from "./components/Duvidas";
import { Contato } from "./components/Contato";
import { Agendar } from "./components/Agendar";
import { CtaFinal, Rodape, WaFixo } from "./components/Fim";

export default function App() {
  const s = CONFIG.secoes;
  return (
    <LazyMotion features={() => import("./lib/motion-features").then((r) => r.default)} strict>
      <MotionConfig reducedMotion="user">
        <a
          href="#conteudo"
          className="sr-only z-[60] rounded-lg bg-paper px-5 py-4 text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Pular para o conteúdo
        </a>
        <Top />
        <main id="conteudo">
          <Hero />
          {s.atuacao && <Atuacao />}
          {s.atendimento && <Atendimento />}
          {s.espaco && <Espaco />}
          {s.sobre && <Sobre />}
          {s.comoFunciona && <ComoFunciona />}
          {s.duvidas && <Duvidas />}
          {s.contato && <Contato />}
          {s.agendar && <Agendar />}
          {s.ctaFinal && <CtaFinal />}
        </main>
        <Rodape />
        <WaFixo />
      </MotionConfig>
    </LazyMotion>
  );
}
