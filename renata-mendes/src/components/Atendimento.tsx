import { CONFIG, waLink } from "../config";
import { BotaoWhats, TituloSecao } from "./Movimento";

export function Atendimento() {
  const grupos = CONFIG.atendimentos.filter((g) => g.itens.length > 0);
  const av = CONFIG.avaliacao;
  if (!grupos.length && !av.nome) return null;

  return (
    <section id="atendimento" aria-labelledby="t-atendimento" className="border-t border-areia py-20 md:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-36">
            <p className="rotulo mb-5">Atendimento</p>
            <TituloSecao id="t-atendimento">O que a Renata atende</TituloSecao>
            <p className="mt-6 max-w-sm text-tinta-2">
              As áreas abaixo usam os nomes com que a própria Renata apresenta o seu trabalho. Todas começam pelo mesmo passo.
            </p>
          </div>
        </div>

        <div className="lg:col-span-8">
          {av.nome && (
            <div className="relative overflow-hidden rounded-[18px] bg-areia px-6 py-7 md:px-9 md:py-9">
              <p className="text-[0.9rem] font-semibold text-[#8A4329]">Primeiro passo</p>
              <h3 className="mt-2 text-[clamp(1.75rem,3.4vw,2.4rem)] leading-tight tracking-[-0.015em]">{av.nome}</h3>
              <p className="mt-3 max-w-[38rem] text-tinta">{av.texto}</p>
            </div>
          )}

          {grupos.map((g) => (
            <div key={g.grupo} className="mt-14 md:mt-16">
              <h3 className="flex items-baseline gap-4 font-sans text-[0.8125rem] font-semibold uppercase tracking-[0.16em] text-musgo">
                <span className="h-px w-8 translate-y-[-0.25em] bg-argila" aria-hidden="true" />
                {g.grupo}
              </h3>
              <ul className="mt-5 border-t border-musgo/20">
                {g.itens.map((it) => (
                  <li key={it.nome} className="grid gap-2 border-b border-musgo/20 py-5 md:grid-cols-[minmax(0,15rem)_1fr] md:gap-10 md:py-6">
                    <span className="font-display text-[1.45rem] leading-snug tracking-[-0.01em] text-musgo">{it.nome}</span>
                    <span className="text-tinta md:pt-1">{it.texto}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="mt-12 flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
            <p className="max-w-md font-display text-[1.35rem] leading-snug text-musgo">A indicação depende de avaliação individual.</p>
            <BotaoWhats href={waLink()}>Agendar pelo WhatsApp</BotaoWhats>
          </div>
        </div>
      </div>
    </section>
  );
}
