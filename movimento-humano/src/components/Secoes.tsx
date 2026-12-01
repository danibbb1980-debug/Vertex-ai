import { useEffect, useRef } from "react";
import { CONFIG } from "../config";
import { enderecoCidade, enderecoLinha } from "../lib/contato";
import { resumoHorarios } from "../lib/horarios";
import { BotaoWhatsapp, Imagem, LinkExterno, Recipiente, Titulo, temFoto } from "./ui";

/* ------------------------------------------------------------------ */
/* Atendimento: título fixo na lateral, lista editorial rolando ao lado */
/* ------------------------------------------------------------------ */

const ATENDIMENTOS = [
  {
    nome: "Pilates",
    foto: "pilates" as const,
    texto:
      "Método de exercícios com atenção à respiração, ao alinhamento e ao controle de cada movimento, feito no solo ou em aparelhos.",
  },
  {
    nome: "Fisioterapia",
    foto: "fisioterapia" as const,
    texto:
      "Área da saúde dedicada ao movimento do corpo. O atendimento é conduzido por profissional de fisioterapia a partir de uma avaliação.",
  },
];

export function Atendimento() {
  return (
    <section id="atendimento" aria-labelledby="t-atendimento" className="border-t border-fio py-20 md:py-28">
      <Recipiente className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div className="lg:sticky lg:top-[calc(var(--faixa)+var(--header)+3rem)] lg:self-start">
          <Titulo id="t-atendimento" rotulo="Atendimento" linhas={["Pilates e", "Fisioterapia,", "lado a lado."]} />
          <p className="mt-6 max-w-[26rem] text-ardosia">
            Dois atendimentos diferentes, no mesmo endereço. Os dois começam do mesmo jeito: por uma avaliação.
          </p>
        </div>

        <div>
          <ul className="border-t border-petroleo/30">
            {ATENDIMENTOS.map((a) => {
              const foto = CONFIG.fotos[a.foto];
              return (
                <li
                  key={a.nome}
                  className={`grid gap-6 border-b border-petroleo/30 py-10 ${
                    temFoto(foto) ? "sm:grid-cols-[minmax(0,1fr)_11rem] md:grid-cols-[minmax(0,1fr)_13rem]" : ""
                  }`}
                >
                  <div>
                    <h3 className="display text-[clamp(1.7rem,5vw,2.75rem)] text-petroleo">{a.nome}</h3>
                    <p className="mt-4 max-w-[32rem] text-[1.08rem] text-tinta">{a.texto}</p>
                  </div>
                  <Imagem
                    foto={foto}
                    proporcao="aspect-[4/5]"
                    sizes="(min-width: 768px) 13rem, (min-width: 640px) 11rem, 18rem"
                    className="max-w-[18rem] sm:max-w-none"
                  />
                </li>
              );
            })}
          </ul>

          <div className="mt-10 rounded-[16px] bg-salvia-claro p-6 sm:p-8">
            <p className="rotulo text-petroleo">Primeiro passo</p>
            <h3 className="display mt-4 text-[clamp(1.35rem,3.6vw,1.9rem)] text-petroleo">Avaliação individual</h3>
            <p className="mt-4 max-w-[34rem] text-tinta">
              Uma conversa e uma avaliação para entender sua rotina, seu histórico e o que você procura. É a partir dela
              que se define por onde começar.
            </p>
          </div>

          <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-semibold text-tinta">A indicação depende de avaliação individual.</p>
            <BotaoWhatsapp />
          </div>
        </div>
      </Recipiente>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* A clínica: seção escura, arco tom sobre tom, endereço e horários    */
/* ------------------------------------------------------------------ */

export function Horarios({ escuro = false }: { escuro?: boolean }) {
  const linhas = resumoHorarios();
  if (!linhas.length) return null;
  return (
    <div>
      <dl className={`divide-y ${escuro ? "divide-papel/20" : "divide-fio"}`}>
        {linhas.map((l) => (
          <div key={l.dias} className="flex items-baseline justify-between gap-6 py-3">
            <dt>{l.dias}</dt>
            <dd className="num font-semibold">{l.faixa}</dd>
          </div>
        ))}
      </dl>
      {CONFIG.avisoFeriados && (
        <p className={`mt-3 text-sm ${escuro ? "text-papel/75" : "text-ardosia"}`}>{CONFIG.avisoFeriados}</p>
      )}
    </div>
  );
}

function ArcoTom({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`pointer-events-none absolute ${className}`}
      viewBox="0 0 1200 600"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M -40 560 C 260 520, 420 200, 760 140 S 1120 60, 1260 40" fill="none" stroke="#0E5E6F" strokeWidth="56" strokeLinecap="round" />
    </svg>
  );
}

export function Clinica() {
  const f1 = CONFIG.fotos.clinica;
  const f2 = CONFIG.fotos.clinica2;
  const comFotos = temFoto(f1) || temFoto(f2);
  return (
    <section id="clinica" aria-labelledby="t-clinica" className="escuro relative overflow-hidden bg-fundo py-20 text-papel md:py-28">
      <ArcoTom className="inset-0 size-full" />
      <Recipiente className="relative">
        <Titulo
          id="t-clinica"
          escuro
          rotulo="A clínica"
          linhas={[CONFIG.endereco.complemento ? `No ${CONFIG.endereco.complemento},` : "No", "no Glória."]}
        />

        <div className={`mt-12 grid gap-12 ${comFotos ? "lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16" : ""}`}>
          {comFotos && (
            <div className="relative grid grid-cols-6 gap-4">
              <Imagem
                foto={f1}
                escuro
                proporcao="aspect-[4/5]"
                sizes="(min-width: 1024px) 34vw, (min-width: 640px) 60vw, 100vw"
                className={temFoto(f2) ? "col-span-6 sm:col-span-4" : "col-span-6"}
              />
              <Imagem
                foto={f2}
                escuro
                proporcao="aspect-[4/5]"
                sizes="(min-width: 1024px) 16vw, (min-width: 640px) 30vw, 66vw"
                className={temFoto(f1) ? "col-span-4 col-start-3 sm:col-span-2 sm:col-start-auto sm:mt-40" : "col-span-6"}
              />
            </div>
          )}

          <div className="max-w-[30rem]">
            <p className="text-[1.15rem] leading-relaxed text-papel/90">
              Recepção, estúdio de Pilates e sala de fisioterapia, com luz natural pelas janelas.
            </p>

            <div className="mt-10">
              <h3 className="rotulo text-salvia">Endereço</h3>
              <address className="mt-3 text-[1.08rem] not-italic leading-relaxed">
                {enderecoLinha()}
                <br />
                {enderecoCidade()}
              </address>
              {CONFIG.endereco.maps && (
                <LinkExterno href={CONFIG.endereco.maps} className="btn btn-contorno mt-5">
                  Como chegar
                </LinkExterno>
              )}
            </div>

            <div className="mt-12">
              <h3 className="rotulo mb-2 text-salvia">Horários</h3>
              <Horarios escuro />
            </div>

            <BotaoWhatsapp className="mt-10" />
          </div>
        </div>
      </Recipiente>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Como funciona: linha do tempo vertical com o arco como progresso    */
/* ------------------------------------------------------------------ */

const ETAPAS = [
  { t: "Contato pelo WhatsApp", d: "Você manda uma mensagem e combina com a clínica o dia e o horário da primeira visita." },
  { t: "Avaliação individual", d: "Uma conversa e uma avaliação para conhecer sua rotina, seu histórico e o que você procura." },
  { t: "Plano explicado com clareza", d: "Você entende o que será feito, com que frequência e por quê, antes de começar." },
  { t: "Acompanhamento", d: "Os atendimentos seguem com reavaliações ao longo do caminho, e o plano é ajustado quando preciso." },
];

/** Progresso da linha do tempo ligado à rolagem; só calcula enquanto a seção está na tela. */
function useProgresso(lista: React.RefObject<HTMLOListElement | null>, barra: React.RefObject<HTMLSpanElement | null>) {
  useEffect(() => {
    const el = lista.current;
    const b = barra.current;
    if (!el || !b) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      b.style.transform = "scaleY(1)";
      return;
    }
    let raf = 0;
    const calcula = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = (vh * 0.7 - r.top) / Math.max(r.height, 1);
      b.style.transform = `scaleY(${Math.min(1, Math.max(0, p)).toFixed(3)})`;
    };
    const aoRolar = () => {
      if (!raf) raf = requestAnimationFrame(calcula);
    };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        window.addEventListener("scroll", aoRolar, { passive: true });
        calcula();
      } else window.removeEventListener("scroll", aoRolar);
    });
    io.observe(el);
    calcula();
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", aoRolar);
      cancelAnimationFrame(raf);
    };
  }, [lista, barra]);
}

