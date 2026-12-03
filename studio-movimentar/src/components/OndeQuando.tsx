import { CONFIG } from "../config";
import { Container, SectionTitle, WhatsButton } from "./ui";

export const fmtHora = (h: string) => h.replace(":00", "h").replace(":", "h");

/** Agrupa dias seguidos com o mesmo horário: "Segunda a sexta" */
export function horariosAgrupados() {
  const ordem = [1, 2, 3, 4, 5, 6, 0];
  const lista = ordem
    .map((d) => CONFIG.horarios.find((h) => h.dia === d))
    .filter(Boolean) as typeof CONFIG.horarios;
  const grupos: { dias: string; valor: string; fechado: boolean }[] = [];
  let i = 0;
  while (i < lista.length) {
    const cur = lista[i];
    let j = i;
    while (j + 1 < lista.length && lista[j + 1].abre === cur.abre && lista[j + 1].fecha === cur.fecha) j++;
    const fechado = !cur.abre || !cur.fecha;
    const nomeDias =
      j === i
        ? cur.rotulo
        : j === i + 1
          ? `${cur.rotulo} e ${lista[j].rotulo.toLowerCase()}`
          : `${cur.rotulo} a ${lista[j].rotulo.toLowerCase()}`;
    grupos.push({ dias: nomeDias, valor: fechado ? "Fechado" : `${fmtHora(cur.abre!)} às ${fmtHora(cur.fecha!)}`, fechado });
    i = j + 1;
  }
  return grupos;
}

export function OndeQuando() {
  const e = CONFIG.endereco;
  const grupos = horariosAgrupados();
  return (
    <section id="onde" aria-labelledby="titulo-onde" className="py-20 lg:py-32">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="label mb-5">Onde e quando</p>
            <SectionTitle
              id="titulo-onde"
              lines={["No bairro Europa,", "em Contagem."]}
              className="text-[clamp(2.3rem,3.6vw,3rem)] text-deep"
            />
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            {/* cartão de endereço, sem mapa incorporado */}
            <div className="flex flex-col rounded-[20px] border border-line bg-white p-7">
              <h3 className="font-sans text-[0.95rem] font-bold tracking-normal text-deep">Endereço</h3>
              <address className="mt-4 flex-1 font-serif text-[1.45rem] not-italic leading-snug text-ink">
                {e.rua}
                <br />
                {e.bairro}, {e.cidade} - {e.uf}
                <br />
                <span className="font-sans text-base text-ink-soft">CEP {e.cep}</span>
              </address>
              {e.maps && (
                <a href={e.maps} target="_blank" rel="noopener noreferrer" className="btn btn-ghost mt-7 self-start">
                  Como chegar
                  <span className="sr-only"> (abre o Google Maps em nova aba)</span>
                </a>
              )}
            </div>

            <div className="flex flex-col rounded-[20px] border border-line bg-white p-7">
              <h3 className="font-sans text-[0.95rem] font-bold tracking-normal text-deep">Horários</h3>
              <dl className="mt-4 flex-1">
                {grupos.map((g) => (
                  <div key={g.dias} className="flex items-baseline justify-between gap-4 border-b border-line py-3 last:border-0">
                    <dt className="font-semibold">{g.dias}</dt>
                    <dd className={`font-serif text-[1.3rem] ${g.fechado ? "text-ink-soft" : "text-ink"}`}>{g.valor}</dd>
                  </div>
                ))}
              </dl>
              {CONFIG.avisoHorarios && <p className="mt-4 text-[0.92rem] text-ink-soft">{CONFIG.avisoHorarios}</p>}
            </div>

            <div className="sm:col-span-2">
              <WhatsButton />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
