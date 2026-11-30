import { useId, useMemo, useState } from "react";
import { CONFIG, linkWhatsapp } from "../config";
import { Container, Icone, Titulo } from "./ui";

const pad = (n: number) => String(n).padStart(2, "0");
const isoHoje = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
const diaDaSemana = (iso: string) => new Date(`${iso}T12:00:00`).getDay();

/** Blocos de 1 hora que terminam até o fim de cada turno. */
export function horariosDoDia(dia: number) {
  const out: string[] = [];
  for (const t of CONFIG.horarios[dia] ?? []) {
    const [ha] = t.abre.split(":").map(Number);
    const [hf] = t.fecha.split(":").map(Number);
    for (let h = ha; h + 1 <= hf; h++) out.push(`${pad(h)}:00`);
  }
  return out;
}

export function montarMensagem(d: { nome: string; interesse: string; pratica: string; data: string; hora: string; obs: string }) {
  const data = d.data ? d.data.split("-").reverse().join("/") : "a combinar";
  return [
    CONFIG.agendamento.mensagemInicial,
    `Nome: ${d.nome.trim()}`,
    `Interesse: ${d.interesse || "a definir"}`,
    ...(d.pratica ? [`Já pratica Pilates? ${d.pratica}`] : []),
    `Data preferida: ${data}`,
    `Horário preferido: ${d.hora || "a combinar"}`,
    `Observações: ${d.obs.trim() || "-"}`,
  ].join("\n");
}

const campo = "w-full min-h-12 rounded-xl border border-cafe/25 bg-papel px-4 py-3 text-cafe placeholder:text-cinza/90 focus:border-cafe focus:outline-none focus-visible:outline-2 focus-visible:outline-terracota aria-[invalid=true]:border-[#9b2c1f]";

