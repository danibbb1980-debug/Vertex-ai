import { CONFIG } from "../config";
import { SectionTitle } from "./ui";

/** Fotos do espaço: só aparece quando houver fotos autorizadas em ./referencias/fotos/. */
export function Espaco() {
  const fotos = CONFIG.fotosEspaco;
  if (!fotos.length) return null;
  return (
    <section aria-labelledby="titulo-espaco" className="bg-paper pb-8 pt-24 md:pt-36">
      <div className="wrap">
        <SectionTitle id="titulo-espaco" label="O espaço" lines={["A clínica."]} />
        <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-12 md:gap-5">
          {fotos.slice(0, 5).map((src, i) => (
            <img
              key={src}
              src={src}
              alt={`Espaço da ${CONFIG.marca}, foto ${i + 1}`}
              loading="lazy"
              decoding="async"
              className={`h-full w-full rounded-[var(--radius-card)] object-cover ${
                i === 0 ? "col-span-2 aspect-[16/10] md:col-span-7 md:row-span-2 md:aspect-auto" : "aspect-[4/5] md:col-span-5 md:aspect-[16/10]"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export function Sobre() {
  const p = CONFIG.profissional;
  return (
    <section id="sobre" aria-labelledby="titulo-sobre" className="bg-paper py-24 md:py-36">
      <div className="wrap grid grid-cols-1 gap-y-14 md:grid-cols-12 md:gap-x-10">
        {p.foto && (
          <figure className="md:col-span-4 md:row-span-2">
            <img
              src={p.foto}
              alt={p.fotoAlt}
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] w-full rounded-[var(--radius-card)] object-cover grayscale"
            />
          </figure>
        )}
        <div className={p.foto ? "md:col-span-8" : "md:col-span-10"}>
          <SectionTitle
            id="titulo-sobre"
            label={`Sobre a ${p.nome.split(" ")[0]}`}
            lines={["Na Arca, quem avalia", "e acompanha é a", `fisioterapeuta ${p.nome}.`]}
            ring={false}
          />
          <p className="nums mt-6 text-[0.875rem] text-stone">
            {p.nome} · {p.registro}
          </p>
        </div>

        {p.formacao.length > 0 && (
          <div className={`${p.foto ? "md:col-span-8 md:col-start-5" : "md:col-span-8 md:col-start-5"}`}>
            <h3 className="label text-stone">Formação</h3>
            <ul className="mt-5 border-b border-ink/15">
              {p.formacao.map((f) => (
                <li key={f} className="flex items-baseline gap-4 border-t border-ink/15 py-4 text-[1.0625rem]">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 translate-y-[-2px] rounded-full bg-arc" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
