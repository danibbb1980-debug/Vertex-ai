import { CONFIG } from "../config";
import { enderecoLinha } from "../lib/contato";
import { resumoHorarios } from "../lib/horarios";
import { BotaoWhatsapp, Imagem, Recipiente, temFoto } from "./ui";

/**
 * A trajetória: um arco que nasce embaixo à esquerda do nome, passa por trás de MOVIMENTO
 * e termina num ponto no alto à direita. Fica ancorado ao bloco do nome, que mantém a mesma
 * proporção em qualquer largura (as fontes do nome crescem com a viewport).
 */
function Trajetoria() {
  return (
    <svg
      className="trajetoria pointer-events-none absolute inset-0 -z-10 size-full overflow-visible"
      viewBox="0 0 420 100"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M -40 150 C 40 140, 110 90, 190 52 S 340 -4, 432 -14"
        fill="none"
        stroke="var(--color-salvia)"
        strokeLinecap="round"
        pathLength={1}
      />
      <ellipse
        cx="432"
        cy="-14"
        rx="1.6"
        ry="1.6"
        fill="var(--color-salvia)"
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
      />
    </svg>
  );
}

export function Hero() {
  const foto = CONFIG.fotos.hero;
  const comFoto = temFoto(foto);
  const h = resumoHorarios().find((x) => x.faixa !== "Fechado");
  return (
    <section
      id="inicio"
      aria-labelledby="titulo-hero"
      className="relative overflow-hidden pb-16 md:pb-24"
      style={{ paddingTop: "calc(var(--faixa) + var(--header) + clamp(2rem, 6vw, 4.5rem))" }}
    >
      <Recipiente className="relative">
        <p className="rotulo text-ardosia">
          {CONFIG.marca.descritor} · {CONFIG.endereco.cidade} - {CONFIG.endereco.uf}
        </p>

        <h1 id="titulo-hero" className="mt-6 md:mt-8">
          <span className="sr-only">
            {CONFIG.marca.nome}, {CONFIG.marca.descritor} no {CONFIG.endereco.bairro}, em {CONFIG.endereco.cidade}
          </span>
          <span aria-hidden="true" className="display relative isolate inline-block text-petroleo">
            <Trajetoria />
            <span className="mascara text-[clamp(2.6rem,11.4vw,8.4rem)] tracking-[-0.012em]">
              <span>{CONFIG.marca.linha1}</span>
            </span>
            <span
              className="mascara mt-[0.35em] text-[clamp(1.45rem,5.9vw,4.1rem)] tracking-[0.24em] text-salvia"
              style={{ ["--atraso" as string]: "0.35s" }}
            >
              <span>{CONFIG.marca.linha2}</span>
            </span>
          </span>
        </h1>

        <div
          className={`mt-10 grid gap-10 md:mt-14 ${
            comFoto ? "md:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] md:items-start lg:gap-16" : ""
          }`}
        >
          <div className="max-w-[34rem]">
            <p className="text-[1.2rem] leading-relaxed text-tinta md:text-[1.32rem]">
              {h ? (
                <>
                  Atendimento de {h.dias.toLowerCase()}, das {h.faixa}.{" "}
                </>
              ) : null}
              Peça o seu horário pelo WhatsApp.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <BotaoWhatsapp />
              {CONFIG.secoes.clinica && (
                <a href="#clinica" className="btn btn-contorno">
                  Conhecer a clínica
                </a>
              )}
            </div>
            <p className="mt-10 border-t border-fio pt-5 text-[0.95rem] text-ardosia">
              {enderecoLinha()}
              <br />
              {CONFIG.endereco.bairro}, {CONFIG.endereco.cidade} - {CONFIG.endereco.uf}
            </p>
          </div>
          {comFoto && (
            <Imagem
              foto={foto}
              prioridade
              legenda={false}
              proporcao="aspect-[4/5] md:aspect-[5/6]"
              sizes="(min-width: 768px) 45vw, 100vw"
              className="md:-mt-6 lg:-mt-24"
            />
          )}
        </div>
      </Recipiente>
    </section>
  );
}
