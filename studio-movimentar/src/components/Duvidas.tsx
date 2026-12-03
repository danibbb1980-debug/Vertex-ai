import { useId, useState } from "react";
import { AnimatePresence, m as motion, useReducedMotion } from "motion/react";
import { CONFIG } from "../config";
import { Container, SectionTitle } from "./ui";

function Item({ p, r }: { p: string; r: string }) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const id = useId();
  return (
    <li className="border-b border-line">
      <h3 className="font-sans text-base tracking-normal">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-r`}
          id={`${id}-p`}
          onClick={() => setOpen((v) => !v)}
          className="group flex min-h-16 w-full items-start gap-5 py-5 text-left"
        >
          <span className="flex-1 font-serif text-[1.4rem] leading-snug text-ink group-hover:text-deep sm:text-[1.6rem]">
            {p}
          </span>
          <span aria-hidden="true" className="relative mt-2 h-4 w-4 shrink-0 text-deep">
            <span className="absolute left-0 top-1/2 h-px w-4 bg-current" />
            <span className={`absolute left-1/2 top-0 h-4 w-px bg-current transition-transform duration-300 ${open ? "scale-y-0" : ""}`} />
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`${id}-r`}
            role="region"
            aria-labelledby={`${id}-p`}
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="max-w-[60ch] pb-7 pr-8 text-ink-soft">{r}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

export function Duvidas() {
  if (!CONFIG.faq.length) return null;
  return (
    <section id="duvidas" aria-labelledby="titulo-duvidas" className="py-20 lg:py-32">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-36">
            <p className="label mb-5">Dúvidas frequentes</p>
            <SectionTitle id="titulo-duvidas" lines={["Antes de", "agendar."]} className="text-[clamp(2.3rem,3.6vw,3rem)] text-deep" />
            <p className="mt-6 max-w-[34ch] text-ink-soft">
              Respostas gerais. O que depende do seu caso é conversado na avaliação.
            </p>
          </div>
        </div>
        <ul className="border-t border-deep lg:col-span-8 lg:col-start-5">
          {CONFIG.faq.map((f) => (
            <Item key={f.p} p={f.p} r={f.r} />
          ))}
        </ul>
      </Container>
    </section>
  );
}
