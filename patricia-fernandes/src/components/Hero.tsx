import { CONFIG } from '../config';
import { BotaoWhatsApp } from './ui';

// "O eixo": linha vertical fina que se desenha de cima para baixo (stroke-dashoffset)
// e pontos espaçados, como vértebras, que surgem um a um ao lado do nome.
const PONTOS: { y: number; r: number; destaque?: boolean }[] = [
  { y: 150, r: 2.5 },
  { y: 196, r: 3.5 },
  { y: 248, r: 5 },
  { y: 306, r: 6.5 },
  { y: 368, r: 7 },
  { y: 428, r: 6 },
  { y: 482, r: 5 },
  { y: 530, r: 4, destaque: true },
  { y: 572, r: 3 },
  { y: 608, r: 2 },
];

function Eixo() {
  return (
    <svg
      viewBox="0 0 24 720"
      preserveAspectRatio="none"
      className="absolute left-0 top-0 h-full w-6"
      aria-hidden="true"
    >
      <line
        x1="12"
        y1="0"
        x2="12"
        y2="720"
        stroke="#4A1128"
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
        pathLength={1}
        className="eixo-linha"
      />
    </svg>
  );
}

function Pontos() {
  // Pontos em HTML (círculos reais), para não distorcer com a altura variável do SVG.
  return (
    <div className="pointer-events-none absolute left-0 top-0 h-full w-6" aria-hidden="true">
      {PONTOS.map((p, i) => (
        <svg
          key={i}
          width={p.r * 2}
          height={p.r * 2}
          viewBox={`0 0 ${p.r * 2} ${p.r * 2}`}
          className="absolute left-1/2 -translate-x-1/2"
          style={{ top: `${(p.y / 720) * 100}%` }}
        >
          <circle
            cx={p.r}
            cy={p.r}
            r={p.r}
            fill={p.destaque ? '#B5714F' : '#4A1128'}
            className="eixo-ponto"
            style={{ animationDelay: `${0.55 + i * 0.11}s` }}
          />
        </svg>
      ))}
    </div>
  );
}

export function Hero() {
  const topo = CONFIG.rascunho ? 'pt-[134px]' : 'pt-[104px]';
  return (
    <section id="inicio" aria-labelledby="titulo-inicio" className={`relative ${topo}`}>
      <div className="mx-auto max-w-pagina px-4 sm:px-8">
        <p className="rotulo surgir max-w-[30ch] text-cinza sm:max-w-none" style={{ animationDelay: '0.1s' }}>
          Fisioterapia · Pilates terapêutico · {CONFIG.cidade} - {CONFIG.uf}
        </p>

        <div className="relative mt-8 grid gap-10 pb-16 pl-10 sm:pl-16 lg:mt-10 lg:grid-cols-12 lg:pb-24">
          <Eixo />
          <Pontos />

          <div className="lg:col-span-9">
            <h1 id="titulo-inicio" className="text-bordo">
              <span className="mascara">
                <span
                  className="rotulo !text-[0.85rem] !tracking-[0.42em] text-cinza sm:!text-[0.95rem]"
                  style={{ animationDelay: '0.35s' }}
                >
                  Fisioclínica
                </span>
              </span>{' '}
              <span className="serif mt-3 block text-[clamp(3.4rem,18.5vw,10.25rem)] italic leading-[0.92] tracking-[-0.035em]">
                <span className="mascara">
                  <span style={{ animationDelay: '0.6s' }}>Patrícia</span>
                </span>{' '}
                <span className="mascara sm:pl-[0.9em]">
                  <span style={{ animationDelay: '0.78s' }}>Fernandes</span>
                </span>
              </span>
            </h1>

            <div className="surgir mt-10 max-w-[30rem] sm:mt-12" style={{ animationDelay: '1.3s' }}>
              <p className="text-[1.125rem] leading-relaxed text-tinta sm:text-[1.2rem]">
                Atendimento individual, com hora marcada e foco em coluna. Peça o seu horário pelo WhatsApp.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <BotaoWhatsApp />
                <a href="#clinica" className="btn btn-linha">
                  Conhecer a clínica
                </a>
              </div>
            </div>
          </div>

          <aside
            aria-label="Resumo"
            className="surgir hidden self-end text-[0.95rem] text-cinza lg:col-span-3 lg:block"
            style={{ animationDelay: '1.5s' }}
          >
            <dl className="border-t border-bordo/20">
              <div className="border-b border-bordo/20 py-4">
                <dt className="rotulo !text-[0.66rem] text-cinza">Onde</dt>
                <dd className="mt-1.5 text-tinta">
                  {CONFIG.endereco.rua}
                  <br />
                  {CONFIG.endereco.bairro}, {CONFIG.endereco.cidade}
                </dd>
              </div>
              <div className="border-b border-bordo/20 py-4">
                <dt className="rotulo !text-[0.66rem] text-cinza">Como</dt>
                <dd className="mt-1.5 text-tinta">{CONFIG.avisoHorario}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
