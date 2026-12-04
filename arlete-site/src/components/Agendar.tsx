import { useMemo, useRef, useState, type FormEvent } from "react";
import { CONFIG, waLink } from "../config";
import { IconeWhats, TituloSecao } from "./ui";

const hojeISO = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};
const diaDaSemana = (iso: string) => new Date(`${iso}T12:00:00`).getDay();
const formatarData = (iso: string) => iso.split("-").reverse().join("/");
const horariosDoDia = (iso: string) => (iso ? CONFIG.horarios.agenda[diaDaSemana(iso)] ?? [] : []);

type Erros = Partial<Record<"nome" | "tema" | "data", string>>;

export function montarMensagem(nome: string, tema: string, data: string, hora: string) {
  return [
    "Olá, Dra. Arlete! Vim pelo site e gostaria de solicitar uma conversa.",
    `Nome: ${nome.trim()}`,
    `Tema: ${tema || "a definir"}`,
    `Data preferida: ${data ? formatarData(data) : "a combinar"}`,
    `Horário preferido: ${hora || "a combinar"}`,
  ].join("\n");
}

export function Agendar() {
  const [nome, setNome] = useState("");
  const [tema, setTema] = useState("");
  const [data, setData] = useState("");
  const [hora, setHora] = useState("");
  const [erros, setErros] = useState<Erros>({});
  const [enviado, setEnviado] = useState<{ url: string; bloqueado: boolean } | null>(null);
  const nomeRef = useRef<HTMLInputElement>(null);
  const temaRef = useRef<HTMLSelectElement>(null);
  const dataRef = useRef<HTMLInputElement>(null);
  const min = useMemo(hojeISO, []);
  const horarios = horariosDoDia(data);

  const validarData = (v: string): string | undefined => {
    if (!v) return undefined;
    if (v < min) return "Escolha uma data a partir de hoje.";
    if (!horariosDoDia(v).length) return "Dia sem atendimento, escolha outra data.";
    return undefined;
  };

  const aoMudarData = (v: string) => {
    setData(v);
    setHora("");
    setErros((e) => ({ ...e, data: validarData(v) }));
  };

  const enviar = (ev: FormEvent) => {
    ev.preventDefault();
    const novos: Erros = {};
    if (nome.trim().length < 2) novos.nome = "Informe seu nome.";
    if (CONFIG.agendamento.exigirTema && !tema) novos.tema = "Escolha o tema da conversa.";
    const ed = validarData(data);
    if (ed) novos.data = ed;
    setErros(novos);
    if (novos.nome) return nomeRef.current?.focus();
    if (novos.tema) return temaRef.current?.focus();
    if (novos.data) return dataRef.current?.focus();

    const url = waLink(montarMensagem(nome, tema, data, hora));
    const janela = window.open(url, "_blank");
    if (janela) janela.opener = null;
    setEnviado({ url, bloqueado: !janela });
  };

  const temas = CONFIG.temas.length ? CONFIG.temas : ["Ainda não sei, quero conversar"];

  return (
    <section id="agendar" aria-labelledby="t-agendar" className="py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1240px] gap-14 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="rotulo">Solicitar conversa</p>
          <div className="mt-4">
            <TituloSecao id="t-agendar" linhas={["Peça seu horário", "em poucos cliques."]} />
          </div>
          <div className="medida mt-6 max-w-[40ch] space-y-4 text-tinta-suave">
            <p>
              Escolha o tema e o dia e horário de sua preferência. A solicitação chega à Dra. Arlete pelo WhatsApp, já escrita.
            </p>
            <p className="border-l border-ouro pl-4 text-tinta">O escritório confirma o dia e o horário pelo WhatsApp.</p>
            <p className="text-[0.9375rem]">Os horários escolhidos são preferências. Este canal não é um serviço de urgência.</p>
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <div className="rounded-[12px] border border-tinta/15 bg-papel p-6 sm:p-9">
            {enviado ? (
              <div role="status" aria-live="polite">
                <p className="display text-[2rem] leading-tight">Pronto!</p>
                <p className="medida mt-3 text-tinta-suave">
                  Abrimos o WhatsApp com sua solicitação. É só enviar a mensagem. A Dra. Arlete confirma a disponibilidade.
                </p>
                <p className="mt-5 text-[0.9375rem] text-tinta-suave">
                  {enviado.bloqueado ? "O navegador não abriu a nova aba." : "Se a conversa não abriu,"} use o botão abaixo.
                </p>
                <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                  <a className="btn btn-tinta" href={enviado.url} target="_blank" rel="noopener noreferrer">
                    <IconeWhats />
                    Abrir WhatsApp
                  </a>
                  <button type="button" className="btn btn-linha text-tinta" onClick={() => setEnviado(null)}>
                    Editar solicitação
                  </button>
                </div>
              </div>
            ) : (
              <form noValidate onSubmit={enviar} aria-describedby="aviso-form">
                <div className="grid gap-6">
                  <div className="campo">
                    <label htmlFor="f-nome">Nome completo</label>
                    <input
                      ref={nomeRef}
                      id="f-nome"
                      name="nome"
                      autoComplete="name"
                      placeholder="Como devemos te chamar?"
                      value={nome}
                      onChange={(e) => setNome(e.target.value)}
                      aria-invalid={!!erros.nome}
                      aria-describedby={erros.nome ? "e-nome" : undefined}
                      required
                      maxLength={80}
                    />
                    <div aria-live="polite">{erros.nome && <p id="e-nome" className="erro">{erros.nome}</p>}</div>
                  </div>

                  <div className="campo">
                    <label htmlFor="f-tema">
                      Tema da conversa{!CONFIG.agendamento.exigirTema && <span className="font-normal text-tinta-suave"> (opcional)</span>}
                    </label>
                    <select
                      ref={temaRef}
                      id="f-tema"
                      name="tema"
                      value={tema}
                      onChange={(e) => setTema(e.target.value)}
                      aria-invalid={!!erros.tema}
                      aria-describedby={erros.tema ? "e-tema" : undefined}
                    >
                      <option value="">Escolha um tema</option>
                      {temas.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                    <div aria-live="polite">{erros.tema && <p id="e-tema" className="erro">{erros.tema}</p>}</div>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div className="campo">
                      <label htmlFor="f-data">
                        Data preferida <span className="font-normal text-tinta-suave">(opcional)</span>
                      </label>
                      <input
                        ref={dataRef}
                        id="f-data"
                        name="data"
                        type="date"
                        min={min}
                        value={data}
                        onChange={(e) => aoMudarData(e.target.value)}
                        aria-invalid={!!erros.data}
                        aria-describedby={erros.data ? "e-data dica-data" : "dica-data"}
                      />
                      <p id="dica-data" className="mt-1.5 text-[0.8125rem] text-tinta-suave">
                        Segunda a sexta.
                      </p>
                      <div aria-live="polite">{erros.data && <p id="e-data" className="erro">{erros.data}</p>}</div>
                    </div>
                    <div className="campo">
                      <label htmlFor="f-hora">
                        Horário preferido <span className="font-normal text-tinta-suave">(opcional)</span>
                      </label>
                      <select
                        id="f-hora"
                        name="hora"
                        value={hora}
                        onChange={(e) => setHora(e.target.value)}
                        disabled={!data || !!erros.data || !horarios.length}
                        aria-describedby="dica-hora"
                      >
                        <option value="">Escolha um horário</option>
                        {horarios.map((h) => (
                          <option key={h} value={h}>
                            {h}
                          </option>
                        ))}
                      </select>
                      <p id="dica-hora" className="mt-1.5 text-[0.8125rem] text-tinta-suave">
                        {data && !erros.data ? "Blocos de 1 hora." : "Escolha a data primeiro."}
                      </p>
                    </div>
                  </div>

                  <button type="submit" className="btn btn-tinta w-full">
                    <IconeWhats />
                    Enviar solicitação pelo WhatsApp
                  </button>
                  <p id="aviso-form" className="text-[0.875rem] leading-relaxed text-tinta-suave">
                    Ao enviar, você abre uma conversa no WhatsApp com a Dra. Arlete. Este site não guarda os dados digitados.{" "}
                    <a className="link-sublinhado" href="/privacidade.html">
                      Política de privacidade
                    </a>
                    .
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
