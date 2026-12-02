import { LazyMotion, domAnimation } from "motion/react";
import { CONFIG } from "./config";
import { Topo } from "./components/Topo";
import { Hero } from "./components/Hero";
import { Atendimento } from "./components/Atendimento";
import { Sobre } from "./components/Sobre";
import { Contato } from "./components/Contato";
import { ComoFunciona } from "./components/ComoFunciona";
import { Duvidas } from "./components/Duvidas";
import { Agendar } from "./components/Agendar";
import { CtaFinal, Rodape, WhatsFlutuante } from "./components/Final";

export default function App() {
  const s = CONFIG.secoes;
  return (
    <LazyMotion features={domAnimation} strict>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-14 focus:z-50 focus:rounded-full focus:bg-musgo focus:px-5 focus:py-3 focus:text-marfim">
        Pular para o conteúdo
      </a>
      <Topo />
      <main id="conteudo">
        <Hero />
        {s.atendimento && <Atendimento />}
        {s.sobre && <Sobre />}
        {s.comoFunciona && <ComoFunciona />}
        {s.ondeQuando && <Contato />}
        {s.duvidas && <Duvidas />}
        {s.agendar && <Agendar />}
        {s.ctaFinal && <CtaFinal />}
      </main>
      <Rodape />
      <WhatsFlutuante />
    </LazyMotion>
  );
}
