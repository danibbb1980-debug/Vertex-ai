import { useId, useMemo, useState, type FormEvent } from "react";
import { CONFIG } from "../config";
import { blocosDoDia, diaAtende, periodo } from "../lib/horarios";
import { IconeWhatsapp, Recipiente, Titulo } from "./ui";

const MAX_OBS = 300;

const hojeISO = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};
const diaSemana = (iso: string) => {
  const [a, m, d] = iso.split("-").map(Number);
  return new Date(a, m - 1, d).getDay();
};
const br = (iso: string) => iso.split("-").reverse().join("/");

type Erros = Partial<Record<"nome" | "atendimento" | "data", string>>;

export function Agendar() {
  const uid = useId();
  const [nome, setNome] = useState("");
  const [atendimento, setAtendimento] = useState("");
  const [data, setData] = useState("");
  const [hora, setHora] = useState("");
  const [obs, setObs] = useState("");
  const [erros, setErros] = useState<Erros>({});
  const [enviado, setEnviado] = useState<{ url: string; bloqueado: boolean } | null>(null);

  const opcoes = useMemo(
    () => [...CONFIG.atendimentos, CONFIG.agendamento.opcaoConversar].filter(Boolean),
    []
  );
  const blocos = useMemo(() => (data && diaAtende(diaSemana(data)) ? blocosDoDia(diaSemana(data)) : []), [data]);
  const grupos = useMemo(() => {
    const g: Record<string, string[]> = {};
    for (const b of blocos) (g[periodo(b)] ??= []).push(b);
    return Object.entries(g);
  }, [blocos]);

  function validarData(v: string): string | undefined {
    if (!v) return undefined;
    if (v < hojeISO()) return "Escolha uma data a partir de hoje.";
    if (!diaAtende(diaSemana(v))) return "Dia sem atendimento, escolha outra data.";
    return undefined;
  }

  function aoMudarData(v: string) {
    setData(v);
    setHora("");
    setErros((e) => ({ ...e, data: validarData(v) }));
  }

  function enviar(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const e: Erros = {};
    if (nome.trim().length < 2) e.nome = "Informe seu nome.";
    if (CONFIG.agendamento.exigirAtendimento && !atendimento) e.atendimento = "Escolha o atendimento.";
    const ed = validarData(data);
    if (ed) e.data = ed;
    setErros(e);
    if (Object.keys(e).length) {
      const primeiro = Object.keys(e)[0];
      document.getElementById(`${uid}-${primeiro}`)?.focus();
      return;
    }
    const msg = [
      "Olá! Vim pelo site e gostaria de solicitar um agendamento.",
      `Nome: ${nome.trim()}`,
      `Atendimento: ${atendimento || "a definir"}`,
      `Data preferida: ${data ? br(data) : "a combinar"}`,
      `Horário preferido: ${hora ? `${hora} (${periodo(hora).toLowerCase()})` : "a combinar"}`,
      `Observações: ${obs.trim() || "-"}`,
    ].join("\n");
    const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
    const janela = window.open(url, "_blank");
    if (janela) janela.opener = null;
    setEnviado({ url, bloqueado: !janela });
  }

  const desc = (campo: keyof Erros, extra?: string) =>
    [erros[campo] ? `${uid}-${campo}-erro` : "", extra ?? ""].filter(Boolean).join(" ") || undefined;

  return (
    <section id="agendar" aria-labelledby="t-agendar" className="py-20 md:py-28">
      <Recipiente className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <Titulo id="t-agendar" rotulo="Praticidade" linhas={["Peça seu", "horário em", "poucos passos."]} />
          <p className="mt-6 max-w-[28rem] text-tinta">
            Escolha o atendimento e o dia e horário de sua preferência. Sua solicitação chega à clínica pelo WhatsApp, e a
            clínica confirma a disponibilidade.
          </p>
          <p className="mt-4 max-w-[28rem] text-ardosia">
            Os horários escolhidos aqui são preferências. {CONFIG.agendamento.aviso}
          </p>
          <p className="mt-4 max-w-[28rem] text-sm text-ardosia">Este não é um serviço de urgência.</p>
        </div>

        <div className="rounded-[16px] border border-fio bg-white p-5 sm:p-8">
          {enviado ? (
            <div role="status" aria-live="polite" tabIndex={-1} ref={(el) => el?.focus()} className="outline-none">
              <svg width="88" height="16" viewBox="0 0 88 16" aria-hidden="true">
                <path d="M2 14 C 24 2, 58 0, 84 6" fill="none" stroke="var(--color-salvia)" strokeWidth="2" strokeLinecap="round" />
                <circle cx="84" cy="6" r="3" fill="var(--color-salvia)" />
              </svg>
              <p className="display mt-5 text-[1.5rem] text-petroleo">Pronto!</p>
              <p className="mt-4 text-tinta">
                Abrimos o WhatsApp com sua solicitação. É só enviar a mensagem. A clínica confirma a disponibilidade.
              </p>
              <p className="mt-4 text-ardosia">
                {enviado.bloqueado ? "Se o WhatsApp não abriu, use o link abaixo." : "Não abriu? Use o link abaixo."}
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href={enviado.url} target="_blank" rel="noopener noreferrer" className="btn btn-primario">
                  <IconeWhatsapp />
                  Abrir WhatsApp
                  <span className="sr-only"> (abre em nova aba)</span>
                </a>
                <button type="button" className="btn btn-contorno" onClick={() => setEnviado(null)}>
                  Editar solicitação
                </button>
              </div>
            </div>
          ) : (
            <form noValidate onSubmit={enviar} aria-describedby={`${uid}-ajuda`}>
              <div aria-live="polite" className="sr-only">
                {Object.values(erros).filter(Boolean).length
                  ? `Revise o formulário: ${Object.values(erros).filter(Boolean).join(" ")}`
                  : ""}
              </div>

              <div className="grid gap-6">
                <div>
                  <label htmlFor={`${uid}-nome`} className="mb-2 block font-semibold">
                    Nome completo <span aria-hidden="true">*</span>
                    <span className="sr-only">(obrigatório)</span>
                  </label>
                  <input
                    id={`${uid}-nome`}
                    className="campo"
                    type="text"
                    autoComplete="name"
                    placeholder="Como devemos te chamar?"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    aria-required="true"
                    aria-invalid={Boolean(erros.nome)}
                    aria-describedby={desc("nome")}
                  />
                  {erros.nome && (
                    <p id={`${uid}-nome-erro`} className="mt-2 text-sm font-semibold text-[#a3362b]">
                      {erros.nome}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor={`${uid}-atendimento`} className="mb-2 block font-semibold">
                    Atendimento desejado{" "}
                    {CONFIG.agendamento.exigirAtendimento ? (
                      <span aria-hidden="true">*</span>
                    ) : (
                      <span className="font-normal text-ardosia">(opcional)</span>
                    )}
                  </label>
                  <select
                    id={`${uid}-atendimento`}
                    className="campo"
                    value={atendimento}
                    onChange={(e) => setAtendimento(e.target.value)}
                    aria-invalid={Boolean(erros.atendimento)}
                    aria-describedby={desc("atendimento")}
                  >
                    <option value="">Escolha o atendimento</option>
                    {opcoes.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                  {erros.atendimento && (
                    <p id={`${uid}-atendimento-erro`} className="mt-2 text-sm font-semibold text-[#a3362b]">
                      {erros.atendimento}
                    </p>
                  )}
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor={`${uid}-data`} className="mb-2 block font-semibold">
                      Data preferida <span className="font-normal text-ardosia">(opcional)</span>
                    </label>
                    <input
                      id={`${uid}-data`}
                      className="campo"
                      type="date"
                      min={hojeISO()}
                      value={data}
                      onChange={(e) => aoMudarData(e.target.value)}
                      aria-invalid={Boolean(erros.data)}
                      aria-describedby={desc("data", `${uid}-data-dica`)}
                    />
                    <p id={`${uid}-data-dica`} className="mt-2 text-sm text-ardosia">
                      Segunda a sexta.
                    </p>
                    {erros.data && (
                      <p id={`${uid}-data-erro`} className="mt-1 text-sm font-semibold text-[#a3362b]">
                        {erros.data}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor={`${uid}-hora`} className="mb-2 block font-semibold">
                      Horário preferido <span className="font-normal text-ardosia">(opcional)</span>
                    </label>
                    <select
                      id={`${uid}-hora`}
                      className="campo"
                      value={hora}
                      onChange={(e) => setHora(e.target.value)}
                      disabled={!blocos.length}
                      aria-describedby={`${uid}-hora-dica`}
                    >
                      <option value="">Escolha um horário</option>
                      {grupos.map(([p, hs]) => (
                        <optgroup key={p} label={p}>
                          {hs.map((h) => (
                            <option key={h} value={h}>
                              {h}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                    <p id={`${uid}-hora-dica`} className="mt-2 text-sm text-ardosia">
                      {blocos.length ? "Manhã, tarde ou noite." : "Escolha a data para ver os horários."}
                    </p>
                  </div>
                </div>

                <div>
                  <label htmlFor={`${uid}-obs`} className="mb-2 block font-semibold">
                    Observações <span className="font-normal text-ardosia">(opcional)</span>
                  </label>
                  <textarea
                    id={`${uid}-obs`}
                    className="campo min-h-28 resize-y"
                    maxLength={MAX_OBS}
                    rows={3}
                    placeholder="Se quiser, conte o que você precisa."
                    value={obs}
                    onChange={(e) => setObs(e.target.value)}
                    aria-describedby={`${uid}-obs-dica`}
                  />
                  <p id={`${uid}-obs-dica`} className="mt-2 flex justify-between gap-4 text-sm text-ardosia">
                    <span>Não é preciso informar dados de saúde aqui. Conversamos com calma pelo WhatsApp.</span>
                    <span className="num shrink-0" aria-hidden="true">
                      {obs.length}/{MAX_OBS}
                    </span>
                  </p>
                </div>
              </div>

              <button type="submit" className="btn btn-primario mt-8 w-full sm:w-auto">
                <IconeWhatsapp />
                Enviar solicitação pelo WhatsApp
              </button>
              <p id={`${uid}-ajuda`} className="mt-4 text-sm text-ardosia">
                Ao enviar, você abre uma conversa no WhatsApp com a clínica. Este site não guarda os dados digitados.{" "}
                <a href="/privacidade.html" className="link text-petroleo">
                  Privacidade
                </a>
                .
              </p>
            </form>
          )}
        </div>
      </Recipiente>
    </section>
  );
}
