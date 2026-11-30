import { CONFIG, recursosConfirmados } from "../config";
import { MSG, waLink } from "../lib/whatsapp";
import { ExtLink, SectionTitle, WaIcon } from "./ui";

export function Atuacao() {
  if (!CONFIG.areas.length) return null;
  return (
    <section id="atuacao" aria-labelledby="titulo-atuacao" className="bg-paper py-24 md:py-36">
      <div className="wrap grid grid-cols-1 gap-y-14 md:grid-cols-12 md:gap-x-10">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-[calc(var(--bar-h)+var(--header-h)+48px)]">
            <SectionTitle id="titulo-atuacao" label="Atuação" lines={["Três áreas,", "uma avaliação", "por vez."]} />
            <p className="mt-8 max-w-[22rem] text-stone">
              Fisioterapia ortopédica, traumatológica e esportiva, conduzida por {CONFIG.profissional.nome}.
            </p>
          </div>
        </div>

        <div className="md:col-span-8">
          <ol className="border-b border-ink/15">
            {CONFIG.areas.map((a, i) => (
              <li
                key={a.slug}
                className="grid grid-cols-[auto_1fr] gap-x-5 border-t border-ink/15 py-9 sm:gap-x-10 md:py-12"
              >
                <span
                  className="font-display nums w-[2.2ch] pt-1 text-[2.75rem] leading-none text-ink/50 sm:text-[4.5rem]"
                  aria-hidden="true"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="display-m">{a.nome}</h3>
                  <p className="mt-3 max-w-[34rem] text-ink/80">{a.descricao}</p>
                  <ExtLink
                    href={waLink(MSG.area(a.nomeCompleto))}
                    className="ulink-static mt-5 inline-flex min-h-12 items-center gap-2 text-[0.9375rem] font-medium text-ink hover:text-arc-deep"
                  >
                    Perguntar sobre {a.nomeCompleto}
                  </ExtLink>
                </div>
              </li>
            ))}
          </ol>

          {recursosConfirmados.length > 0 && (
            <div className="mt-14 grid gap-4 sm:grid-cols-[10rem_1fr]">
              <h3 className="label pt-1 text-stone">Recursos</h3>
              <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[1.0625rem]">
                {recursosConfirmados.map((r) => (
                  <li key={r} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-arc" aria-hidden="true" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-14 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-[24rem] text-stone">A indicação depende de avaliação individual.</p>
            <ExtLink href={waLink()} className="btn btn-solid-dark">
              <WaIcon />
              Agendar pelo WhatsApp
            </ExtLink>
          </div>
        </div>
      </div>
    </section>
  );
}
