import { CONFIG } from "../config";
import { TituloSecao } from "./Movimento";

export function ComoFunciona() {
  const etapas = CONFIG.etapas;
  if (!etapas.length) return null;
  return (
    <section id="como-funciona" aria-labelledby="t-como" className="py-20 md:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-36">
            <p className="rotulo mb-5">Como funciona</p>
            <TituloSecao id="t-como">Do primeiro contato ao acompanhamento</TituloSecao>
            <p className="mt-6 max-w-sm text-tinta-2">As etapas variam conforme cada caso.</p>
          </div>
        </div>
        <ol className="relative lg:col-span-7">
          {/* fio vertical em onda ligando as etapas */}
          <svg className="absolute bottom-10 left-[1.6rem] top-10 w-4 md:left-[2.35rem]" viewBox="0 0 16 400" preserveAspectRatio="none" aria-hidden="true">
            <path d="M8 0 C 14 50, 2 100, 8 150 S 14 250, 8 300 S 2 370, 8 400" fill="none" stroke="#B05A3C" strokeWidth="1" vectorEffect="non-scaling-stroke" opacity="0.7" />
          </svg>
          {etapas.map((e, i) => (
            <li key={e.titulo} className="relative grid grid-cols-[3.25rem_1fr] gap-5 pb-12 last:pb-0 md:grid-cols-[4.75rem_1fr] md:gap-8 md:pb-16">
              <span className="relative z-10 flex h-[3.25rem] w-[3.25rem] items-center justify-center rounded-full bg-marfim font-display text-[1.9rem] text-musgo ring-1 ring-musgo/25 md:h-[4.75rem] md:w-[4.75rem] md:text-[2.6rem]" aria-hidden="true">
                {i + 1}
              </span>
              <div className="pt-2 md:pt-4">
                <h3 className="text-[clamp(1.5rem,2.6vw,2rem)] leading-tight tracking-[-0.01em]">
                  <span className="sr-only">Etapa {i + 1}: </span>{e.titulo}
                </h3>
                <p className="mt-3 max-w-[32rem] text-tinta">{e.texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
