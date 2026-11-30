import { CONFIG } from "../config";
import { BotaoWhats, TituloRevelado } from "../components/base";

/** Graduações a cada 15°, de 180° a 0°, como em um goniômetro */
const marcas = Array.from({ length: 13 }, (_, i) => {
  const a = (Math.PI * (180 - i * 15)) / 180;
  const r1 = i % 3 === 0 ? 256 : 262;
  const r2 = 272;
  return {
    x1: 300 + r1 * Math.cos(a),
    y1: 300 - r1 * Math.sin(a),
    x2: 300 + r2 * Math.cos(a),
    y2: 300 - r2 * Math.sin(a),
  };
});

export function ArcoGoniometro({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="16 16 568 300"
      className={`block h-auto w-full overflow-visible ${className}`}
    >
      {/* semicírculo guia, tom sobre tom */}
      <path
        d="M60 300 A240 240 0 0 1 540 300"
        fill="none"
        stroke="var(--color-salvia)"
        strokeWidth="1"
        strokeDasharray="2 7"
      />
      {marcas.map((m, i) => (
        <line key={i} {...m} stroke="var(--color-salvia)" strokeWidth="1" />
      ))}
      {/* braço fixo */}
      <line x1="300" y1="300" x2="44" y2="300" stroke="var(--color-salvia)" strokeWidth="1" />
      {/* arco medido: desenha uma vez */}
      <path
        className="arco-traco"
        d="M60 300 A240 240 0 0 1 469.71 130.29"
        pathLength={1}
        fill="none"
        stroke="var(--color-floresta)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* braço móvel + ponto cor de barro: giram juntos até repousar na ponta */}
      <g className="arco-braco">
        <line x1="300" y1="300" x2="60" y2="300" stroke="var(--color-floresta)" strokeWidth="1" opacity="0.5" />
        <circle cx="60" cy="300" r="9" fill="var(--color-barro)" />
      </g>
      <circle cx="300" cy="300" r="4" fill="var(--color-floresta)" />
    </svg>
  );
}

export function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="titulo-hero"
      className="relative overflow-hidden pt-[7rem] pb-16 md:pt-[8rem] md:pb-24"
    >
      <div className="container-site relative">
        <div className="pointer-events-none mx-auto mb-5 w-[82%] max-w-[34rem] lg:absolute lg:top-0 lg:right-0 lg:mb-0 lg:w-[54%] lg:max-w-none xl:right-6">
          <ArcoGoniometro />
        </div>

        <div className="relative max-w-[46rem] lg:pt-6">
          <p className="rotulo text-cinza">Fisioterapia · São João da Boa Vista - SP</p>

          <TituloRevelado
            as="h1"
            id="titulo-hero"
            aoCarregar
            atraso={0.15}
            linhas={["Dara", "Caroline"]}
            className="mt-5 text-[clamp(4rem,18.5vw,10rem)] leading-[0.9] tracking-[-0.035em] text-floresta"
          />

          <p className="mt-5 text-[0.82rem] font-semibold tracking-[0.14em] text-cinza uppercase">
            {CONFIG.titulo} · {CONFIG.registro}
          </p>

          <p className="arco-frase mt-6 font-serif text-[clamp(1.6rem,3.6vw,2.4rem)] leading-[1.15] text-floresta">
            Compromisso com a sua evolução.
          </p>

          <div className="fio mt-6 max-w-[30rem] text-floresta" />

          <p className="mt-5 max-w-[33rem] text-[1.08rem] text-tinta/85">
            Fisioterapia ortopédica, esportiva e geriátrica, no consultório ou em casa. Peça o
            seu horário pelo WhatsApp.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <BotaoWhats />
            <a href="#atuacao" className="btn btn-contorno">
              Conhecer a atuação
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
