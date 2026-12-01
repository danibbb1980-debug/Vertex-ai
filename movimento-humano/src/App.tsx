import { CONFIG } from "./config";
import { Agendar } from "./components/Agendar";
import { Duvidas } from "./components/Duvidas";
import { Contato, CtaFinal, Rodape } from "./components/Final";
import { Hero } from "./components/Hero";
import { Atendimento, Clinica, ComoFunciona } from "./components/Secoes";
import { Cabecalho, FaixaRascunho, WhatsappFixo } from "./components/Topo";

export default function App() {
  const s = CONFIG.secoes;
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-12 focus:z-[60] focus:rounded-full focus:bg-petroleo focus:px-5 focus:py-3 focus:text-white"
      >
        Pular para o conteúdo
      </a>
      <FaixaRascunho />
      <Cabecalho />
      <main id="conteudo">
        <Hero />
        {s.atendimento && <Atendimento />}
        {s.clinica && <Clinica />}
        {s.comoFunciona && <ComoFunciona />}
        {s.duvidas && <Duvidas />}
        {s.agendar && <Agendar />}
        {s.contato && <Contato />}
        {s.ctaFinal && <CtaFinal />}
      </main>
      <Rodape />
      <WhatsappFixo />
    </>
  );
}
