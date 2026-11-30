import { CONFIG, cidadesTexto, waLink } from '../config';
import { BotaoWhats, IconeWhatsApp, Marca } from './ui';

export function Rodape() {
  const p = CONFIG.profissional;
  return (
    <footer className="on-dark bg-cacau-2 pb-28 pt-16 text-creme/80 md:pb-14">
      <div className="mx-auto grid max-w-[84rem] gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-3">
            <Marca fundo="cacau" className="h-12 w-12" />
            <div>
              <p className="serif text-[1.5rem] leading-none text-creme">{CONFIG.marca}</p>
              <p className="mt-1.5 text-[0.82rem]">
                {p.titulo} · {p.registro}
              </p>
            </div>
          </div>
          <p className="mt-6 max-w-[24rem] text-[0.95rem]">Fisioterapia domiciliar em {cidadesTexto} - {CONFIG.uf}.</p>
        </div>
        <div className="text-[0.95rem] lg:col-span-3">
          <h2 className="rotulo text-rosa">Contato</h2>
          <ul className="mt-4 space-y-1">
            <li>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 hover:text-creme">
                <IconeWhatsApp className="h-4 w-4" /> {CONFIG.whatsappExibicao}
                <span className="sr-only"> (WhatsApp, abre em nova aba)</span>
              </a>
            </li>
            {CONFIG.instagram.url && (
              <li>
                <a href={CONFIG.instagram.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:text-creme">
                  Instagram {CONFIG.instagram.usuario}
                </a>
              </li>
            )}
            <li>
              <a href="/privacidade.html" className="inline-flex min-h-11 items-center hover:text-creme">
                Privacidade
              </a>
            </li>
          </ul>
        </div>
        <div className="lg:col-span-4">
          <BotaoWhats variante="creme">Agendar uma avaliação</BotaoWhats>
        </div>
        <div className="border-t border-creme/15 pt-6 text-[0.82rem] leading-relaxed text-creme/65 lg:col-span-12">
          <p>Conteúdo informativo, sem finalidade de diagnóstico. A indicação de cada atendimento depende de avaliação profissional.</p>
          <p className="mt-1">
            {p.nomeCompleto} · {p.titulo} · {p.registro}
          </p>
        </div>
      </div>
    </footer>
  );
}

/** Botão flutuante discreto (desktop) e barra fixa no celular. */
export function WhatsFixo() {
  return (
    <>
      <a
        href={waLink()}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 hidden h-14 w-14 place-items-center rounded-full bg-cacau text-creme shadow-[0_12px_30px_-12px_rgba(74,54,46,.6)] transition-transform hover:scale-105 md:grid"
      >
        <IconeWhatsApp className="h-6 w-6" />
        <span className="sr-only">Agendar pelo WhatsApp (abre em nova aba)</span>
      </a>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-cacau/10 bg-creme/95 px-4 pb-[calc(0.6rem+env(safe-area-inset-bottom))] pt-2.5 backdrop-blur-sm md:hidden">
        <BotaoWhats className="w-full">Agendar pelo WhatsApp</BotaoWhats>
      </div>
    </>
  );
}
