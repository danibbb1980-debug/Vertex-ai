import type { ReactNode } from "react";
import { renderToString, renderToStaticMarkup } from "react-dom/server";
import App from "./App";
import { CONFIG, enderecoLinha } from "./config";
import { Mark } from "./brand/Mark";
import { waLink } from "./lib/whatsapp";
import { buildHead, robotsMetas } from "./head";

export { buildHead, robotsMetas, CONFIG };

export function renderApp(): string {
  return renderToString(<App />);
}

function Casca({ children }: { children: ReactNode }) {
  return (
    <>
      {CONFIG.rascunho && (
        <p className="flex h-[30px] items-center justify-center gap-2 overflow-hidden whitespace-nowrap bg-ink-2 px-4 text-center text-[0.6875rem] leading-none text-mist min-[400px]:text-[0.75rem]">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-arc" aria-hidden="true" />
          Rascunho para avaliação. Informações sujeitas a confirmação.
        </p>
      )}
      <header className="bg-ink text-paper">
        <div className="wrap flex h-16 items-center">
          <a href="/" aria-label={`${CONFIG.marca}, página inicial`}>
            <Mark className="h-10 w-auto" />
          </a>
        </div>
      </header>
      <main id="conteudo" className="wrap py-20 md:py-28">
        {children}
      </main>
      <footer className="bg-ink py-10 text-[0.875rem] text-mist">
        <div className="wrap">
          <p>
            {CONFIG.profissional.nome} · {CONFIG.profissional.cargo} ·{" "}
            <span className="whitespace-nowrap">{CONFIG.profissional.registro}</span>
          </p>
          <p className="mt-1">{enderecoLinha}</p>
        </div>
      </footer>
    </>
  );
}

export function renderPrivacidade(): string {
  return renderToStaticMarkup(
    <Casca>
      <article className="max-w-[40rem]">
        <p className="label text-stone">Privacidade</p>
        <h1 className="display-l mt-5">Como este site lida com os seus dados</h1>
        <div className="mt-10 space-y-5 text-ink/85">
          <p>
            Este site não tem cadastro, não usa cookies, não usa ferramentas de análise de visitas e não guarda
            nenhum dado que você digita.
          </p>
          <p>
            O formulário “Solicitar agendamento” funciona só no seu navegador: ele monta uma mensagem com o que você
            preencheu e abre o WhatsApp. Nada é enviado a um servidor do site. A mensagem só chega à clínica se você
            decidir enviá-la no WhatsApp.
          </p>
          <p>
            A partir daí, a conversa passa a seguir a política de privacidade do WhatsApp e o atendimento da{" "}
            {CONFIG.marca}. Não é preciso informar dados de saúde no formulário.
          </p>
          <p>
            Dúvidas sobre os seus dados podem ser enviadas pelo{" "}
            <a className="ulink-static" href={waLink()} target="_blank" rel="noopener noreferrer">
              WhatsApp {CONFIG.whatsappExibicao}
            </a>
            {CONFIG.email && (
              <>
                {" "}ou pelo e-mail{" "}
                <a className="ulink-static break-all" href={`mailto:${CONFIG.email}`}>
                  {CONFIG.email}
                </a>
              </>
            )}
            .
          </p>
        </div>
        <a href="/" className="btn btn-solid-dark mt-12">
          Voltar ao site
        </a>
      </article>
    </Casca>,
  );
}

export function render404(): string {
  return renderToStaticMarkup(
    <Casca>
      <div className="max-w-[36rem]">
        <p className="label text-stone">Erro 404</p>
        <h1 className="display-l mt-5">Esta página não existe.</h1>
        <p className="mt-6 text-ink/80">O endereço pode ter mudado. Volte ao início ou fale com a clínica.</p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a href="/" className="btn btn-solid-dark">
            Voltar ao início
          </a>
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn-line-dark">
            Falar pelo WhatsApp
          </a>
        </div>
      </div>
    </Casca>,
  );
}