export function Agendar() {
  const id = useId();
  const [f, setF] = useState({ nome: "", interesse: "", pratica: "", data: "", hora: "", obs: "" });
  const [erros, setErros] = useState<Record<string, string>>({});
  const [enviado, setEnviado] = useState<string | null>(null);
  const dia = f.data ? diaDaSemana(f.data) : null;
  const opcoesHora = useMemo(() => (dia === null ? [] : horariosDoDia(dia)), [dia]);
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF((v) => ({ ...v, [k]: e.target.value }));

  function validar() {
    const e: Record<string, string> = {};
    if (f.nome.trim().length < 2) e.nome = "Escreva seu nome para o estúdio saber com quem fala.";
    if (f.data) {
      if (f.data < isoHoje()) e.data = "Escolha uma data a partir de hoje.";
      else if (horariosDoDia(diaDaSemana(f.data)).length === 0) e.data = "Dia sem atendimento, escolha outra data.";
    }
    if (f.hora && !opcoesHora.includes(f.hora)) e.hora = "Escolha um horário da lista.";
    return e;
  }

  function enviar(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validar();
    setErros(e);
    if (Object.keys(e).length) {
      document.getElementById(`${id}-${Object.keys(e)[0]}`)?.focus();
      return;
    }
    const url = linkWhatsapp(montarMensagem(f));
    window.open(url, "_blank", "noopener");
    setEnviado(url);
  }

  const desc = (k: string) => (erros[k] ? `${id}-${k}-erro` : undefined);
  const Erro = ({ k }: { k: string }) =>
    erros[k] ? <p id={`${id}-${k}-erro`} className="mt-2 text-sm text-[#9b2c1f]">{erros[k]}</p> : null;

  return (
    <section id="agendar" aria-labelledby="agendar-titulo" className="py-24 sm:py-32">
      <Container className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Titulo id="agendar-titulo" rotulo="Pedir horário" linhas={["Peça seu horário", "em poucos passos."]} />
          <p className="mt-8 max-w-[38ch] text-cafe/85">
            Escolha o melhor dia e horário para você. Sua solicitação chega ao estúdio pelo WhatsApp, e o estúdio confirma a disponibilidade. Os horários escolhidos são preferências.
          </p>
        </div>
        <div className="rounded-2xl border border-cafe/15 bg-papel p-5 sm:p-8 lg:col-span-6 lg:col-start-7">
          {enviado ? (
            <div role="status" className="space-y-5">
              <p className="display text-3xl leading-tight">Pronto! Abrimos o WhatsApp com sua solicitação.</p>
              <p className="text-cafe/85">É só enviar a mensagem. O estúdio confirma a disponibilidade.</p>
              <p className="text-sm text-cinza">
                O WhatsApp não abriu?{" "}
                <a href={enviado} target="_blank" rel="noopener" className="font-semibold text-cafe underline underline-offset-4">Abrir WhatsApp</a>
              </p>
              <button type="button" className="btn btn-linha text-cafe" onClick={() => setEnviado(null)}>Editar solicitação</button>
            </div>
          ) : (
            <form noValidate onSubmit={enviar} className="grid gap-5">
              <div aria-live="polite" className="sr-only">{Object.keys(erros).length ? "Há campos para corrigir." : ""}</div>
              <div>
                <label htmlFor={`${id}-nome`} className="mb-2 block font-medium">Nome completo</label>
                <input id={`${id}-nome`} className={campo} value={f.nome} onChange={set("nome")} autoComplete="name" required
                  placeholder="Como devemos te chamar?" aria-invalid={!!erros.nome} aria-describedby={desc("nome")} />
                <Erro k="nome" />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor={`${id}-interesse`} className="mb-2 block font-medium">Interesse <span className="font-normal text-cinza">(opcional)</span></label>
                  <select id={`${id}-interesse`} className={campo} value={f.interesse} onChange={set("interesse")}>
                    <option value="">Escolha uma opção</option>
                    {CONFIG.agendamento.interesses.map((o) => <option key={o}>{o}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor={`${id}-pratica`} className="mb-2 block font-medium">Já pratica Pilates? <span className="font-normal text-cinza">(opcional)</span></label>
                  <select id={`${id}-pratica`} className={campo} value={f.pratica} onChange={set("pratica")}>
                    <option value="">Escolha uma opção</option>
                    <option>Sim</option><option>Não</option><option>Já pratiquei</option>
                  </select>
                </div>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor={`${id}-data`} className="mb-2 block font-medium">Data preferida</label>
                  <input id={`${id}-data`} type="date" className={campo} min={isoHoje()} value={f.data}
                    onChange={(e) => {
                      const v = e.target.value;
                      setF((s) => ({ ...s, data: v, hora: "" }));
                      setErros((er) => {
                        const n = { ...er }; delete n.data;
                        if (v && horariosDoDia(diaDaSemana(v)).length === 0) n.data = "Dia sem atendimento, escolha outra data.";
                        return n;
                      });
                    }}
                    aria-invalid={!!erros.data} aria-describedby={desc("data") ?? `${id}-data-dica`} />
                  {erros.data ? <Erro k="data" /> : <p id={`${id}-data-dica`} className="mt-2 text-sm text-cinza">Domingo sem atendimento.</p>}
                </div>
                <div>
                  <label htmlFor={`${id}-hora`} className="mb-2 block font-medium">Horário preferido</label>
                  <select id={`${id}-hora`} className={campo} value={f.hora} onChange={set("hora")} disabled={!opcoesHora.length}
                    aria-invalid={!!erros.hora} aria-describedby={desc("hora")}>
                    <option value="">{f.data ? "Escolha um horário" : "Escolha a data primeiro"}</option>
                    {opcoesHora.map((h) => <option key={h}>{h}</option>)}
                  </select>
                  <Erro k="hora" />
                </div>
              </div>
              <div>
                <label htmlFor={`${id}-obs`} className="mb-2 block font-medium">Observações <span className="font-normal text-cinza">(opcional)</span></label>
                <textarea id={`${id}-obs`} rows={3} maxLength={300} className={`${campo} resize-y`} value={f.obs} onChange={set("obs")}
                  placeholder="Se quiser, conte o que você precisa." aria-describedby={`${id}-obs-dica`} />
                <p id={`${id}-obs-dica`} className="mt-2 text-sm text-cinza">
                  Não é preciso informar dados de saúde aqui. Conversamos com calma pelo WhatsApp. ({f.obs.length}/300)
                </p>
              </div>
              <button type="submit" className="btn btn-cheio w-full sm:w-auto sm:justify-self-start">
                <Icone.whatsapp className="size-5" />
                Enviar solicitação pelo WhatsApp
              </button>
              <p className="text-sm text-cinza">
                Ao enviar, você abre uma conversa no WhatsApp com o estúdio. Este site não guarda os dados digitados.{" "}
                <a href="/privacidade.html" className="underline underline-offset-4">Privacidade</a>
              </p>
            </form>
          )}
        </div>
      </Container>
    </section>
  );
}
