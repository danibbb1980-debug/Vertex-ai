import { CONFIG } from "../config";
import { enderecoCidade, enderecoLinha, linkWhatsapp } from "../lib/contato";
import { Horarios } from "./Secoes";
import { Marca } from "./Topo";
import { BotaoWhatsapp, LinkExterno, Recipiente, Titulo } from "./ui";

export function Contato() {
  const itens = [
    {
      r: "WhatsApp",
      c: (
        <a href={linkWhatsapp()} target="_blank" rel="noopener noreferrer" className="link num text-petroleo">
          {CONFIG.whatsappExibicao}
          <span className="sr-only"> (abre em nova aba)</span>
        </a>
      ),
      ok: Boolean(CONFIG.whatsapp),
    },
    {
      r: "Instagram",
      c: (
        <a href={CONFIG.instagram.url} target="_blank" rel="noopener noreferrer" className="link text-petroleo break-all">
          {CONFIG.instagram.usuario}
          <span className="sr-only"> (abre em nova aba)</span>
        </a>
      ),
      ok: Boolean(CONFIG.instagram.url),
    },
    {
      r: "E-mail",
      c: (
        <a href={`mailto:${CONFIG.email}`} className="link text-petroleo">
          {CONFIG.email}
        </a>
      ),
      ok: Boolean(CONFIG.email),
    },
    {
      r: "Endereço",
      c: (
        <>
          <address className="not-italic">
            {enderecoLinha()}
            <br />
            {enderecoCidade()}
          </address>
          {CONFIG.endereco.maps && (
            <LinkExterno href={CONFIG.endereco.maps} className="link mt-2 inline-flex items-center gap-1.5 text-petroleo">
              Como chegar
            </LinkExterno>
          )}
        </>
      ),
      ok: Boolean(CONFIG.endereco.rua),
    },
  ].filter((i) => i.ok);

  return (
    <section id="contato" aria-labelledby="t-contato" className="border-t border-fio py-20 md:py-28">
      <Recipiente className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <Titulo id="t-contato" rotulo="Contato" linhas={["Fale com", "a clínica."]} />
        <div>
          <dl className="border-t border-petroleo/25">
            {itens.map((i) => (
              <div key={i.r} className="grid gap-2 border-b border-petroleo/25 py-6 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-8">
                <dt className="rotulo pt-1 text-ardosia">{i.r}</dt>
                <dd className="text-[1.08rem]">{i.c}</dd>
              </div>
            ))}
            <div className="grid gap-2 py-6 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-8">
              <dt className="rotulo pt-4 text-ardosia">Horários</dt>
              <dd>
                <Horarios />
              </dd>
            </div>
          </dl>
          <BotaoWhatsapp className="mt-6" />
        </div>
      </Recipiente>
    </section>
  );
}

export function CtaFinal() {
  return (
    <section aria-labelledby="t-cta" className="escuro relative overflow-hidden bg-petroleo py-24 text-papel md:py-32">
      <svg
        className="trajetoria-tom pointer-events-none absolute inset-0 size-full"
        viewBox="0 0 1200 500"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M -20 490 C 400 492, 700 450, 880 300 S 1110 88, 1180 70" fill="none" stroke="var(--color-salvia)" strokeWidth="2" strokeLinecap="round" />
        <circle cx="1180" cy="70" r="6" fill="var(--color-salvia)" />
      </svg>
      <Recipiente className="relative">
        <Titulo
          id="t-cta"
          escuro
          linhas={["O primeiro passo", "é uma conversa."]}
          tamanho="text-[clamp(1.9rem,6vw,4rem)]"
        />
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <BotaoWhatsapp />
          {CONFIG.secoes.agendar && (
            <a href="#agendar" className="btn btn-contorno">
              Solicitar agendamento
            </a>
          )}
          {CONFIG.instagram.url && <LinkExterno href={CONFIG.instagram.url}>Ver no Instagram</LinkExterno>}
        </div>
      </Recipiente>
    </section>
  );
}

export function Rodape() {
  return (
    <footer className="border-t border-fio bg-papel pb-28 pt-14 md:pb-14">
      <Recipiente>
        <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <Marca />
            <p className="mt-4 text-sm text-ardosia">{CONFIG.marca.descritor}</p>
          </div>
          <div className="text-sm leading-relaxed text-tinta">
            <p>{enderecoLinha()}</p>
            <p>{enderecoCidade()}</p>
          </div>
          <ul className="space-y-1 text-sm">
            <li>
              <a className="link inline-block py-1.5 text-petroleo" href={linkWhatsapp()} target="_blank" rel="noopener noreferrer">
                WhatsApp {CONFIG.whatsappExibicao}
              </a>
            </li>
            {CONFIG.instagram.url && (
              <li>
                <a className="link inline-block py-1.5 text-petroleo" href={CONFIG.instagram.url} target="_blank" rel="noopener noreferrer">
                  Instagram {CONFIG.instagram.usuario}
                </a>
              </li>
            )}
            <li>
              <a className="link inline-block py-1.5 text-petroleo" href="/privacidade.html">
                Privacidade
              </a>
            </li>
          </ul>
        </div>
        <p className="mt-12 max-w-[46rem] border-t border-fio pt-6 text-sm text-ardosia">
          Conteúdo informativo, sem finalidade de diagnóstico. A indicação de cada atendimento depende de avaliação
          profissional.
        </p>
      </Recipiente>
    </footer>
  );
}
