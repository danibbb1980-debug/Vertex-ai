import { useEffect, useId, useMemo, useRef, useState, type FormEvent } from "react";
import { CONFIG } from "../config";
import { blocosDoDia, formatarData, hojeISO, horarioDoDia, parseData } from "../lib/agenda";
import { SectionTitle, WaIcon } from "./ui";

type Campo = "nome" | "atendimento" | "local" | "data" | "hora";
const LIMITE_OBS = 300;
const EM_CASA = CONFIG.agendamento.locais[1];

export function montarMensagem(d: {
  nome: string;
  atendimento: string;
  local: string;
  data: string;
  hora: string;
  obs: string;
}) {
  return [
    "Olá! Vim pelo site e gostaria de solicitar um agendamento.",
    `Nome: ${d.nome.trim()}`,
    `Atendimento: ${d.atendimento || "a definir"}`,
    `Local: ${d.local}`,
    `Data preferida: ${d.data ? formatarData(d.data) : "a combinar"}`,
    `Horário preferido: ${d.hora || "a combinar"}`,
    `Observações: ${d.obs.trim() || "-"}`,
  ].join("\n");
}

export function Agendar() {
  const uid = useId().replace(/:/g, "");
  const ids = (k: string) => `${uid}-${k}`;
  const opcoesAtendimento = [
    ...CONFIG.areas.map((a) => `Fisioterapia ${a.nome.toLowerCase()}`),
    ...CONFIG.agendamento.extras,
  ];

  const [nome, setNome] = useState("");
  const [atendimento, setAtendimento] = useState("");
  const [local, setLocal] = useState("");
  const [data, setData] = useState("");
  const [hora, setHora] = useState("");
  const [obs, setObs] = useState("");
  const [erros, setErros] = useState<Partial<Record<Campo, string>>>({});
  const [enviado, setEnviado] = useState<{ url: string; bloqueado: boolean } | null>(null);
  const [hoje, setHoje] = useState<string | undefined>(undefined);
  const [agora, setAgora] = useState<number | null>(null);
  const confirmacao = useRef<HTMLDivElement>(null);
  const form = useRef<HTMLFormElement>(null);

  // Datas dependem do relógio do visitante: calculadas só no navegador.
  useEffect(() => {
    setHoje(hojeISO());
    const d = new Date();
    setAgora(d.getHours() * 60 + d.getMinutes());
  }, []);

  const emCasa = local === EM_CASA;
  const horaObrigatoria = !emCasa;
  const dataObrigatoria = !emCasa;

  const blocos = useMemo(() => {
    if (!data || erroData(data)) return [];
    let b = blocosDoDia(data);
    if (hoje && data === hoje && agora !== null) {
      b = b.filter((h) => Number(h.slice(0, 2)) * 60 + Number(h.slice(3)) > agora + 30);
    }
    return b;
  }, [data, hoje, agora]);

  function erroData(v: string): string | undefined {
    const d = parseData(v);
    if (!d) return "Informe uma data válida.";
    if (hoje && v < hoje) return "Escolha uma data a partir de hoje.";
    if (!horarioDoDia(v)) return "Dia sem atendimento, escolha outra data.";
    return undefined;
  }

  function validar(): Partial<Record<Campo, string>> {
    const e: Partial<Record<Campo, string>> = {};
    if (nome.trim().length < 2) e.nome = "Informe o seu nome.";
    if (CONFIG.agendamento.exigirAtendimento && !atendimento) e.atendimento = "Escolha o atendimento desejado.";
    if (!local) e.local = "Escolha o local do atendimento.";
    if (data) {
      const ed = erroData(data);
      if (ed) e.data = ed;
    } else if (dataObrigatoria && local) {
      e.data = "Escolha a data preferida.";
    }
    if (horaObrigatoria && local && !e.data && data && !hora) e.hora = "Escolha um horário.";
    if (data && !e.data && blocos.length === 0 && horaObrigatoria && local)
      e.hora = "Não há mais horários nesta data, escolha outra.";
    return e;
  }

  function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    const e = validar();
    setErros(e);
    const primeiro = (Object.keys(e) as Campo[])[0];
    if (primeiro) {
      document.getElementById(ids(primeiro))?.focus();
      return;
    }
    const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(
      montarMensagem({ nome, atendimento, local, data, hora, obs }),
    )}`;
    // Abre sem 'noopener' na string para poder detectar bloqueio; o opener é anulado em seguida.
    const w = window.open(url, "_blank");
    if (w) {
      try {
        w.opener = null;
      } catch {
        /* ignora */
      }
    }
    setEnviado({ url, bloqueado: !w });
  }

  useEffect(() => {
    if (enviado) confirmacao.current?.focus();
  }, [enviado]);

  function reiniciar() {
    setNome("");
    setAtendimento("");
    setLocal("");
    setData("");
    setHora("");
    setObs("");
    setErros({});
    setEnviado(null);
    requestAnimationFrame(() => document.getElementById(ids("nome"))?.focus());
  }

  const descr = (k: Campo, extra?: string) =>
    [erros[k] ? ids(`${k}-erro`) : "", extra ?? ""].filter(Boolean).join(" ") || undefined;
  const Erro = ({ k }: { k: Campo }) =>
    erros[k] ? (
      <p id={ids(`${k}-erro`)} className="mt-2 text-[0.875rem] font-medium text-[#b3261e]">
        {erros[k]}
      </p>
    ) : null;
  const Rotulo = ({ k, children, opcional }: { k: string; children: string; opcional?: boolean }) => (
    <label htmlFor={ids(k)} className="mb-2 block text-[0.9375rem] font-medium">
      {children}
      {opcional && <span className="font-normal text-stone"> (opcional)</span>}
    </label>
  );

  const nErros = Object.keys(erros).length;

  return (
    <section id="agendar" aria-labelledby="titulo-agendar" className="bg-paper py-24 md:py-36">
      <div className="wrap grid grid-cols-1 gap-y-12 md:grid-cols-12 md:gap-x-10">
        <div className="md:col-span-5">
          <div className="md:sticky md:top-[calc(var(--bar-h)+var(--header-h)+48px)]">
            <SectionTitle id="titulo-agendar" label="Praticidade" lines={["Peça seu horário", "em poucos cliques."]} />
            <p className="mt-8 max-w-[27rem] text-ink/80">
              Escolha o atendimento, o dia e o horário que preferir. Sua solicitação chega à{" "}
              {CONFIG.profissional.nome.split(" ")[0]} pelo WhatsApp, e ela confirma a disponibilidade.
            </p>
            <p className="mt-4 max-w-[27rem] text-[0.9375rem] text-stone">
              Data e horário são preferências, sujeitas à confirmação da clínica. Este não é um serviço de urgência.
            </p>
          </div>
        </div>

        <div className="md:col-span-7">
          <div className="rounded-[var(--radius-card)] border border-ink/15 bg-white p-5 sm:p-9">
            {enviado ? (
              <div ref={confirmacao} tabIndex={-1} role="status" className="outline-none">
                <svg viewBox="0 0 40 40" className="h-10 w-10" aria-hidden="true">
                  <circle cx="20" cy="20" r="18" fill="none" stroke="var(--color-arc)" strokeWidth="1.25" />
                  <path d="M13 20.5l4.5 4.5L27 15.5" fill="none" stroke="var(--color-ink)" strokeWidth="1.5" />
                </svg>
                <p className="font-display mt-6 text-[1.9rem] leading-tight">Pronto!</p>
                <p className="mt-3 max-w-[30rem] text-ink/85">
                  Abrimos o WhatsApp com sua solicitação. É só enviar a mensagem. A{" "}
                  {CONFIG.profissional.nome.split(" ")[0]} confirma a disponibilidade.
                </p>
                <p className="mt-5 text-[0.9375rem] text-stone">
                  {enviado.bloqueado
                    ? "O navegador bloqueou a nova aba. Use o botão abaixo para abrir a conversa."
                    : "Se a conversa não abriu, use o botão abaixo."}
                </p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <a href={enviado.url} target="_blank" rel="noopener noreferrer" className="btn btn-solid-dark">
                    <WaIcon />
                    Abrir WhatsApp
                  </a>
                  <button type="button" onClick={reiniciar} className="btn btn-line-dark">
                    Fazer outra solicitação
                  </button>
                </div>
              </div>
            ) : (
              <form ref={form} noValidate onSubmit={onSubmit} aria-describedby={ids("resumo")}>
                <p id={ids("resumo")} aria-live="polite" className={nErros ? "mb-6 rounded-xl bg-[#fbeceb] px-4 py-3 text-[0.9375rem] text-[#8c1d18]" : "sr-only"}>
                  {nErros ? `Revise ${nErros === 1 ? "1 campo" : `${nErros} campos`} antes de enviar.` : ""}
                </p>

                <div className="grid gap-6">
                  <div>
                    <Rotulo k="nome">Nome completo</Rotulo>
                    <input
                      id={ids("nome")}
                      name="nome"
                      className="field"
                      autoComplete="name"
                      placeholder="Como devemos te chamar?"
                      value={nome}
                      maxLength={80}
                      required
                      aria-invalid={!!erros.nome}
                      aria-describedby={descr("nome")}
                      onChange={(e) => setNome(e.target.value)}
                    />
                    <Erro k="nome" />
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <Rotulo k="atendimento" opcional={!CONFIG.agendamento.exigirAtendimento}>
                        Atendimento desejado
                      </Rotulo>
                      <select
                        id={ids("atendimento")}
                        name="atendimento"
                        className="field"
                        value={atendimento}
                        aria-invalid={!!erros.atendimento}
                        aria-describedby={descr("atendimento")}
                        onChange={(e) => setAtendimento(e.target.value)}
                      >
                        <option value="">Escolha o atendimento</option>
                        {opcoesAtendimento.map((o) => (
                          <option key={o} value={o}>
                            {o}
                          </option>
                        ))}
                      </select>
                      <Erro k="atendimento" />
                    </div>
                    <div>
                      <Rotulo k="local">Local do atendimento</Rotulo>
                      <select
                        id={ids("local")}
                        name="local"
                        className="field"
                        value={local}
                        required
                        aria-invalid={!!erros.local}
                        aria-describedby={descr("local")}
                        onChange={(e) => {
                          setLocal(e.target.value);
                          setErros((x) => ({ ...x, local: undefined, hora: undefined, data: x.data && data ? x.data : undefined }));
                        }}
                      >
                        <option value="">Escolha o local</option>
                        {CONFIG.agendamento.locais.map((o) => (
                          <option key={o} value={o}>
                            {o}
                          </option>
                        ))}
                      </select>
                      <Erro k="local" />
                    </div>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <Rotulo k="data" opcional={!dataObrigatoria}>
                        Data preferida
                      </Rotulo>
                      <input
                        id={ids("data")}
                        name="data"
                        type="date"
                        className="field"
                        min={hoje}
                        value={data}
                        aria-invalid={!!erros.data}
                        aria-describedby={descr("data", ids("data-ajuda"))}
                        onChange={(e) => {
                          const v = e.target.value;
                          setData(v);
                          setHora("");
                          setErros((x) => ({ ...x, data: v ? erroData(v) : undefined, hora: undefined }));
                        }}
                      />
                      <p id={ids("data-ajuda")} className="mt-2 text-[0.8125rem] text-stone">
                        Atendimento de segunda a sexta.
                      </p>
                      <Erro k="data" />
                    </div>
                    <div>
                      <Rotulo k="hora" opcional={!horaObrigatoria}>
                        Horário preferido
                      </Rotulo>
                      <select
                        id={ids("hora")}
                        name="hora"
                        className="field"
                        value={hora}
                        disabled={blocos.length === 0}
                        aria-invalid={!!erros.hora}
                        aria-describedby={descr("hora", ids("hora-ajuda"))}
                        onChange={(e) => {
                          setHora(e.target.value);
                          setErros((x) => ({ ...x, hora: undefined }));
                        }}
                      >
                        <option value="">Escolha um horário</option>
                        {blocos.map((h) => (
                          <option key={h} value={h}>
                            {h}
                          </option>
                        ))}
                      </select>
                      <p id={ids("hora-ajuda")} className="mt-2 text-[0.8125rem] text-stone">
                        {emCasa
                          ? "O horário do atendimento a domicílio é combinado pelo WhatsApp."
                          : data && !erros.data
                            ? "Horários de início, em blocos de 1 hora."
                            : "Os horários aparecem depois que você escolhe a data."}
                      </p>
                      <Erro k="hora" />
                    </div>
                  </div>

                  <div>
                    <Rotulo k="obs" opcional>
                      Observações
                    </Rotulo>
                    <textarea
                      id={ids("obs")}
                      name="obs"
                      rows={3}
                      maxLength={LIMITE_OBS}
                      className="field min-h-[7rem] resize-y"
                      placeholder="Se quiser, conte o que você precisa."
                      value={obs}
                      aria-describedby={ids("obs-ajuda")}
                      onChange={(e) => setObs(e.target.value.slice(0, LIMITE_OBS))}
                    />
                    <div id={ids("obs-ajuda")} className="mt-2 flex justify-between gap-4 text-[0.8125rem] text-stone">
                      <span>Não é preciso informar dados de saúde aqui. Conversamos com calma pelo WhatsApp.</span>
                      <span className="nums shrink-0" aria-hidden="true">
                        {obs.length}/{LIMITE_OBS}
                      </span>
                    </div>
                  </div>
                </div>

                <button type="submit" className="btn btn-solid-dark mt-8 w-full sm:w-auto">
                  <WaIcon />
                  Enviar solicitação pelo WhatsApp
                </button>
                <p className="mt-5 text-[0.8125rem] leading-relaxed text-stone">
                  Ao enviar, você abre uma conversa no WhatsApp com a {CONFIG.profissional.nome.split(" ")[0]}. Este
                  site não guarda os dados digitados.{" "}
                  <a href="/privacidade" className="ulink-static text-ink">
                    Privacidade
                  </a>
                  .
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
