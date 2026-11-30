import { CONFIG, mapsUrl } from "../config";
import { MSG, waLink } from "../lib/whatsapp";
import { ExtLink, SectionTitle, ToneRing, WaIcon } from "./ui";

export function Atendimento() {
  const e = CONFIG.endereco;
  return (
    <section
      id="atendimento"
      aria-labelledby="titulo-atendimento"
      className="relative overflow-hidden bg-ink py-24 text-paper md:py-36"
    >
      <ToneRing className="-right-[30vw] top-1/2 h-[120vw] w-[120vw] -translate-y-1/2 md:-right-[12vw] md:h-[62vw] md:w-[62vw]" />
      <div className="wrap relative">
        <SectionTitle
          id="titulo-atendimento"
          label="Atendimento"
          lines={["Na clínica", "ou em casa."]}
          tone="light"
        />

        <div className="mt-16 grid grid-cols-1 md:mt-24 md:grid-cols-12">
          <article className="border-t border-paper/15 pt-8 md:col-span-7 md:pr-12">
            <h3 className="display-m">Na clínica</h3>
            <address className="mt-5 not-italic leading-relaxed text-paper/85">
              {e.logradouro}
              <br />
              {e.bairro}
              <br />
              {e.cidade} - {e.uf}, {e.cep}
            </address>
            <ExtLink href={mapsUrl} className="btn btn-line-light mt-8" label="Como chegar (abre o Google Maps)">
              Como chegar
            </ExtLink>
          </article>

          {CONFIG.atendimentoDomicilio && (
            <article className="mt-14 border-t border-paper/15 pt-8 md:col-span-5 md:mt-0 md:border-l md:pl-12">
              <h3 className="display-m">Em casa</h3>
              <p className="mt-5 max-w-[26rem] leading-relaxed text-paper/85">
                Atendimento a domicílio, combinado pelo WhatsApp: dia, horário e endereço.
              </p>
              <ExtLink href={waLink(MSG.domicilio)} className="btn btn-solid-light mt-8">
                <WaIcon />
                Perguntar sobre o domicílio
              </ExtLink>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
