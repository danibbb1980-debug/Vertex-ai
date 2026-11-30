import { m, useReducedMotion } from 'motion/react';
import { CONFIG, cidadesTexto } from '../config';
import { BotaoWhats, Foto, Linhas } from './ui';

/**
 * Momento de assinatura: "a porta".
 * O contorno de um arco de porta se desenha uma vez (~1,6 s), uma luz quente preenche o interior
 * e a profissional aparece lá dentro; em seguida o nome entra por máscara.
 * Com prefers-reduced-motion, tudo já aparece no estado final.
 */
function Porta() {
  const reduz = useReducedMotion();
  const p = CONFIG.profissional;
  const t = (delay: number, duration: number) => ({ delay, duration, ease: [0.65, 0, 0.35, 1] as const });

  return (
    <div className="relative mx-auto aspect-[400/560] w-full max-w-[22rem] sm:max-w-[25rem] lg:max-w-none">
      {/* brilho quente que "vaza" da porta */}
      <m.div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-[18%] -z-10 rounded-full"
        style={{ background: 'radial-gradient(closest-side, rgba(242,215,174,.55), rgba(242,215,174,0) 72%)' }}
        initial={reduz ? false : { opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={t(1.25, 1.4)}
      />

      {/* interior da porta: luz + foto */}
      <div
        className="absolute overflow-hidden"
        style={{ left: '9%', right: '9%', top: '6.4%', bottom: '0.4%', borderRadius: '50% 50% 0 0 / 31.4% 31.4% 0 0' }}
      >
        <m.div
          aria-hidden="true"
          className="absolute inset-0"
          style={{ background: 'radial-gradient(120% 80% at 50% 78%, #f7e3c4 0%, #f2d7ae 38%, #e8c79c 100%)' }}
          initial={reduz ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={t(1.1, 1.0)}
        />
        {p.fotoHero && (
          <m.div
            className="absolute inset-0"
            initial={reduz ? false : { opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={t(1.55, 1.1)}
          >
            <Foto
              base={p.fotoHero}
              alt={p.fotoHeroAlt}
              sizes="(min-width: 1024px) 34vw, 80vw"
              prioridade
              className="h-full w-full object-cover object-[50%_30%]"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(242,215,174,0)_55%,rgba(242,215,174,.28)_100%)] mix-blend-multiply" />
          </m.div>
        )}
      </div>

      {/* o contorno que se desenha */}
      <svg viewBox="0 0 400 560" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
        <m.path
          d="M 12 559 L 12 200 A 188 188 0 0 1 388 200 L 388 559"
          fill="none"
          stroke="#4A362E"
          strokeWidth="1.4"
          vectorEffect="non-scaling-stroke"
          strokeLinecap="round"
          initial={reduz ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={t(0.15, 1.6)}
        />
        <m.path
          d="M -24 559 L 424 559"
          fill="none"
          stroke="#C98FB0"
          strokeWidth="1.4"
          vectorEffect="non-scaling-stroke"
          initial={reduz ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={t(0, 0.9)}
        />
        <m.circle
          cx="200"
          cy="12"
          r="4"
          fill="#8B90D6"
          initial={reduz ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={t(1.6, 0.5)}
        />
      </svg>
    </div>
  );
}

export function Hero() {
  const reduz = useReducedMotion();
  const p = CONFIG.profissional;
  const aparece = (delay: number) => ({
    initial: reduz ? false : { opacity: 0 },
    animate: { opacity: 1 },
    transition: { delay, duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section id="inicio" aria-labelledby="titulo-hero" className="grao relative overflow-hidden pt-[7.5rem] pb-16 sm:pt-36 lg:pb-24">
      <div className="mx-auto grid max-w-[84rem] grid-cols-1 items-end gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-10">
        <div className="lg:col-span-7 lg:pb-6">
          <p className="rotulo max-w-[40rem] leading-[1.7] text-rosa-escuro">
            Fisioterapia domiciliar <span aria-hidden="true" className="mx-1.5 text-lavanda">●</span> {cidadesTexto}
          </p>

          <h1 id="titulo-hero" className="mt-7 text-[clamp(3.6rem,15.5vw,6.5rem)] lg:text-[clamp(5.5rem,9.2vw,8.25rem)] leading-[0.9] font-[400] tracking-[-0.035em] text-cacau">
            <Linhas noMount atraso={reduz ? 0 : 0.95} linhas={['Giovana', <span key="j" className="lg:pl-[0.9em]">Jeronimo</span>]} />
          </h1>

          <m.p {...aparece(1.5)} className="mt-6 max-w-[36rem] text-[0.95rem] leading-relaxed text-cinza">
            {p.nomeCompleto} · {p.titulo} · <span className="whitespace-nowrap">{p.registro}</span>
          </m.p>

          <m.p {...aparece(1.7)} className="serif mt-9 text-[clamp(1.75rem,4.2vw,2.6rem)] leading-[1.1] font-[380] italic text-cacau">
            Vamos cuidar de quem você ama?
          </m.p>

          <m.div {...aparece(1.9)}>
            <p className="mt-5 max-w-[30rem] text-[1.06rem] text-cacau/85">
              Fisioterapia no conforto da sua casa, com avaliação individual. Peça uma avaliação pelo WhatsApp.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <BotaoWhats>Agendar uma avaliação</BotaoWhats>
              {CONFIG.secoes.comoFunciona && (
                <a href="#como-funciona" className="btn btn-linha">
                  Como funciona
                </a>
              )}
            </div>
          </m.div>
        </div>

        <div className="lg:col-span-5 lg:pl-4">
          <Porta />
        </div>
      </div>
    </section>
  );
}
