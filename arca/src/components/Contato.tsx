import { CONFIG, mapsUrl } from "../config";
import { faixa } from "../lib/agenda";
import { waLink } from "../lib/whatsapp";
import { ExtLink, SectionTitle, WaIcon } from "./ui";

export function Contato() {
  const e = CONFIG.endereco;
  return (
    <section id="contato" aria-labelledby="titulo-contato" className="border-t border-ink/10 bg-paper-2 py-24 md:py-36">
      <div className="wrap">
        <SectionTitle id="titulo-contato" label="Contato" lines={["Onde e quando."]} />

        <div className="mt-14 grid grid-cols-1 gap-y-14 md:grid-cols-12 md:gap-x-10">
          <div className="md:col-span-5">
            <h3 className="label text-stone">Endereço</h3>
            <address className="font-display mt-5 text-[1.75rem] not-italic leading-[1.15] sm:text-[1.9rem]">
              {e.logradouro}
              <br />
              {e.bairro}
              <br />
              <span className="font-sans text-[1rem] leading-relaxed text-ink/80">
                {e.cidade} - {e.uf}, {e.cep}
              </span>
            </address>
            <ExtLink href={mapsUrl} className="btn btn-line-dark mt-7" label="Como chegar (abre o Google Maps)">
              Como chegar
            </ExtLink>
          </div>

          <div className="md:col-span-3">
            <h3 className="label text-stone">Horários</h3>
            <dl className="nums mt-5 border-b border-ink/15">
              {CONFIG.horarios.map((h) => (
                <div key={h.rotulo} className="flex items-baseline justify-between gap-4 border-t border-ink/15 py-4">
                  <dt>{h.rotulo}</dt>
                  <dd className="font-medium">{faixa(h)}</dd>
                </div>
              ))}
              <div className="flex items-baseline justify-between gap-4 border-t border-ink/15 py-4">
                <dt>{CONFIG.fechado.rotulo}</dt>
                <dd className="text-stone">{CONFIG.fechado.texto}</dd>
              </div>
            </dl>
            <p className="mt-4 text-[0.9375rem] text-stone">{CONFIG.avisoFeriados}</p>
          </div>

          <div className="md:col-span-4">
            <h3 className="label text-stone">Canais</h3>
            <ul className="mt-5 space-y-1 text-[1.0625rem]">
              <li>
                <ExtLink href={waLink()} className="ulink inline-flex min-h-12 items-center gap-2.5">
                  <WaIcon className="h-[1.1rem] w-[1.1rem] text-arc-deep" />
                  <span className="nums">{CONFIG.whatsappExibicao}</span>
                </ExtLink>
              </li>
              {CONFIG.email && (
                <li>
                  <a href={`mailto:${CONFIG.email}`} className="ulink inline-flex min-h-12 items-center [overflow-wrap:anywhere]">
                    {CONFIG.email}
                  </a>
                </li>
              )}
              {CONFIG.instagram.url && (
                <li>
                  <ExtLink href={CONFIG.instagram.url} className="ulink inline-flex min-h-12 items-center [overflow-wrap:anywhere]">
                    {CONFIG.instagram.usuario}
                  </ExtLink>
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
