import { useEffect, useRef } from "react";
import { SectionTitle } from "./ui";

const ETAPAS = [
  {
    t: "Contato pelo WhatsApp",
    d: "Você manda uma mensagem, conta o que precisa e combina dia, horário e local.",
  },
  {
    t: "Avaliação individual",
    d: "Na primeira consulta, a fisioterapeuta conversa sobre o seu histórico e faz a avaliação física.",
  },
  {
    t: "Plano explicado com clareza",
    d: "A partir da avaliação, ela explica o que propõe, com que frequência e por quê.",
  },
  {
    t: "Acompanhamento",
    d: "As sessões seguem o plano, que é revisto ao longo do acompanhamento.",
  },
];

export function ComoFunciona() {
  const lista = useRef<HTMLOListElement>(null);
  const barra = useRef<HTMLSpanElement>(null);

  // Progresso ligado à rolagem: só transform, e só enquanto a lista está na viewport.
  useEffect(() => {
    const ol = lista.current;
    const el = barra.current;
    if (!ol || !el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.transform = "scaleY(1)";
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = ol.getBoundingClientRect();
      const vh = window.innerHeight;
      const ini = vh * 0.75; // topo da lista a 75% da tela
      const fim = vh * 0.6; // fim da lista a 60% da tela
      const p = (ini - r.top) / (r.height - fim + ini);
      el.style.transform = `scaleY(${Math.min(1, Math.max(0, p))})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        window.addEventListener("scroll", onScroll, { passive: true });
        update();
      } else window.removeEventListener("scroll", onScroll);
    });
    io.observe(ol);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      id="como-funciona"
      aria-labelledby="titulo-como"
      className="border-t border-ink/10 bg-paper-2 py-24 md:py-36"
    >
      <div className="wrap grid grid-cols-1 gap-y-14 md:grid-cols-12 md:gap-x-10">
        <div className="md:col-span-5">
          <SectionTitle id="titulo-como" label="Como funciona" lines={["Do primeiro", "contato ao", "acompanhamento."]} />
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <ol ref={lista} className="relative">
            {/* trilho + progresso (só transform: scaleY) */}
            <span className="absolute bottom-6 left-[1.35rem] top-6 w-px bg-ink/15" aria-hidden="true" />
            <span
              ref={barra}
              className="absolute bottom-6 left-[1.35rem] top-6 w-px origin-top bg-arc transition-transform duration-150 ease-out"
              style={{ transform: "scaleY(0)" }}
              aria-hidden="true"
            />
            {ETAPAS.map((e, i) => (
              <li key={e.t} className="relative grid grid-cols-[2.75rem_1fr] gap-x-6 pb-12 last:pb-0 sm:gap-x-9">
                <span
                  className="font-display nums relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-ink/20 bg-paper-2 text-[1.35rem] leading-none"
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <div className="pt-1.5">
                  <h3 className="font-display text-[1.6rem] leading-tight sm:text-[1.9rem]">{e.t}</h3>
                  <p className="mt-2 max-w-[30rem] text-ink/80">{e.d}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-12 pl-[4.25rem] text-[0.9375rem] text-stone sm:pl-[5rem]">
            As etapas variam conforme cada caso.
          </p>
        </div>
      </div>
    </section>
  );
}
