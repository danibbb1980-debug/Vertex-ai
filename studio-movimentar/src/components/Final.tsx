import { CONFIG, enderecoCompleto } from "../config";
import { waLink } from "../lib/whatsapp";
import { WavesTexture } from "./Espaco";
import { Container, SectionTitle, WhatsButton, WhatsIcon } from "./ui";

export function CtaFinal() {
  return (
    <section aria-labelledby="titulo-cta" className="on-dark relative overflow-hidden bg-deep py-24 text-white lg:py-32">
      <WavesTexture className="inset-x-0 top-0 h-full w-full opacity-80" />
      <Container className="relative">
        <SectionTitle
          id="titulo-cta"
          lines={["A porta", "está aberta."]}
          className="text-[clamp(3rem,10vw,7.5rem)] leading-[0.95] text-white"
          waveColor="var(--color-espuma)"
        />
        <div className="mt-12 flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:ml-[33%]">
          <WhatsButton variant="light" />
          {CONFIG.instagram?.url && (
            <a href={CONFIG.instagram.url} target="_blank" rel="noopener noreferrer" className="btn btn-outline-light">
              Ver no Instagram<span className="sr-only"> (abre em nova aba)</span>
            </a>
          )}
          {CONFIG.secoes.agendar && (
            <a href="#agendar" className="btn btn-outline-light">
              Solicitar agendamento
            </a>
          )}
        </div>
      </Container>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="on-dark bg-night pb-28 pt-16 text-white/85 md:pb-14">
      <Container className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <img src="/logo-movimentar-branca.svg" alt="Studio Movimentar, Saúde e Bem Estar" width="170" height="100" className="h-auto w-[170px]" loading="lazy" />
        </div>
        <div className="text-[0.95rem] lg:col-span-4">
          <p className="font-bold text-white">Endereço</p>
          <p className="mt-2">{enderecoCompleto()}</p>
          <a href={CONFIG.endereco.maps} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block py-2 underline underline-offset-4 hover:text-white">
            Como chegar<span className="sr-only"> (abre o Google Maps em nova aba)</span>
          </a>
        </div>
        <div className="text-[0.95rem] lg:col-span-4">
          <p className="font-bold text-white">Contato</p>
          <ul className="mt-2 space-y-1">
            <li>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="inline-block py-1.5 underline underline-offset-4 hover:text-white">
                WhatsApp {CONFIG.whatsappExibicao}
              </a>
            </li>
            <li>
              <a href={CONFIG.instagram.url} target="_blank" rel="noopener noreferrer" className="inline-block py-1.5 underline underline-offset-4 hover:text-white">
                Instagram {CONFIG.instagram.usuario}
              </a>
            </li>
            <li>
              <a href="/privacidade.html" className="inline-block py-1.5 underline underline-offset-4 hover:text-white">
                Privacidade
              </a>
            </li>
          </ul>
        </div>
        <p className="border-t border-white/15 pt-8 text-[0.88rem] text-white/70 lg:col-span-12">
          Conteúdo informativo, sem finalidade de diagnóstico. A indicação de cada atendimento depende de avaliação
          profissional.
        </p>
      </Container>
    </footer>
  );
}

/** Barra fixa no celular e botão flutuante discreto no desktop */
export function WhatsFixos() {
  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-sm md:hidden">
        <WhatsButton className="w-full" />
      </div>
      <a
        href={waLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Agendar pelo WhatsApp (abre em nova aba)"
        className="fixed bottom-6 right-6 z-30 hidden h-14 w-14 items-center justify-center rounded-full bg-deep text-white shadow-[0_6px_20px_rgb(15_42_74/0.25)] transition-colors hover:bg-night md:flex"
      >
        <WhatsIcon className="h-6 w-6" />
      </a>
    </>
  );
}
