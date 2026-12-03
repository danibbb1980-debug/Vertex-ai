import { useLayoutEffect, useRef, useState } from "react";
import { CONFIG } from "../config";
import { Container, WhatsButton } from "./ui";

/** Arco em fio que se desenha e se abre ao meio. Desenhado nas medidas reais do contêiner (sem distorção). */
function Door() {
  const ref = useRef<SVGSVGElement>(null);
  const [size, setSize] = useState({ w: 400, h: 500 });
  useLayoutEffect(() => {
    const el = ref.current?.parentElement;
    if (!el) return;
    const update = () => setSize({ w: el.clientWidth || 400, h: el.clientHeight || 500 });
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const { w, h } = size;
  const s = 1; // meia espessura de margem
  const r = w / 2 - s;
  const cx = w / 2;
  const common = {
    fill: "none",
    stroke: "var(--color-azul)",
    strokeWidth: 1.4,
    pathLength: 1,
    className: "door-path",
  };
  return (
    <svg ref={ref} viewBox={`0 0 ${w} ${h}`} className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
      <g className="door-half door-half--l">
        <path {...common} d={`M${cx} ${s} A${r} ${r} 0 0 0 ${s} ${r + s} V${h}`} />
      </g>
      <g className="door-half door-half--r">
        <path {...common} d={`M${cx} ${s} A${r} ${r} 0 0 1 ${w - s} ${r + s} V${h}`} />
      </g>
    </svg>
  );
}

export function Hero() {
  return (
    <section id="topo" aria-labelledby="titulo-hero" className="relative pb-16 pt-6 sm:pt-10 lg:pb-24 lg:pt-14">
      <Container className="grid gap-y-8 lg:grid-cols-12 lg:grid-rows-[1fr_auto_auto] lg:gap-x-10 lg:gap-y-0">
        <div className="relative mx-auto aspect-[1/1.08] w-full max-w-[540px] [--door-gap:12px] sm:aspect-[4/5] sm:[--door-gap:24px] lg:col-span-7 lg:col-start-6 lg:row-span-3 lg:row-start-1 lg:mr-0">
          <Door />
          <div className="absolute inset-x-0 bottom-[14%] top-[36%] flex items-center justify-center">
            <h1
              id="titulo-hero"
              className="text-center text-deep text-[clamp(3rem,13vw,6.4rem)] leading-[0.95] tracking-[-0.035em]"
            >
              <span className="block overflow-hidden pb-[0.08em]">
                <span className="door-word" style={{ animationDelay: "1.85s" }}>Studio</span>
              </span>
              <span className="block overflow-hidden pb-[0.08em]">
                <span className="door-word" style={{ animationDelay: "1.97s" }}>Movimentar</span>
              </span>
            </h1>
          </div>
          <p
            className="door-fade absolute inset-x-0 bottom-[5%] text-center text-[0.78rem] font-bold tracking-[0.28em] text-verde-texto"
            style={{ animationDelay: "2.3s" }}
            aria-hidden="true"
          >
            {CONFIG.marca.complemento.toUpperCase()}
          </p>
        </div>

        <p className="label door-fade order-first lg:col-span-5 lg:row-start-2" style={{ animationDelay: ".1s" }}>
          Pilates, fisioterapia e bem-estar · Contagem - MG
        </p>
        <div className="lg:col-span-5 lg:row-start-3 lg:pb-[6%]">
          <HeroTexto />
        </div>
      </Container>
    </section>
  );
}

function HeroTexto() {
  return (
    <>
      <p className="max-w-[34ch] text-[1.15rem] leading-relaxed text-ink sm:text-[1.25rem] lg:mt-6">
        Pilates, fisioterapia e bem-estar em uma casa acolhedora no bairro Europa, em Contagem. Peça o seu horário
        pelo WhatsApp.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <WhatsButton />
        {CONFIG.secoes.atendimento && (
          <a href="#atendimento" className="btn btn-ghost">
            Conhecer o atendimento
          </a>
        )}
      </div>
    </>
  );
}
