import { useMemo, useRef, useState, type FormEvent } from "react";
import { CONFIG, type Dia } from "../config";
import { IconeConversa, TituloSecao } from "./Movimento";

const hojeISO = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
const diaDaSemana = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).getDay() as Dia;
};
const br = (iso: string) => iso.split("-").reverse().join("/");

type Erros = Partial<Record<"nome" | "atendimento" | "data", string>>;

export function Agendar() {
  const [nome, setNome] = useState("");
  const [atendimento, setAtendimento] = useState("");
  const [data, setData] = useState("");
  const [hora, setHora] = useState("");
  const [obs, setObs] = useState("");
  const [erros, setErros] = useState<Erros>({});
  const [url, setUrl] = useState("");
  const [bloqueado, setBloqueado] = useState(false);
  const refNome = useRef<HTMLInputElement>(null);
  const refData = useRef<HTMLInputElement>(null);
  const refAt = useRef<HTMLSelectElement>(null);
  const min = hojeISO();

  const opcoes = CONFIG.atendimentos.length
    ? CONFIG.agendamento.opcoes
    : ["Primeira avaliação", "Ainda não sei, quero conversar"];

  const erroData = (iso: string) => {
    if (!iso) return "";
    if (iso < min) return "Escolha uma data a partir de hoje.";
    if (!(CONFIG.agenda[diaDaSemana(iso)] ?? []).length) return "Dia sem atendimento, escolha outra data";
    return "";
  };

  const horarios = useMemo(() => (data && !erroData(data) ? CONFIG.agenda[diaDaSemana(data)] : []), [data]);

  if (!CONFIG.whatsapp) return null;

  const enviar = (ev: FormEvent) => {
    ev.preventDefault();
    const e: Erros = {};
    if (nome.trim().length < 2) e.nome = "Informe o seu nome.";
    if (CONFIG.agendamento.exigirAtendimento && !atendimento) e.atendimento = "Escolha o atendimento desejado.";
    const ed = erroData(data);
    if (ed) e.data = ed;
    setErros(e);
    if (e.nome) return refNome.current?.focus();
    if (e.atendimento) return refAt.current?.focus();
    if (e.data) return refData.current?.focus();

    const msg = [
      CONFIG.mensagemAgendamento,
      `Nome: ${nome.trim()}`,
      `Atendimento: ${atendimento || "a definir"}`,
      `Data preferida: ${data ? br(data) : "a combinar"}`,
      `Horário preferido: ${hora || "a combinar"}`,
      `Observações: ${obs.trim() || "-"}`,
    ].join("\n");
    const link = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
    setUrl(link);
    const w = window.open(link, "_blank");
    if (w) {
      w.opener = null;
      setBloqueado(false);
    } else setBloqueado(true);
  };

  const rotulo = "mb-2 block text-[0.95rem] font-semibold text-musgo";
  const erro = "mt-2 text-[0.9rem] font-semibold text-[#9A3E22]";

  return (
    <section id="agendar" aria-labelledby="t-agendar" className="bg-areia py-20 md:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <p className="rotulo mb-5">Praticidade</p>
          <TituloSecao id="t-agendar">Peça o seu horário em poucos cliques</TituloSecao>
          <p className="mt-6 max-w-md text-tinta">
            Escolha o atendimento e o melhor dia e horário para você. Sua solicitação chega à Renata pelo WhatsApp, e a Renata confirma a disponibilidade.
          </p>
          <p className="mt-5 max-w-md border-l border-argila pl-4 text-tinta">
            Os horários do formulário são preferências. A profissional confirma o dia e o horário pelo WhatsApp.
          </p>
          <p className="mt-5 max-w-md text-[0.95rem] text-tinta-2">Este não é um serviço de urgência.</p>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-[18px] bg-marfim p-6 md:p-10">
            {url ? (
              <div role="status" aria-live="polite">
                <h3 className="text-[1.9rem] leading-tight">Pronto!</h3>
                <p className="mt-3 text-tinta">
                  Abrimos o WhatsApp com sua solicitação. É só enviar a mensagem. A Renata confirma a disponibilidade.
                </p>
                <p className="mt-5 text-tinta-2 text-[0.95rem]">
                  {bloqueado ? "O navegador bloqueou a nova aba. Use o link abaixo." : "Se o WhatsApp não abriu, use o link abaixo."}
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a href={url} target="_blank" rel="noopener noreferrer" className="btn btn-primario"><IconeConversa /> Abrir WhatsApp</a>
                  <button type="button" className="btn btn-fio" onClick={() => setUrl("")}>Editar solicitação</button>
                </div>
              </div>
            ) : (
              <form noValidate onSubmit={enviar} className="grid gap-6" aria-describedby="aviso-form">
                <div aria-live="polite" className="sr-only">
                  {Object.values(erros).filter(Boolean).length ? "Há campos para corrigir no formulário." : ""}
                </div>
                <div>
                  <label htmlFor="f-nome" className={rotulo}>Nome completo</label>
                  <input
                    ref={refNome}
                    id="f-nome"
                    className="campo"
                    autoComplete="name"
                    placeholder="Como devemos te chamar?"
                    value={nome}
                    required
                    aria-invalid={!!erros.nome}
                    aria-describedby={erros.nome ? "e-nome" : undefined}
                    onChange={(e) => setNome(e.target.value)}
                  />
                  {erros.nome && <p id="e-nome" className={erro}>{erros.nome}</p>}
                </div>

                <div>
                  <label htmlFor="f-at" className={rotulo}>
                    Atendimento desejado{!CONFIG.agendamento.exigirAtendimento && <span className="font-normal text-tinta-2"> (opcional)</span>}
                  </label>
                  <select
                    ref={refAt}
                    id="f-at"
                    className="campo"
                    value={atendimento}
                    aria-invalid={!!erros.atendimento}
                    aria-describedby={erros.atendimento ? "e-at" : undefined}
                    onChange={(e) => setAtendimento(e.target.value)}
                  >
                    <option value="">Escolha um atendimento</option>
                    {opcoes.map((o) => <option key={o} value={o}>{o}</option>)}
                  </select>
                  {erros.atendimento && <p id="e-at" className={erro}>{erros.atendimento}</p>}
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="f-data" className={rotulo}>Data preferida <span className="font-normal text-tinta-2">(opcional)</span></label>
                    <input
                      ref={refData}
                      id="f-data"
                      type="date"
                      className="campo"
                      min={min}
                      value={data}
                      aria-invalid={!!erros.data}
                      aria-describedby={erros.data ? "e-data" : "d-data"}
                      onChange={(e) => {
                        setData(e.target.value);
                        setHora("");
                        setErros((x) => ({ ...x, data: erroData(e.target.value) || undefined }));
                      }}
                    />
                    {erros.data ? <p id="e-data" className={erro}>{erros.data}</p> : <p id="d-data" className="mt-2 text-[0.85rem] text-tinta-2">Segunda a sábado. Domingo sem atendimento.</p>}
                  </div>
                  <div>
                    <label htmlFor="f-hora" className={rotulo}>Horário preferido <span className="font-normal text-tinta-2">(opcional)</span></label>
                    <select id="f-hora" className="campo" value={hora} disabled={!horarios.length} aria-describedby="d-hora" onChange={(e) => setHora(e.target.value)}>
                      <option value="">Escolha um horário</option>
                      {horarios.map((h) => <option key={h} value={h}>{h}</option>)}
                    </select>
                    <p id="d-hora" className="mt-2 text-[0.85rem] text-tinta-2">{horarios.length ? "Horário de início, sujeito a confirmação." : "Escolha a data para ver os horários."}</p>
                  </div>
                </div>

                <div>
                  <label htmlFor="f-obs" className={rotulo}>Observações <span className="font-normal text-tinta-2">(opcional)</span></label>
                  <textarea
                    id="f-obs"
                    className="campo min-h-28 resize-y"
                    maxLength={300}
                    placeholder="Se quiser, conte o que você precisa."
                    value={obs}
                    aria-describedby="d-obs"
                    onChange={(e) => setObs(e.target.value)}
                  />
                  <p id="d-obs" className="mt-2 flex justify-between gap-4 text-[0.85rem] text-tinta-2">
                    <span>Não é preciso informar dados de saúde aqui. Conversamos com calma pelo WhatsApp.</span>
                    <span aria-hidden="true" className="shrink-0">{obs.length}/300</span>
                  </p>
                </div>

                <div>
                  <button type="submit" className="btn btn-primario w-full sm:w-auto"><IconeConversa /> Enviar solicitação pelo WhatsApp</button>
                  <p id="aviso-form" className="mt-4 text-[0.9rem] text-tinta-2">
                    Ao enviar, você abre uma conversa no WhatsApp com a Renata. Este site não guarda os dados digitados.{" "}
                    <a href="/privacidade.html" className="text-musgo underline underline-offset-4">Privacidade</a>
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
