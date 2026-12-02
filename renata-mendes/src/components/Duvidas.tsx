import { useId, useState } from "react";
import { CONFIG } from "../config";
import { TituloSecao } from "./Movimento";

export function Duvidas() {
  const [aberta, setAberta] = useState<number | null>(0);
  const base = useId();
  if (!CONFIG.faq.length) return null;
  return (
    <section id="duvidas" aria-labelledby="t-duvidas" className="border-t border-areia py-20 md:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <p className="rotulo mb-5">Dúvidas</p>
          <TituloSecao id="t-duvidas">Perguntas frequentes</TituloSecao>
        </div>
        <div className="lg:col-span-8">
          <ul className="border-t border-musgo/20">
            {CONFIG.faq.map((f, i) => {
              const ab = aberta === i;
              const bid = `${base}-b-${i}`;
              const pid = `${base}-p-${i}`;
              return (
                <li key={f.p} className="border-b border-musgo/20">
                  <h3 className="font-sans">
                    <button
                      id={bid}
                      type="button"
                      aria-expanded={ab}
                      aria-controls={pid}
                      onClick={() => setAberta(ab ? null : i)}
                      className="group flex w-full min-h-14 items-center justify-between gap-6 py-5 text-left text-[1.1rem] font-semibold text-musgo"
                    >
                      <span>{f.p}</span>
                      <span className="relative h-4 w-4 shrink-0" aria-hidden="true">
                        <span className="absolute left-0 top-1/2 h-px w-4 bg-argila" />
                        <span className={`absolute left-1/2 top-0 h-4 w-px bg-argila transition-transform duration-300 motion-reduce:transition-none ${ab ? "scale-y-0" : ""}`} />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={pid}
                    role="region"
                    aria-labelledby={bid}
                    className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${ab ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                    inert={!ab}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-[40rem] pb-6 text-tinta">{f.r}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
