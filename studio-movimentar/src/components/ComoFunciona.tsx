import { useRef } from "react";
import { m as motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { CONFIG } from "../config";
import { Container, SectionTitle } from "./ui";

export function ComoFunciona() {
  const etapas = CONFIG.etapas;
  const listRef = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  if (!etapas.length) return null;

  return (
    <section id="como-funciona" aria-labelledby="titulo-como" className="bg-mist py-20 lg:py-32">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-36">
            <p className="label mb-5">Como funciona</p>
            <SectionTitle
              id="titulo-como"
              lines={["Do primeiro", "contato ao", "acompanhamento."]}
              className="text-[clamp(2.3rem,3.6vw,3rem)] text-deep"
              waveColor="var(--color-verde)"
            />
            <p className="mt-6 text-ink-soft">As etapas variam conforme cada caso.</p>
          </div>
        </div>

        <ol ref={listRef} className="relative lg:col-span-7 lg:col-start-6">
          {/* trilho e progresso da linha do tempo */}
          <span aria-hidden="true" className="absolute bottom-6 left-[1.6rem] top-6 w-px bg-deep/15 sm:left-[2.4rem]" />
          <motion.span
            aria-hidden="true"
            style={{ scaleY: reduce ? 1 : scaleY }}
            className="absolute bottom-6 left-[1.6rem] top-6 w-px origin-top bg-deep sm:left-[2.4rem]"
          />
          {etapas.map((et, i) => (
            <li key={et.titulo} className="relative grid grid-cols-[3.2rem_1fr] gap-5 pb-14 last:pb-0 sm:grid-cols-[4.8rem_1fr] sm:gap-8">
              <span
                aria-hidden="true"
                className="relative z-10 flex h-[3.2rem] w-[3.2rem] items-center justify-center rounded-full border border-deep bg-mist font-serif text-[1.5rem] text-deep sm:h-[4.8rem] sm:w-[4.8rem] sm:text-[2.2rem]"
              >
                {i + 1}
              </span>
              <div className="pt-2 sm:pt-4">
                <h3 className="text-[clamp(1.6rem,3.4vw,2.3rem)] text-ink">
                  <span className="sr-only">Etapa {i + 1}: </span>
                  {et.titulo}
                </h3>
                <p className="mt-2 max-w-[44ch] text-ink-soft">{et.texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
