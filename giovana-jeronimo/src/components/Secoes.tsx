import { m, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { CONFIG, cidadesTexto, waLink } from '../config';
import { BotaoWhats, Foto, IconeInstagram, IconeWhatsApp, TituloSecao } from './ui';

const hora = (h: string) => h.replace(':00', 'h').replace(':', 'h');

/** Arcos de porta em tom sobre tom: textura, nunca protagonista. */
function ArcosTextura({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 700" className={`pointer-events-none absolute ${className}`} aria-hidden="true" fill="none">
      {[0, 1, 2, 3].map((i) => {
        const x = 40 + i * 42;
        const w = 520 - i * 84;
        const r = w / 2;
        return <path key={i} d={`M ${x} 700 L ${x} ${60 + i * 42 + r} A ${r} ${r} 0 0 1 ${x + w} ${60 + i * 42 + r} L ${x + w} 700`} stroke="currentColor" strokeWidth="1" />;
      })}
    </svg>
  );
}

/* ───────────── Atendimento em casa ───────────── */
export function Atendimento() {
  const itens = CONFIG.atendimentos;
  if (!itens.length) return null;
  return (
    <section id="atendimento" aria-labelledby="t-atendimento" className="relative border-t border-cacau/10 py-24 lg:py-36">
      <div className="mx-auto grid max-w-[84rem] gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-36">
            <TituloSecao id="t-atendimento" rotulo="Atendimento em casa" linhas={['Duas áreas,', 'um mesmo cuidado', 'com a rotina.']} />
            <p className="mt-6 max-w-[22rem] text-cinza">
              Cada atendimento começa por uma avaliação individual, feita na casa de quem vai ser atendido.
            </p>
          </div>
        </div>

        <ol className="lg:col-span-8 lg:col-start-5">
          {itens.map((a) => (
            <li key={a.id} className="group grid grid-cols-[auto_1fr] gap-x-6 border-t border-cacau/15 py-10 first:border-t-0 first:pt-0 sm:gap-x-10 lg:py-14">
              <span className="serif pt-2 text-[1.05rem] font-[500] tracking-[0.08em] text-lavanda-escuro" aria-hidden="true">
                {a.numero}
              </span>
              <div>
                <h3 className="text-[clamp(2.8rem,8vw,5.5rem)] leading-[0.95] font-[380] tracking-[-0.03em] text-cacau">
                  <span className="sr-only">Fisioterapia </span>
                  {a.nome}
                </h3>
                <p className="mt-5 max-w-[34rem] text-[1.08rem] text-cacau/85">{a.texto}</p>
                <a
                  href={waLink(a.mensagem)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex min-h-12 items-center gap-2 text-[0.95rem] font-semibold text-cacau"
                >
                  <IconeWhatsApp className="h-4 w-4 text-rosa-escuro" />
                  <span className="link-fio">Perguntar sobre a fisioterapia {a.nome.toLowerCase()}</span>
                  <span className="sr-only"> (abre o WhatsApp em nova aba)</span>
                </a>
              </div>
            </li>
          ))}
          <li className="mt-4 flex flex-col gap-6 rounded-[var(--radius-card)] bg-creme-2 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <p className="serif text-[1.35rem] leading-snug italic text-cacau">A indicação depende de avaliação individual.</p>
            <BotaoWhats className="flex-none">Pedir uma avaliação</BotaoWhats>
          </li>
        </ol>
      </div>
    </section>
  );
}

/* ───────────── Onde atendo (escura) ───────────── */
export function OndeAtendo() {
  return (
    <section id="onde-atendo" aria-labelledby="t-onde" className="on-dark relative overflow-hidden bg-cacau py-24 text-creme lg:py-32">
      <ArcosTextura className="-right-40 bottom-0 h-[115%] text-cacau-3 sm:-right-16 lg:right-[4%]" />
      <div className="relative mx-auto grid max-w-[84rem] gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-7">
          <TituloSecao
            id="t-onde"
            claro
            rotulo="Onde atendo"
            linhas={['Atendimento a domicílio', <>em <em className="font-[360]">São João da Boa Vista</em></>, <>e <em className="font-[360]">Águas da Prata</em>.</>]}
          />
          <p className="mt-6 max-w-[30rem] text-creme/80">
            Não há consultório para visitar: a fisioterapeuta vai até a casa de quem precisa do atendimento.
          </p>
        </div>

        <div className="lg:col-span-5 lg:pt-14">
          <h3 className="rotulo text-rosa">Horários</h3>
          <dl className="mt-5">
            {CONFIG.horarios.map((h) => (
              <div key={h.rotulo} className="flex items-baseline gap-4 border-b border-creme/15 py-4">
                <dt className="text-creme/90">{h.rotulo}</dt>
                <span aria-hidden="true" className="flex-1 border-b border-dotted border-creme/25" />
                <dd className="serif text-[1.3rem] text-creme">
                  {h.abre && h.fecha ? `${hora(h.abre)} às ${hora(h.fecha)}` : 'Fechado'}
                </dd>
              </div>
            ))}
          </dl>
          <ul className="mt-6 space-y-1.5 text-[0.95rem] text-creme/75">
            {CONFIG.avisosHorario.map((a) => (
              <li key={a} className="flex gap-3">
                <span aria-hidden="true" className="mt-[0.7em] h-1 w-1 flex-none rounded-full bg-rosa" />
                {a}
              </li>
            ))}
          </ul>
          <BotaoWhats variante="creme" className="mt-9">
            Combinar uma visita
          </BotaoWhats>
        </div>
      </div>
    </section>
  );
}

/* ───────────── Como funciona (linha do tempo) ───────────── */
const ETAPAS = [
  { titulo: 'Contato pelo WhatsApp', texto: 'Você conta para quem é o atendimento e em qual cidade. A primeira visita é combinada conforme a agenda.' },
  { titulo: 'Avaliação inicial em casa', texto: 'Na primeira visita, a fisioterapeuta conhece a pessoa, a rotina e o espaço da casa, e conversa com a família.' },
  { titulo: 'Plano explicado com clareza', texto: 'Você entende o que será feito, com que frequência e quais cuidados vale ter no dia a dia.' },
  { titulo: 'Acompanhamento', texto: 'As visitas seguem o plano combinado, com ajustes sempre que a reavaliação indicar.' },
];

export function ComoFunciona() {
  const ref = useRef<HTMLOListElement>(null);
  const reduz = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] });
  const escala = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="como-funciona" aria-labelledby="t-como" className="grao relative py-24 lg:py-36">
      <div className="mx-auto grid max-w-[84rem] gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-36">
            <TituloSecao id="t-como" rotulo="Como funciona" linhas={['Do primeiro', 'contato à rotina', 'de visitas.']} />
            <p className="mt-6 max-w-[24rem] text-cinza">As etapas variam conforme cada caso.</p>
          </div>
        </div>

        <ol ref={ref} className="relative lg:col-span-6 lg:col-start-7">
          <span aria-hidden="true" className="absolute bottom-6 left-[1.35rem] top-6 w-px bg-cacau/15 sm:left-[1.9rem]" />
          <m.span
            aria-hidden="true"
            className="absolute bottom-6 left-[1.35rem] top-6 w-px origin-top bg-rosa sm:left-[1.9rem]"
            style={{ scaleY: reduz ? 1 : escala }}
          />
          {ETAPAS.map((e, i) => (
            <li key={e.titulo} className="relative grid grid-cols-[2.7rem_1fr] gap-x-5 pb-14 last:pb-0 sm:grid-cols-[3.8rem_1fr] sm:gap-x-8">
              <span
                aria-hidden="true"
                className="serif relative z-10 grid h-[2.7rem] w-[2.7rem] place-items-center rounded-full border border-cacau/20 bg-creme text-[1.35rem] text-cacau sm:h-[3.8rem] sm:w-[3.8rem] sm:text-[1.9rem]"
              >
                {i + 1}
              </span>
              <div className="pt-1 sm:pt-3">
                <h3 className="text-[1.7rem] leading-tight font-[440] text-cacau sm:text-[2rem]">
                  <span className="sr-only">Etapa {i + 1}: </span>
                  {e.titulo}
                </h3>
                <p className="mt-3 max-w-[30rem] text-cacau/80">{e.texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ───────────── Sobre ───────────── */
export function Sobre() {
  const p = CONFIG.profissional;
  const temFoto = Boolean(p.fotoSobre);
  return (
    <section id="sobre" aria-labelledby="t-sobre" className="relative border-t border-cacau/10 py-24 lg:py-36">
      <div className={`mx-auto grid max-w-[84rem] items-center gap-14 px-4 sm:px-6 lg:px-10 ${temFoto ? 'lg:grid-cols-12' : ''}`}>
        {temFoto && (
          <figure className="relative mx-auto w-full max-w-[24rem] lg:col-span-5 lg:max-w-none">
            <div className="overflow-hidden" style={{ borderRadius: '50% 50% 14px 14px / 34% 34% 14px 14px', aspectRatio: '4 / 5' }}>
              <Foto base={p.fotoSobre} alt={p.fotoSobreAlt} sizes="(min-width: 1024px) 38vw, 90vw" className="h-full w-full object-cover object-top" />
            </div>
            <figcaption className="mt-4 flex items-center justify-between gap-4 text-[0.82rem] text-cinza">
              <span>{p.nomeCompleto}</span>
              <span className="whitespace-nowrap">{p.registro}</span>
            </figcaption>
          </figure>
        )}

        <div className={temFoto ? 'lg:col-span-6 lg:col-start-7' : 'max-w-[44rem]'}>
          <TituloSecao id="t-sobre" rotulo="Sobre" linhas={['Atendimento', 'individualizado,', <em key="r" className="font-[360]">no seu ritmo, na sua casa.</em>]} />
          <div className="mt-7 max-w-[34rem] space-y-4 text-[1.08rem] text-cacau/85">
            <p>
              Sou a Giovana, fisioterapeuta. Atendo a domicílio em {cidadesTexto}, nas áreas geriátrica e ortopédica.
            </p>
            <p>
              Cada visita parte de uma avaliação individual e respeita a rotina de quem está sendo atendido e da família, com um
              cuidado voltado à autonomia e à qualidade de vida.
            </p>
          </div>

          {CONFIG.formacao.length > 0 && (
            <div className="mt-12">
              <h3 className="rotulo text-rosa-escuro">Formação</h3>
              <ul className="mt-3 border-t border-cacau/15">
                {CONFIG.formacao.map((f) => (
                  <li key={f} className="serif border-b border-cacau/15 py-4 text-[1.2rem] text-cacau">
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          )}
          <p className="mt-6 text-[0.85rem] text-cinza">
            {p.nomeCompleto} · {p.titulo} · {p.registro}
          </p>
        </div>
      </div>
    </section>
  );
}

/* ───────────── Contato ───────────── */
export function Contato() {
  return (
    <section id="contato" aria-labelledby="t-contato" className="relative border-t border-cacau/10 py-24 lg:py-32">
      <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-10">
        <TituloSecao id="t-contato" rotulo="Contato" linhas={['Fale direto', 'com a Dra. Giovana.']} />

        <div className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="border-t border-cacau/20 pt-5">
            <h3 className="rotulo text-cinza">WhatsApp</h3>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="serif mt-3 inline-flex min-h-12 items-center gap-2 text-[1.55rem] text-cacau">
              <IconeWhatsApp className="h-5 w-5 text-rosa-escuro" />
              <span className="link-fio">{CONFIG.whatsappExibicao}</span>
              <span className="sr-only"> (abre o WhatsApp em nova aba)</span>
            </a>
          </div>
          {CONFIG.instagram.url && (
            <div className="border-t border-cacau/20 pt-5">
              <h3 className="rotulo text-cinza">Instagram</h3>
              <a href={CONFIG.instagram.url} target="_blank" rel="noopener noreferrer" className="serif mt-3 inline-flex min-h-12 items-center gap-2 text-[1.35rem] text-cacau">
                <IconeInstagram className="h-5 w-5 text-rosa-escuro" />
                <span className="link-fio">{CONFIG.instagram.usuario}</span>
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            </div>
          )}
          <div className="border-t border-cacau/20 pt-5">
            <h3 className="rotulo text-cinza">Cidades atendidas</h3>
            <ul className="serif mt-3 text-[1.35rem] leading-snug text-cacau">
              {CONFIG.cidades.map((c) => (
                <li key={c}>
                  {c} <span className="text-cinza">- {CONFIG.uf}</span>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-[0.9rem] text-cinza">Somente a domicílio.</p>
          </div>
          <div className="border-t border-cacau/20 pt-5">
            <h3 className="rotulo text-cinza">Horários</h3>
            <ul className="mt-3 space-y-1 text-cacau">
              {CONFIG.horarios.map((h) => (
                <li key={h.rotulo}>
                  {h.rotulo}: {h.abre && h.fecha ? `${hora(h.abre)} às ${hora(h.fecha)}` : 'fechado'}
                </li>
              ))}
            </ul>
            <p className="mt-2 text-[0.9rem] text-cinza">{CONFIG.avisosHorario[0]}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────── CTA final ───────────── */
export function CtaFinal() {
  return (
    <section aria-labelledby="t-cta" className="on-dark relative overflow-hidden bg-cacau py-28 text-creme lg:py-40">
      <ArcosTextura className="left-1/2 bottom-0 h-[120%] -translate-x-1/2 text-cacau-3" />
      <div className="relative mx-auto max-w-[52rem] px-4 text-center sm:px-6">
        <h2 id="t-cta" className="text-[clamp(2.6rem,8vw,5.4rem)] leading-[1] font-[380] tracking-[-0.03em]">
          O primeiro passo é <em className="font-[340]">uma conversa.</em>
        </h2>
        <div className="mt-11 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <BotaoWhats variante="creme">Agendar uma avaliação</BotaoWhats>
          {CONFIG.instagram.url && (
            <a href={CONFIG.instagram.url} target="_blank" rel="noopener noreferrer" className="btn btn-linha-clara">
              <IconeInstagram />
              Ver no Instagram
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          )}
        </div>
        {CONFIG.secoes.agendar && (
          <p className="mt-8 text-[0.95rem] text-creme/75">
            Prefere deixar tudo escrito?{' '}
            <a href="#agendar" className="link-fio text-creme">
              Preencha a solicitação de agendamento
            </a>
            .
          </p>
        )}
      </div>
    </section>
  );
}
