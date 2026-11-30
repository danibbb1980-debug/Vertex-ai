import { useMemo, useRef, useState, type FormEvent } from "react";
import { CONFIG } from "../config";
import { IconeWhats, MiniArco, TituloRevelado } from "../components/base";

const LOCAIS = [
  { valor: "consultorio", rotulo: "No consultório (São João da Boa Vista)" },
  { valor: "casa", rotulo: "Em casa (São João da Boa Vista ou Águas da Prata)" },
].filter((l) => (l.valor === "casa" ? CONFIG.atendeDomicilio : CONFIG.atendeConsultorio));

const OPCOES_ATENDIMENTO = [
  ...CONFIG.areas.map((a) => a.rotuloFormulario),
  "Primeira avaliação",
  "Ainda não sei, quero conversar",
];

type Campo = "nome" | "atendimento" | "local" | "data" | "horario" | "obs";
type Erros = Partial<Record<Campo, string>>;

const pad = (n: number) => String(n).padStart(2, "0");
const isoLocal = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const paraData = (iso: string) => {
  const [a, m, d] = iso.split("-").map(Number);
  return new Date(a, m - 1, d);
};
const minutos = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};
const paraHora = (min: number) => `${pad(Math.floor(min / 60))}:${pad(min % 60)}`;

/** Blocos de 1 hora que terminam até o fechamento, sem o intervalo de almoço e sem horários já passados hoje */
export function horariosDoDia(iso: string, agora = new Date()): string[] {
  if (!iso) return [];
  const dia = paraData(iso);
  const h = CONFIG.horarios[dia.getDay()];
  if (!h) return [];
  const ehHoje = iso === isoLocal(agora);
  const agoraMin = agora.getHours() * 60 + agora.getMinutes();
  const almoco = CONFIG.almoco;
  const lista: string[] = [];
  for (let ini = minutos(h.abre); ini + 60 <= minutos(h.fecha); ini += 60) {
    const fim = ini + 60;
    if (almoco && ini < minutos(almoco.fim) && fim > minutos(almoco.inicio)) continue;
    if (ehHoje && ini <= agoraMin) continue;
    lista.push(paraHora(ini));
  }
  return lista;
}

function validarData(iso: string, hoje: string): string | undefined {
  if (!iso) return undefined;
  if (iso < hoje) return "Escolha uma data a partir de hoje.";
  if (!CONFIG.horarios[paraData(iso).getDay()]) return "Dia sem atendimento, escolha outra data.";
  if (horariosDoDia(iso).length === 0) return "Não há mais horários neste dia, escolha outra data.";
  return undefined;
}

export function montarMensagem(d: {
  nome: string;
  atendimento: string;
  local: string;
  data: string;
  horario: string;
  obs: string;
}) {
  const local = LOCAIS.find((l) => l.valor === d.local)?.rotulo ?? "a definir";
  const data = d.data ? d.data.split("-").reverse().join("/") : "a combinar";
  return [
    "Olá! Vim pelo site e gostaria de solicitar um agendamento.",
    `Nome: ${d.nome.trim()}`,
    `Atendimento: ${d.atendimento || "a definir"}`,
    `Local: ${local}`,
    `Data preferida: ${data}`,
    `Horário preferido: ${d.horario || "a combinar"}`,
    `Observações: ${d.obs.trim() || "-"}`,
  ].join("\n");
}

