import { CONFIG, waLink } from "../config";
import { BotaoWhats, TituloSecao } from "./Movimento";

export function Contato() {
  const e = CONFIG.endereco;
  return (
    <section id="contato" aria-labelledby="t-contato" className="bg-areia-2 py-20 md:py-28">
      <div id="onde-e-quando" className="wrap">
        <p className="rotulo mb-5">Onde e quando</p>
        <TituloSecao id="t-contato">Riacho das Pedras, Contagem</TituloSecao>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <address className="not-italic lg:col-span-7">
            <p className="font-display text-[clamp(2rem,4.6vw,3.25rem)] leading-[1.05] tracking-[-0.02em] text-musgo">{e.rua}</p>
            <p className="mt-3 text-[1.1rem] text-tinta">
              {e.bairro}, {e.cidade} - {e.uf}
              {e.cep && <><br />CEP {e.cep}</>}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {e.maps && (
                <a href={e.maps} target="_blank" rel="noopener noreferrer" className="btn btn-fio">
                  Como chegar<span className="sr-only"> (abre o Google Maps em nova aba)</span>
                </a>
              )}
              <BotaoWhats href={waLink()}>Agendar pelo WhatsApp</BotaoWhats>
            </div>

            <dl className="mt-12 grid gap-0 border-t border-musgo/20 sm:max-w-lg">
              {CONFIG.whatsappExibicao && (
                <div className="flex items-baseline justify-between gap-6 border-b border-musgo/20 py-4">
                  <dt className="text-tinta-2">WhatsApp</dt>
                  <dd><a className="font-semibold text-musgo underline decoration-argila underline-offset-4" href={waLink()} target="_blank" rel="noopener noreferrer">{CONFIG.whatsappExibicao}</a></dd>
                </div>
              )}
              {CONFIG.instagram.url && (
                <div className="flex items-baseline justify-between gap-6 border-b border-musgo/20 py-4">
                  <dt className="text-tinta-2">Instagram</dt>
                  <dd><a className="font-semibold text-musgo underline decoration-argila underline-offset-4" href={CONFIG.instagram.url} target="_blank" rel="noopener noreferrer">{CONFIG.instagram.usuario}</a></dd>
                </div>
              )}
              {CONFIG.email && (
                <div className="flex items-baseline justify-between gap-6 border-b border-musgo/20 py-4">
                  <dt className="text-tinta-2">E-mail</dt>
                  <dd><a className="font-semibold text-musgo" href={`mailto:${CONFIG.email}`}>{CONFIG.email}</a></dd>
                </div>
              )}
            </dl>
          </address>

          {CONFIG.horarios.length > 0 && (
            <div className="lg:col-span-5">
              <div className="rounded-[18px] bg-marfim p-7 md:p-9">
                <h3 className="text-[1.6rem] leading-tight">Horários</h3>
                <dl className="mt-6">
                  {CONFIG.horarios.map((h) => (
                    <div key={h.rotulo} className="flex items-baseline justify-between gap-4 border-b border-areia py-4 last:border-0">
                      <dt className="text-tinta">{h.rotulo}</dt>
                      <dd className="font-display text-[1.3rem] text-musgo">{h.texto}</dd>
                    </div>
                  ))}
                </dl>
                {CONFIG.avisoHorarios && <p className="mt-4 text-[0.9rem] text-tinta-2">{CONFIG.avisoHorarios}</p>}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
