import { LazyMotion, domAnimation, m as motion, useReducedMotion } from "motion/react";
import { CONFIG, linkAgendar, rotuloAgendar, temWhatsapp } from "../config";
import { MARK } from "../brand/Logo";
import { Foto, Icone } from "./ui";

// Linha que atravessa a tela e termina no traço em S da marca (coordenadas da marca).
const LINHA = `M 1400 110 C 1000 196, 520 180, 200 166 C 60 160, -40 140, -42 74 C -44 24, -6 -10, 38 5 ${MARK.spine.replace(/^M38 5 /, "")}`;

export function Hero() {
  const reduzir = useReducedMotion();
  const ease = [0.65, 0, 0.25, 1] as const;
  return (
    <LazyMotion features={domAnimation} strict>
    <section id="inicio" className="relative overflow-hidden pt-[calc(var(--faixa)+6.5rem)] pb-16 sm:pb-24 lg:pt-[calc(var(--faixa)+8rem)]">
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-12 px-4 sm:px-8 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7 lg:pt-6">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
            <p className="rotulo text-cafe/80">Pilates · {CONFIG.endereco.cidade} - {CONFIG.endereco.uf}</p>
            {CONFIG.desde && (
              <span className="rounded-full border border-terracota/60 px-3 py-1 text-[0.8rem] font-medium text-cafe">
                Desde {CONFIG.desde}
              </span>
            )}
          </div>

          <div className="mt-10 flex items-start gap-3 sm:gap-6">
            <svg
              viewBox="0 -2 90 158"
              className="relative z-10 mt-[0.3em] h-[clamp(7.5rem,24vw,14rem)] w-auto shrink-0 overflow-visible text-cafe"
              aria-hidden="true"
            >
              <motion.path
                d={LINHA}
                fill="none"
                stroke="var(--color-terracota)"
                strokeWidth={1.1}
                strokeLinecap="round"
                initial={reduzir ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.8, ease }}
                style={{ opacity: 0.7 }}
              />
              <motion.g
                fill="currentColor"
                initial={reduzir ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.45, duration: 0.7 }}
              >
                <path d={MARK.upper} />
                <path d={MARK.lower} />
              </motion.g>
              <motion.circle
                {...MARK.dot}
                fill="currentColor"
                initial={reduzir ? false : { scale: 0 }}
                animate={{ scale: 1 }}
                style={{ transformOrigin: "50px 14px" }}
                transition={{ delay: 1.7, type: "spring", stiffness: 260, damping: 16 }}
              />
            </svg>
            <h1 className="display text-[clamp(3.5rem,14.5vw,7.6rem)] tracking-[-0.025em]">
              {["Harmônica", "Pilates"].map((p, i) => (
                <span className="linha" key={p}>
                  <motion.span
                    className="block"
                    initial={reduzir ? false : { y: "105%" }}
                    animate={{ y: 0 }}
                    transition={{ delay: 0.5 + i * 0.12, duration: 1, ease: [0.2, 0.7, 0.1, 1] }}
                  >
                    {p}
                  </motion.span>
                </span>
              ))}
            </h1>
          </div>

          <p className="mt-10 max-w-[30ch] text-[1.25rem] leading-snug text-cafe sm:text-[1.4rem] lg:ml-[clamp(4rem,10vw,9rem)]">
            {CONFIG.assinatura}
          </p>
          <div className="mt-8 flex flex-wrap gap-3 lg:ml-[clamp(4rem,10vw,9rem)]">
            <a href={linkAgendar} className="btn btn-cheio" {...(temWhatsapp ? { target: "_blank", rel: "noopener" } : {})}>
              {temWhatsapp ? <Icone.whatsapp className="size-5" /> : <Icone.telefone className="size-5" />}
              {rotuloAgendar}
            </a>
            <a href="#estudio" className="btn btn-linha text-cafe">Conhecer o estúdio</a>
          </div>
        </div>

        <figure className="relative lg:col-span-5 lg:mt-2">
          <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-linho lg:aspect-[3/4]">
            <Foto
              nome="sala-chair"
              prioridade
              largura={1100}
              altura={1458}
              sizes="(min-width: 1024px) 40vw, 92vw"
              alt="Sala do estúdio com cadeiras de Pilates em madeira enfileiradas, espelhos e arandelas na parede cor de terracota e piso de taco"
            />
          </div>
          <figcaption className="mt-3 flex items-baseline justify-between gap-4 text-sm text-cinza">
            <span>Sala de aparelhos</span>
            <span>{CONFIG.endereco.rua}</span>
          </figcaption>
        </figure>
      </div>
    </section>
    </LazyMotion>
  );
}