export function Agendar() {
  const hoje = isoLocal(new Date());
  const [nome, setNome] = useState("");
  const [atendimento, setAtendimento] = useState("");
  const [local, setLocal] = useState("");
  const [data, setData] = useState("");
  const [horario, setHorario] = useState("");
  const [obs, setObs] = useState("");
  const [erros, setErros] = useState<Erros>({});
  const [estado, setEstado] = useState<"editando" | "aberto" | "bloqueado">("editando");
  const [url, setUrl] = useState("");
  const [aviso, setAviso] = useState("");
  const refs = useRef<Partial<Record<Campo, HTMLElement | null>>>({});

  const emCasa = local === "casa";
  const horarioObrigatorio = local === "consultorio";
  const erroData = validarData(data, hoje);
  const opcoesHorario = useMemo(() => (erroData ? [] : horariosDoDia(data)), [data, erroData]);
  const limite = CONFIG.agendamento.limiteObservacoes;

  function validar(): Erros {
    const e: Erros = {};
    if (nome.trim().length < 2) e.nome = "Informe o seu nome.";
    if (CONFIG.agendamento.exigirAtendimento && !atendimento) e.atendimento = "Escolha o atendimento desejado.";
    if (!local) e.local = "Escolha onde prefere ser atendido.";
    if (erroData) e.data = erroData;
    else if (horarioObrigatorio && !data) e.data = "Escolha a data preferida.";
    if (horarioObrigatorio && !horario && !e.data) e.horario = "Escolha o horário preferido.";
    if (obs.length > limite) e.obs = `Use no máximo ${limite} caracteres.`;
    return e;
  }

  function enviar(ev: FormEvent) {
    ev.preventDefault();
    const e = validar();
    setErros(e);
    const ordem: Campo[] = ["nome", "atendimento", "local", "data", "horario", "obs"];
    const primeiro = ordem.find((c) => e[c]);
    if (primeiro) {
      const n = Object.keys(e).length;
      setAviso(n === 1 ? "Há 1 campo para corrigir." : `Há ${n} campos para corrigir.`);
      refs.current[primeiro]?.focus();
      return;
    }
    setAviso("");
    const link = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(
      montarMensagem({ nome, atendimento, local, data, horario, obs }),
    )}`;
    setUrl(link);
    // Abre em nova aba sem dar acesso a esta página (equivalente a noopener)
    const janela = window.open("", "_blank");
    if (janela) {
      janela.opener = null;
      janela.location.href = link;
      setEstado("aberto");
    } else {
      setEstado("bloqueado");
    }
  }

  const props = (c: Campo, descricao?: string) => {
    const ids = [descricao, erros[c] ? `erro-${c}` : undefined].filter(Boolean).join(" ");
    return {
      id: `campo-${c}`,
      name: c,
      "aria-invalid": erros[c] ? (true as const) : undefined,
      "aria-describedby": ids || undefined,
      ref: (el: HTMLElement | null) => {
        refs.current[c] = el;
      },
    };
  };
  const limpar = (c: Campo) => erros[c] && setErros((e) => ({ ...e, [c]: undefined }));

  const Erro = ({ c }: { c: Campo }) =>
    erros[c] ? (
      <p id={`erro-${c}`} className="mt-2 text-[0.9rem] font-medium text-[#9a3a25]">
        {erros[c]}
      </p>
    ) : null;

  const Rotulo = ({ c, children, opcional }: { c: Campo; children: string; opcional?: boolean }) => (
    <label htmlFor={`campo-${c}`} className="mb-2 block text-[0.95rem] font-medium text-floresta">
      {children}
      {opcional && <span className="font-normal text-cinza"> (opcional)</span>}
    </label>
  );

  return (
    <section id="agendar" aria-labelledby="titulo-agendar" className="bg-areia-2/70 py-24 md:py-32">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-36">
            <p className="rotulo text-cinza">Praticidade</p>
            <TituloRevelado
              id="titulo-agendar"
              linhas={["Peça o seu horário", "em poucos cliques."]}
              className="mt-5 text-[clamp(2.3rem,5.6vw,4rem)] text-floresta lg:text-[clamp(2.4rem,3.5vw,3.3rem)]"
            />
            <MiniArco className="mt-6 text-floresta" />
            <p className="mt-8 max-w-[26rem] text-tinta/85">
              Escolha o atendimento, o dia e o horário que preferir. Sua solicitação chega à
              Dara pelo WhatsApp, e a Dara confirma a disponibilidade.
            </p>
            <p className="mt-4 max-w-[26rem] text-[0.95rem] text-cinza">
              Dia e horário são preferências. Este não é um serviço de urgência.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-[var(--radius-suave)] border border-floresta/20 bg-[#fbf9f5] p-6 md:p-10">
            {estado === "editando" ? (
              <form noValidate onSubmit={enviar} className="grid gap-6 md:grid-cols-2">
                <div className="md:col-span-2">
                  <Rotulo c="nome">Nome completo</Rotulo>
                  <input
                    {...props("nome")}
                    ref={(el) => {
                      refs.current.nome = el;
                    }}
                    type="text"
                    autoComplete="name"
                    required
                    aria-required="true"
                    placeholder="Como devemos te chamar?"
                    value={nome}
                    onChange={(e) => {
                      setNome(e.target.value);
                      limpar("nome");
                    }}
                    className="campo"
                  />
                  <Erro c="nome" />
                </div>

                <div className="md:col-span-2">
                  <Rotulo c="atendimento" opcional={!CONFIG.agendamento.exigirAtendimento}>
                    Atendimento desejado
                  </Rotulo>
                  <select
                    {...props("atendimento")}
                    ref={(el) => {
                      refs.current.atendimento = el;
                    }}
                    value={atendimento}
                    onChange={(e) => {
                      setAtendimento(e.target.value);
                      limpar("atendimento");
                    }}
                    className="campo"
                  >
                    <option value="">Escolha um atendimento</option>
                    {OPCOES_ATENDIMENTO.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                  <Erro c="atendimento" />
                </div>

                <div className="md:col-span-2">
                  <Rotulo c="local">Local do atendimento</Rotulo>
                  <select
                    {...props("local")}
                    ref={(el) => {
                      refs.current.local = el;
                    }}
                    required
                    aria-required="true"
                    value={local}
                    onChange={(e) => {
                      setLocal(e.target.value);
                      setErros((er) => ({ ...er, local: undefined, horario: undefined, data: undefined }));
                    }}
                    className="campo"
                  >
                    <option value="">Escolha o local</option>
                    {LOCAIS.map((l) => (
                      <option key={l.valor} value={l.valor}>
                        {l.rotulo}
                      </option>
                    ))}
                  </select>
                  <Erro c="local" />
                </div>

                <div>
                  <Rotulo c="data" opcional={!horarioObrigatorio}>
                    Data preferida
                  </Rotulo>
                  <input
                    {...props("data", "dica-data")}
                    ref={(el) => {
                      refs.current.data = el;
                    }}
                    type="date"
                    min={hoje}
                    value={data}
                    onChange={(e) => {
                      const v = e.target.value;
                      setData(v);
                      setHorario("");
                      setErros((er) => ({ ...er, data: validarData(v, hoje), horario: undefined }));
                    }}
                    className="campo"
                  />
                  <p id="dica-data" className="mt-2 text-[0.85rem] text-cinza">
                    Segunda a sexta.
                  </p>
                  <div aria-live="polite">
                    <Erro c="data" />
                  </div>
                </div>

                <div>
                  <Rotulo c="horario" opcional={!horarioObrigatorio}>
                    Horário preferido
                  </Rotulo>
                  <select
                    {...props("horario", "dica-horario")}
                    ref={(el) => {
                      refs.current.horario = el;
                    }}
                    value={horario}
                    disabled={!data || !!erroData}
                    onChange={(e) => {
                      setHorario(e.target.value);
                      limpar("horario");
                    }}
                    className="campo"
                  >
                    <option value="">Escolha um horário</option>
                    {opcoesHorario.map((h) => (
                      <option key={h} value={h}>
                        {h.replace(":", "h")}
                      </option>
                    ))}
                  </select>
                  <p id="dica-horario" className="mt-2 text-[0.85rem] text-cinza">
                    {emCasa
                      ? "O horário do atendimento a domicílio é combinado pelo WhatsApp."
                      : !data
                        ? "Escolha a data para ver os horários."
                        : "Sujeito à disponibilidade."}
                  </p>
                  <Erro c="horario" />
                </div>

                <div className="md:col-span-2">
                  <Rotulo c="obs" opcional>
                    Observações
                  </Rotulo>
                  <textarea
                    {...props("obs", "dica-obs")}
                    ref={(el) => {
                      refs.current.obs = el;
                    }}
                    rows={3}
                    maxLength={limite}
                    placeholder="Se quiser, conte o que você precisa."
                    value={obs}
                    onChange={(e) => {
                      setObs(e.target.value);
                      limpar("obs");
                    }}
                    className="campo resize-y"
                  />
                  <div id="dica-obs" className="mt-2 flex justify-between gap-4 text-[0.85rem] text-cinza">
                    <span>Não é preciso informar dados de saúde aqui. Conversamos com calma pelo WhatsApp.</span>
                    <span className="numeral shrink-0" aria-hidden="true">
                      {obs.length}/{limite}
                    </span>
                  </div>
                  <Erro c="obs" />
                </div>

                <div className="md:col-span-2">
                  <p role="status" aria-live="polite" className="mb-3 text-[0.95rem] font-medium text-[#9a3a25] empty:hidden">
                    {aviso}
                  </p>
                  <button type="submit" className="btn btn-primario w-full sm:w-auto">
                    <IconeWhats />
                    Enviar solicitação pelo WhatsApp
                  </button>
                  <p className="mt-4 text-[0.88rem] text-cinza">
                    Ao enviar, você abre uma conversa no WhatsApp com a Dara. Este site não guarda os
                    dados digitados.{" "}
                    <a href="/privacidade.html" className="link-sublinhado text-floresta">
                      Privacidade
                    </a>
                  </p>
                </div>
              </form>
            ) : (
              <div role="status" aria-live="polite" className="py-4">
                <MiniArco className="text-floresta" />
                {estado === "aberto" ? (
                  <>
                    <p className="mt-6 font-serif text-[clamp(1.7rem,3.6vw,2.4rem)] leading-tight text-floresta">
                      Pronto! Abrimos o WhatsApp com sua solicitação.
                    </p>
                    <p className="mt-4 max-w-[30rem] text-tinta/85">
                      É só enviar a mensagem. A Dara confirma a disponibilidade.
                    </p>
                  </>
                ) : (
                  <>
                    <p className="mt-6 font-serif text-[clamp(1.7rem,3.6vw,2.4rem)] leading-tight text-floresta">
                      Sua mensagem está pronta.
                    </p>
                    <p className="mt-4 max-w-[30rem] text-tinta/85">
                      O navegador não abriu a nova aba. Toque no botão abaixo para abrir o WhatsApp
                      com a sua solicitação.
                    </p>
                  </>
                )}
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a href={url} target="_blank" rel="noopener noreferrer" className="btn btn-primario">
                    <IconeWhats />
                    Abrir WhatsApp
                    <span className="sr-only"> (nova aba)</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setEstado("editando")}
                    className="btn btn-contorno"
                  >
                    Editar solicitação
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
