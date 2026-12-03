import { useMemo, useState, type FormEvent } from "react";
import { CONFIG } from "../config";
import { waLink } from "../lib/whatsapp";
import { Container, SectionTitle, WhatsIcon } from "./ui";

const MSG_INICIAL = "Olá! Vim pelo site do Studio Movimentar e gostaria de solicitar um agendamento.";
const toMin = (h: string) => +h.slice(0, 2) * 60 + +h.slice(3, 5);
const pad = (n: number) => String(n).padStart(2, "0");
const toHora = (m: number) => `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;

function hojeISO() {
  const d = new Date();
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
function diaDaSemana(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).getDay();
}
function diaAberto(iso: string) {
  const h = CONFIG.horarios.find((x) => x.dia === diaDaSemana(iso));
  return Boolean(h?.abre && h?.fecha);
}
/** Blocos de 1 hora para o dia escolhido, sem almoço e sem o horário de fechamento */
function blocos(iso: string) {
  const h = iso ? CONFIG.horarios.find((x) => x.dia === diaDaSemana(iso)) : CONFIG.horarios.find((x) => x.abre);
  if (!h?.abre || !h?.fecha) return [];
  const ini = Math.max(toMin(h.abre), toMin(CONFIG.agenda.inicio));
  const fim = Math.min(toMin(h.fecha) - 60, toMin(CONFIG.agenda.ultimoInicio));
  const alm = CONFIG.agenda.almoco;
  const out: string[] = [];
  for (let m = ini; m <= fim; m += 60) {
    if (alm && m + 60 > toMin(alm.de) && m < toMin(alm.ate)) continue;
    out.push(toHora(m));
  }
  return out;
}
const fmtData = (iso: string) => iso.split("-").reverse().join("/");

type Erros = Partial<Record<"nome" | "atendimento" | "data" | "horario", string>>;

const campo =
  "mt-2 block w-full min-h-12 rounded-[14px] border bg-white px-4 py-3 text-base text-ink placeholder:text-ink-soft/80 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-azul";

export function Agendar() {
  const [nome, setNome] = useState("");
  const [atendimento, setAtendimento] = useState("");
  const [data, setData] = useState("");
  const [horario, setHorario] = useState("");
  const [obs, setObs] = useState("");
  const [erros, setErros] = useState<Erros>({});
  const [enviado, setEnviado] = useState<string | null>(null);
  const [abrindo, setAbrindo] = useState(false);

  const opcoes = CONFIG.agendamento.opcoes.length
    ? CONFIG.agendamento.opcoes
    : ["Primeira avaliação", "Ainda não sei, quero conversar"];
  const horas = useMemo(() => (data && !diaAberto(data) ? [] : blocos(data)), [data]);
  const minData = hojeISO();

  function validar(): Erros {
    const e: Erros = {};
    if (nome.trim().length < 2) e.nome = "Escreva seu nome para a equipe saber com quem vai falar.";
    if (CONFIG.agendamento.exigirAtendimento && !atendimento) e.atendimento = "Escolha um atendimento.";
    if (data) {
      if (data < minData) e.data = "Escolha uma data a partir de hoje.";
      else if (!diaAberto(data)) e.data = "Dia sem atendimento, escolha outra data.";
    }
    if (horario && !horas.includes(horario)) e.horario = "Escolha um horário da lista.";
    return e;
  }

  function onData(v: string) {
    setData(v);
    setEnviado(null);
    if (v && !diaAberto(v)) setErros((x) => ({ ...x, data: "Dia sem atendimento, escolha outra data." }));
    else if (v && v < minData) setErros((x) => ({ ...x, data: "Escolha uma data a partir de hoje." }));
    else setErros((x) => ({ ...x, data: undefined }));
    if (horario && !(v && diaAberto(v) ? blocos(v) : blocos("")).includes(horario)) setHorario("");
  }

  function enviar(ev: FormEvent) {
    ev.preventDefault();
    const e = validar();
    setErros(e);
    if (Object.values(e).some(Boolean)) {
      const primeiro = (["nome", "atendimento", "data", "horario"] as const).find((k) => e[k]);
      if (primeiro) document.getElementById(`ag-${primeiro}`)?.focus();
      return;
    }
    const msg = [
      MSG_INICIAL,
      `Nome: ${nome.trim()}`,
      `Atendimento: ${atendimento || "a definir"}`,
      `Data preferida: ${data ? fmtData(data) : "a combinar"}`,
      `Horário preferido: ${horario || "a combinar"}`,
      `Observações: ${obs.trim() || "-"}`,
    ].join("\n");
    const url = waLink(msg);
    setAbrindo(true);
    const w = window.open(url, "_blank");
    if (w) w.opener = null;
    setEnviado(url);
    setAbrindo(false);
  }

  const desc = (k: keyof Erros, extra?: string) =>
    [erros[k] ? `ag-${k}-erro` : "", extra ?? ""].filter(Boolean).join(" ") || undefined;
  const borda = (k: keyof Erros) => (erros[k] ? "border-[#b42318]" : "border-line");

  return (
    <section id="agendar" aria-labelledby="titulo-agendar" className="bg-mist py-20 lg:py-32">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <p className="label mb-5">Praticidade</p>
          <SectionTitle
            id="titulo-agendar"
            lines={["Peça seu horário", "em poucos cliques."]}
            className="text-[clamp(2.3rem,3.6vw,3rem)] text-deep"
            waveColor="var(--color-verde)"
          />
          <p className="mt-6 max-w-[40ch] text-ink-soft">
            Escolha o atendimento e o melhor dia e horário para você. Sua solicitação chega à equipe pelo
            WhatsApp, e a equipe confirma a disponibilidade.
          </p>
          <p className="mt-4 max-w-[40ch] font-semibold text-deep">A equipe confirma o dia e o horário pelo WhatsApp.</p>
        </div>

        <div className="lg:col-span-7">
          <form
            noValidate
            onSubmit={enviar}
            className="rounded-[20px] border border-line bg-paper p-6 sm:p-10"
            aria-describedby="ag-aviso"
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="ag-nome" className="font-semibold">
                  Nome completo <span className="font-normal text-ink-soft">(obrigatório)</span>
                </label>
                <input
                  id="ag-nome"
                  name="nome"
                  autoComplete="name"
                  required
                  value={nome}
                  onChange={(e) => {
                    setNome(e.target.value);
                    if (erros.nome) setErros((x) => ({ ...x, nome: undefined }));
                  }}
                  placeholder="Como devemos te chamar?"
                  aria-invalid={Boolean(erros.nome)}
                  aria-describedby={desc("nome")}
                  className={`${campo} ${borda("nome")}`}
                />
                {erros.nome && (
                  <p id="ag-nome-erro" className="mt-2 text-[0.92rem] font-semibold text-[#b42318]">
                    {erros.nome}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="ag-atendimento" className="font-semibold">
                  Atendimento desejado{" "}
                  {!CONFIG.agendamento.exigirAtendimento && <span className="font-normal text-ink-soft">(opcional)</span>}
                </label>
                <select
                  id="ag-atendimento"
                  value={atendimento}
                  onChange={(e) => setAtendimento(e.target.value)}
                  aria-invalid={Boolean(erros.atendimento)}
                  aria-describedby={desc("atendimento")}
                  className={`${campo} ${borda("atendimento")} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2214%22 height=%228%22 fill=%22none%22><path d=%22M1 1l6 6 6-6%22 stroke=%22%231e3f7a%22 stroke-width=%221.5%22/></svg>')] bg-[length:14px_8px] bg-[position:right_1rem_center] bg-no-repeat pr-10`}
                >
                  <option value="">Escolha um atendimento</option>
                  {opcoes.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
                {erros.atendimento && (
                  <p id="ag-atendimento-erro" className="mt-2 text-[0.92rem] font-semibold text-[#b42318]">
                    {erros.atendimento}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="ag-data" className="font-semibold">
                  Data preferida <span className="font-normal text-ink-soft">(opcional)</span>
                </label>
                <input
                  id="ag-data"
                  type="date"
                  min={minData}
                  value={data}
                  onChange={(e) => onData(e.target.value)}
                  aria-invalid={Boolean(erros.data)}
                  aria-describedby={desc("data", "ag-data-dica")}
                  className={`${campo} ${borda("data")}`}
                />
                <p id="ag-data-dica" className="mt-2 text-[0.88rem] text-ink-soft">
                  Atendimento de segunda a sexta.
                </p>
                {erros.data && (
                  <p id="ag-data-erro" role="alert" className="mt-1 text-[0.92rem] font-semibold text-[#b42318]">
                    {erros.data}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="ag-horario" className="font-semibold">
                  Horário preferido <span className="font-normal text-ink-soft">(opcional)</span>
                </label>
                <select
                  id="ag-horario"
                  value={horario}
                  onChange={(e) => setHorario(e.target.value)}
                  disabled={horas.length === 0}
                  aria-invalid={Boolean(erros.horario)}
                  aria-describedby={desc("horario")}
                  className={`${campo} ${borda("horario")} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2214%22 height=%228%22 fill=%22none%22><path d=%22M1 1l6 6 6-6%22 stroke=%22%231e3f7a%22 stroke-width=%221.5%22/></svg>')] bg-[length:14px_8px] bg-[position:right_1rem_center] bg-no-repeat pr-10 disabled:opacity-60`}
                >
                  <option value="">Escolha um horário</option>
                  {horas.map((h) => (
                    <option key={h} value={h}>
                      {h}
                    </option>
                  ))}
                </select>
                {erros.horario && (
                  <p id="ag-horario-erro" className="mt-2 text-[0.92rem] font-semibold text-[#b42318]">
                    {erros.horario}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="ag-obs" className="font-semibold">
                  Observações <span className="font-normal text-ink-soft">(opcional)</span>
                </label>
                <textarea
                  id="ag-obs"
                  rows={3}
                  maxLength={300}
                  value={obs}
                  onChange={(e) => setObs(e.target.value)}
                  placeholder="Se quiser, conte o que você precisa."
                  aria-describedby="ag-obs-dica ag-obs-cont"
                  className={`${campo} border-line resize-y`}
                />
                <div className="mt-2 flex justify-between gap-4 text-[0.85rem] text-ink-soft">
                  <p id="ag-obs-dica">Não é preciso informar dados de saúde aqui. Conversamos com calma pelo WhatsApp.</p>
                  <p id="ag-obs-cont" className="shrink-0 tabular-nums">
                    {obs.length}/300
                  </p>
                </div>
              </div>
            </div>

            <button type="submit" className="btn btn-primary mt-8 w-full sm:w-auto" aria-busy={abrindo}>
              <WhatsIcon />
              {abrindo ? "Abrindo o WhatsApp..." : "Enviar solicitação pelo WhatsApp"}
            </button>

            <p id="ag-aviso" className="mt-5 text-[0.9rem] text-ink-soft">
              Ao enviar, você abre uma conversa no WhatsApp com a equipe. Este site não guarda os dados digitados. Os
              horários escolhidos são preferências, sujeitas à confirmação da equipe. Este não é um serviço de urgência.{" "}
              <a href="/privacidade.html" className="link">
                Privacidade
              </a>
            </p>

            <div aria-live="polite">
              {enviado && (
                <div className="mt-6 rounded-[14px] border border-verde-texto/40 bg-white p-5">
                  <p className="font-semibold text-deep">
                    Pronto! Abrimos o WhatsApp com sua solicitação. É só enviar a mensagem. A equipe confirma a
                    disponibilidade.
                  </p>
                  <p className="mt-2 text-[0.92rem] text-ink-soft">
                    O WhatsApp não abriu?{" "}
                    <a href={enviado} target="_blank" rel="noopener noreferrer" className="link font-semibold">
                      Abrir WhatsApp
                    </a>
                  </p>
                </div>
              )}
            </div>
          </form>
        </div>
      </Container>
    </section>
  );
}