export function ComoFunciona() {
  const ref = useRef<HTMLOListElement>(null);
  const barra = useRef<HTMLSpanElement>(null);
  useProgresso(ref, barra);

  return (
    <section id="como-funciona" aria-labelledby="t-como" className="py-20 md:py-28">
      <Recipiente>
        <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-end">
          <Titulo id="t-como" rotulo="Como funciona" linhas={["Do primeiro", "contato ao", "acompanhamento."]} />
          <p className="max-w-[24rem] text-ardosia md:justify-self-end">As etapas variam conforme cada caso.</p>
        </div>

        <ol ref={ref} className="relative mt-14 md:ml-[8%]">
          {/* trilho e progresso */}
          <span aria-hidden="true" className="absolute bottom-6 left-[1.6rem] top-6 w-px bg-fio md:left-[3.2rem]" />
          <span
            ref={barra}
            aria-hidden="true"
            className="absolute bottom-6 left-[1.6rem] top-6 w-[2px] origin-top bg-salvia will-change-transform md:left-[3.2rem]"
            style={{ transform: "scaleY(1)" }}
          />
          {ETAPAS.map((e, i) => (
            <li key={e.t} className="relative grid grid-cols-[3.2rem_minmax(0,1fr)] gap-5 pb-12 last:pb-0 md:grid-cols-[6.4rem_minmax(0,1fr)] md:gap-10 md:pb-16">
              <span className="relative z-10 flex justify-center">
                <span className="display num flex size-[3.2rem] items-center justify-center rounded-full border border-salvia bg-papel text-[1.15rem] text-petroleo md:size-[4.2rem] md:text-[1.6rem]">
                  {i + 1}
                </span>
              </span>
              <div className="pt-2 md:pt-4">
                <h3 className="display text-[clamp(1.15rem,3vw,1.6rem)] text-petroleo">{e.t}</h3>
                <p className="mt-3 max-w-[32rem] text-tinta">{e.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </Recipiente>
    </section>
  );
}
