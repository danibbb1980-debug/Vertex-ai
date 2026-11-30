import { CONFIG } from "../config";
import { Mark } from "../brand/Mark";
import { waLink } from "../lib/whatsapp";
import { ExtLink, WaIcon } from "./ui";

/**
 * Momento de assinatura: o "A" aparece grande, um anel azul fino se desenha uma vez
 * ao redor dele (~1,8 s), o nome entra por máscara e o anel recua para tom sobre tom.
 * Tudo em CSS (index.css); com prefers-reduced-motion o estado final já aparece.
 */
export function Hero() {
  const linhas = ["Arca", "Fisioterapia", "Especializada"];
  return (
    <section
      id="inicio"
      aria-labelledby="titulo-inicio"
      className="relative overflow-hidden bg-ink text-paper"
      style={{ paddingTop: "calc(var(--bar-h) + 4rem)" }}
    >
      <div className="wrap relative grid grid-cols-1 items-center gap-y-6 pb-16 pt-8 md:grid-cols-12 md:pb-24 md:pt-14 lg:min-h-[min(860px,calc(100svh-30px))]">
        {/* Marca + anel */}
        <div className="relative order-1 mx-auto w-[min(64vw,300px)] md:order-2 md:col-span-5 md:col-start-8 md:w-full md:max-w-[460px]">
          <div className="relative aspect-square">
            <svg
              viewBox="0 0 400 400"
              className="hero-ring absolute inset-0 h-full w-full overflow-visible"
              aria-hidden="true"
            >
              <circle
                cx="200"
                cy="200"
                r="196"
                fill="none"
                stroke="var(--color-arc)"
                strokeWidth="1.6"
                pathLength={1}
                transform="rotate(-90 200 200)"
              />
            </svg>
            <div className="hero-mark absolute inset-[17%] flex items-center justify-center">
              <Mark className="h-auto w-full text-paper" />
            </div>
          </div>
        </div>

        {/* Texto */}
        <div className="relative order-2 md:order-1 md:col-span-7">
          <p className="label hero-fade mb-6 text-mist md:mb-8" style={{ ["--d" as string]: "0.35s" }}>
            {CONFIG.cidade} - {CONFIG.uf}
          </p>
          <h1 id="titulo-inicio" className="display-xl">
            {linhas.map((l, i) => (
              <span key={l} className="hero-line block overflow-y-clip pb-[0.06em]" style={{ ["--i" as string]: i }}>
                <span>{l}</span>
                {i < linhas.length - 1 ? " " : ""}
              </span>
            ))}
          </h1>
          <p
            className="hero-fade nums mt-7 text-[0.9375rem] text-mist"
            style={{ ["--d" as string]: "1.05s" }}
          >
            {CONFIG.profissional.nome} · {CONFIG.profissional.cargo} ·{" "}
            <span className="whitespace-nowrap">{CONFIG.profissional.registro}</span>
          </p>
          <p
            className="hero-fade mt-5 max-w-[34rem] text-[1.125rem] leading-relaxed text-paper/90"
            style={{ ["--d" as string]: "1.15s" }}
          >
            Fisioterapia ortopédica, traumatológica e esportiva, na clínica ou em casa. Peça o seu
            horário pelo WhatsApp.
          </p>
          <div
            className="hero-fade mt-9 flex flex-col gap-3 sm:flex-row"
            style={{ ["--d" as string]: "1.25s" }}
          >
            <ExtLink href={waLink()} className="btn btn-solid-light">
              <WaIcon />
              Agendar pelo WhatsApp
            </ExtLink>
            {CONFIG.secoes.atuacao && (
              <a href="#atuacao" className="btn btn-line-light">
                Conhecer a atuação
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
