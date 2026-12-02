import * as m from "motion/react-m";
import { useReducedMotion } from "motion/react";
import { CONFIG, waLink } from "../config";
import { BotaoWhats } from "./Movimento";

const EXPO = [0.19, 1, 0.22, 1] as const;
const FLUXO =
  "M-40 250 C 120 120, 260 120, 380 210 S 620 330, 760 230 S 1000 80, 1140 170 S 1360 300, 1480 210";

export function Hero() {
  const reduzido = useReducedMotion();
  const p = CONFIG.profissional;
  const linha = (i: number) => ({
    initial: reduzido ? false : { y: "108%" },
    animate: { y: "0%" },
    transition: { duration: 1.1, delay: 0.35 + i * 0.12, ease: EXPO },
  });

  return (
    <section id="inicio" className="relative overflow-hidden pb-16 pt-[8.5rem] md:pb-24 md:pt-[10.5rem]">
      {/* Assinatura: "o fluxo", uma linha contínua que se desenha uma vez atrás do nome */}
      <svg viewBox="0 0 1440 420" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-[9.5rem] h-[16rem] w-full md:top-[11rem] md:h-[22rem]" aria-hidden="true">
        <m.path
          d={FLUXO}
          fill="none"
          stroke="#B05A3C"
          strokeWidth="1.3"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          initial={reduzido ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.8, ease: [0.65, 0, 0.35, 1] }}
        />
      </svg>

      <div className="wrap relative grid items-end gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <p className="rotulo">Fisioterapia · Contagem - MG</p>
          <h1 className="mt-6 font-display text-[clamp(4rem,15vw,9.5rem)] leading-[0.88] tracking-[-0.035em] text-musgo">
            <span className="mascara block"><m.span className="block" {...linha(0)}>Renata</m.span></span>
            <span className="mascara block pl-[0.55em]"><m.span className="block" {...linha(1)}>Mendes</m.span></span>
          </h1>
          {(p.titulo || p.crefito) && (
            <p className="mt-7 text-[1.05rem] font-semibold text-musgo">
              {[p.titulo, p.crefito].filter(Boolean).join(" · ")}
            </p>
          )}
          <p className="mt-4 max-w-[34rem] text-[1.125rem] text-tinta">
            Atendimento individual no bairro Riacho das Pedras, em Contagem. Peça o seu horário pelo WhatsApp.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <BotaoWhats href={waLink()}>Agendar pelo WhatsApp</BotaoWhats>
            {CONFIG.secoes.atendimento && (
              <a href="#atendimento" className="btn btn-fio">Conhecer o atendimento</a>
            )}
          </div>
        </div>

        {CONFIG.foto.hero && (
          <figure className="relative lg:col-span-5">
            <div className="absolute -bottom-5 -right-3 top-10 left-8 rounded-[18px] bg-areia md:-right-5" aria-hidden="true" />
            <img
              src={CONFIG.foto.hero}
              alt={CONFIG.foto.heroAlt}
              width={880}
              height={680}
              fetchPriority="high"
              className="relative aspect-[880/680] w-full rounded-[18px] object-cover"
            />
            <figcaption className="relative mt-8 flex items-center gap-3 text-[0.9rem] text-tinta-2">
              <span className="h-px w-10 bg-argila" aria-hidden="true" />
              {CONFIG.endereco.bairro}, {CONFIG.endereco.cidade}
            </figcaption>
          </figure>
        )}
      </div>
    </section>
  );
}
