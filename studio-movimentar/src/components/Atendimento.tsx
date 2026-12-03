import { CONFIG } from "../config";
import { Container, SectionTitle, WhatsButton } from "./ui";

export function Atendimento() {
  const grupos = CONFIG.atendimentos.filter((g) => g.itens.length > 0);
  const inicial = CONFIG.atendimentoInicial;
  if (!grupos.length && !inicial?.nome) return null;

  return (
    <section id="atendimento" aria-labelledby="titulo-atendimento" className="border-t border-line py-20 lg:py-32">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        {/* título fixo na lateral enquanto a lista rola */}
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-36">
            <p className="label mb-5">Atendimento</p>
            <SectionTitle
              id="titulo-atendimento"
              lines={["Pilates,", "fisioterapia", "e massagens."]}
              className="text-[clamp(2.3rem,3.6vw,3rem)] text-deep"
            />
            <p className="mt-6 max-w-[36ch] text-ink-soft">
              Cada atendimento começa por uma conversa. Abaixo, o que é cada um, em poucas palavras.
            </p>
          </div>
        </div>

        <div className="lg:col-span-8 lg:col-start-5">
          {inicial?.nome && (
            <div className="relative mb-16 rounded-[20px] bg-mist px-6 py-8 sm:px-10 sm:py-10">
              <p className="label text-verde-texto">Primeiro passo</p>
              <h3 className="mt-3 text-[clamp(1.9rem,4vw,2.6rem)] text-deep">{inicial.nome}</h3>
              <p className="mt-3 max-w-[52ch] text-[1.08rem]">{inicial.descricao}</p>
            </div>
          )}

          {grupos.map((g) => (
            <div key={g.titulo} className="mb-14 last:mb-0">
              <h3 className="flex items-baseline justify-between gap-4 border-b border-deep pb-3 font-sans text-[0.95rem] font-bold tracking-normal text-deep">
                <span>{g.titulo}</span>
                <span className="font-normal text-ink-soft">
                  {g.itens.length} {g.itens.length === 1 ? "atendimento" : "atendimentos"}
                </span>
              </h3>
              <dl>
                {g.itens.map((it) => (
                  <div
                    key={it.nome}
                    className="grid gap-1 border-b border-line py-5 sm:grid-cols-[minmax(0,15rem)_1fr] sm:gap-8"
                  >
                    <dt className="font-serif text-[1.5rem] leading-tight tracking-[-0.01em] text-ink">{it.nome}</dt>
                    <dd className="text-ink-soft sm:pt-1">{it.descricao}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}

          <div className="mt-12 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-[40ch] font-serif text-[1.35rem] leading-snug text-deep">
              A indicação depende de avaliação individual.
            </p>
            <WhatsButton />
          </div>
        </div>
      </Container>
    </section>
  );
}
