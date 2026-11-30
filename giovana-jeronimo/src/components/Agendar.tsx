import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { CONFIG, type Dia } from '../config';
import { IconeWhatsApp, TituloSecao } from './ui';

/* ── regras de agenda (vindas de CONFIG.horarios) ── */
const pad = (n: number) => String(n).padStart(2, '0');
const hojeISO = () => {
  const d = new Date();
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};
const diaDaSemana = (iso: string): Dia => {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).getDay() as Dia;
};
const abreNoDia = (dia: Dia) => CONFIG.horarios.find((h) => h.dias.includes(dia) && h.abre && h.fecha);
const minutos = (h: string) => {
  const [a, b] = h.split(':').map(Number);
  return a * 60 + b;
};
function horariosDoDia(iso: string): string[] {
  if (!iso) return [];
  const dia = diaDaSemana(iso);
  const h = abreNoDia(dia);
  const ultimo = CONFIG.agendamento.ultimoInicio[dia];
  if (!h || !h.abre || !ultimo) return [];
  const almoco = CONFIG.agendamento.almoco;
  const out: string[] = [];
  for (let m = minutos(h.abre); m <= minutos(ultimo); m += 60) {
    if (almoco && m >= minutos(almoco.inicio) && m < minutos(almoco.fim)) continue;
    out.push(`${pad(Math.floor(m / 60))}:${pad(m % 60)}`);
  }
  return out;
}
const dataBR = (iso: string) => iso.split('-').reverse().join('/');
const soDigitos = (s: string) => s.replace(/\D/g, '');
function mascaraTelefone(v: string) {
  const d = soDigitos(v).slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : '';
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

const OPCOES_ATENDIMENTO = [...CONFIG.atendimentos.map((a) => a.rotuloForm), 'Primeira avaliação', 'Ainda não sei, quero conversar'];
const PARA_QUEM = ['Para mim', 'Para um familiar'];
const LIMITE_OBS = 300;

type Erros = Partial<Record<'nome' | 'whatsapp' | 'cidade' | 'atendimento' | 'data', string>>;

export function Agendar() {
  const [nome, setNome] = useState('');
  const [whats, setWhats] = useState('');
  const [cidade, setCidade] = useState('');
  const [para, setPara] = useState('');
  const [atendimento, setAtendimento] = useState('');
  const [data, setData] = useState('');
  const [horario, setHorario] = useState('');
  const [obs, setObs] = useState('');
  const [erros, setErros] = useState<Erros>({});
  const [enviado, setEnviado] = useState<null | { url: string; bloqueado: boolean }>(null);
  const resumoRef = useRef<HTMLDivElement>(null);
  const okRef = useRef<HTMLDivElement>(null);
  // data mínima calculada no navegador (o HTML é pré-renderizado no build)
  const [min, setMin] = useState('');
  useEffect(() => setMin(hojeISO()), []);
  const horarios = useMemo(() => horariosDoDia(data), [data]);

  function validarData(v: string): string | undefined {
    if (!v) return undefined;
    if (v < hojeISO()) return 'Escolha uma data a partir de hoje.';
    if (!abreNoDia(diaDaSemana(v))) return 'Dia sem atendimento, escolha outra data (segunda a sexta).';
    return undefined;
  }

  function validar(): Erros {
    const e: Erros = {};
    if (nome.trim().length < 2) e.nome = 'Informe seu nome.';
    const dig = soDigitos(whats);
    if (dig.length < 10 || dig.length > 11) e.whatsapp = 'Informe um WhatsApp com DDD, por exemplo (19) 99999-9999.';
    if (!cidade) e.cidade = 'Escolha a cidade do atendimento.';
    if (CONFIG.agendamento.exigirAtendimento && !atendimento) e.atendimento = 'Escolha o atendimento desejado.';
    const ed = validarData(data);
    if (ed) e.data = ed;
    return e;
  }

  function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    const e = validar();
    setErros(e);
    if (Object.keys(e).length) {
      requestAnimationFrame(() => {
        const primeiro = Object.keys(e)[0];
        const alvo = document.getElementById(`ag-${primeiro}`) ?? document.querySelector<HTMLInputElement>(`[name="ag-${primeiro}"]`);
        alvo?.focus();
      });
      return;
    }
    const linhas = [
      CONFIG.agendamento.mensagemInicial,
      `Nome: ${nome.trim()}`,
      `WhatsApp: ${mascaraTelefone(whats)}`,
      `Cidade: ${cidade}`,
      `Para: ${para || 'a definir'}`,
      `Atendimento: ${atendimento || 'a definir'}`,
      `Data preferida: ${data ? dataBR(data) : 'a combinar'}`,
      `Horário preferido: ${horario || 'a combinar'}`,
      `Observações: ${obs.trim() || '-'}`,
    ];
    const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(linhas.join('\n'))}`;
    const janela = window.open(url, '_blank');
    if (janela) janela.opener = null;
    setEnviado({ url, bloqueado: !janela });
    requestAnimationFrame(() => okRef.current?.focus());
  }

  const nErros = Object.keys(erros).length;
  const desc = (campo: keyof Erros, extra?: string) => [erros[campo] ? `ag-${campo}-erro` : '', extra ?? ''].filter(Boolean).join(' ') || undefined;
  const Erro = ({ campo }: { campo: keyof Erros }) =>
    erros[campo] ? (
      <p id={`ag-${campo}-erro`} className="mt-2 text-[0.88rem] font-semibold text-[#a3423a]">
        {erros[campo]}
      </p>
    ) : null;

  return (
    <section id="agendar" aria-labelledby="t-agendar" className="relative border-t border-cacau/10 bg-creme-2/60 py-24 lg:py-32">
      <div className="mx-auto grid max-w-[84rem] gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-36">
            <TituloSecao id="t-agendar" rotulo="Praticidade" linhas={['Peça seu horário', <>em poucos <em className="font-[360]">cliques.</em></>]} />
            <div className="mt-6 max-w-[26rem] space-y-4 text-cacau/85">
              <p>
                Escolha o atendimento e o dia e horário que preferir. Sua solicitação chega à {CONFIG.profissional.nomeCurto} pelo
                WhatsApp, e ela responde com a disponibilidade.
              </p>
              <p className="text-[0.95rem] text-cinza">
                Data e horário são preferências: o horário da visita é combinado pelo WhatsApp. Este não é um serviço de urgência.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-[18px] border border-cacau/10 bg-creme p-5 shadow-[0_1px_0_rgba(74,54,46,.04),0_24px_48px_-32px_rgba(74,54,46,.25)] sm:p-9">
            {enviado ? (
              <div ref={okRef} tabIndex={-1} role="status" className="py-6 outline-none">
                <svg viewBox="0 0 44 30" className="h-8 w-11" aria-hidden="true">
                  <path d="M 3 29 L 3 22 A 19 19 0 0 1 41 22 L 41 29" fill="none" stroke="#C98FB0" strokeWidth="1.6" strokeLinecap="round" />
                  <circle cx="22" cy="20" r="2.4" fill="#8B90D6" />
                </svg>
                <h3 className="mt-5 text-[2rem] leading-tight font-[420] text-cacau">Pronto!</h3>
                <p className="mt-3 max-w-[32rem] text-cacau/85">
                  {enviado.bloqueado
                    ? 'Seu navegador não abriu o WhatsApp automaticamente. Toque no botão abaixo para abrir a conversa com a sua solicitação.'
                    : `Abrimos o WhatsApp com sua solicitação. É só enviar a mensagem. A ${CONFIG.profissional.nomeCurto} responde com a disponibilidade.`}
                </p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <a href={enviado.url} target="_blank" rel="noopener noreferrer" className="btn btn-cacau">
                    <IconeWhatsApp />
                    Abrir WhatsApp
                    <span className="sr-only"> (abre em nova aba)</span>
                  </a>
                  <button type="button" className="btn btn-linha" onClick={() => setEnviado(null)}>
                    Editar solicitação
                  </button>
                </div>
              </div>
            ) : (
              <form noValidate onSubmit={onSubmit} aria-describedby="ag-aviso">
                <div ref={resumoRef} aria-live="polite" className="empty:hidden">
                  {nErros > 0 && (
                    <p className="mb-6 rounded-xl border border-[#a3423a]/30 bg-[#a3423a]/5 px-4 py-3 text-[0.95rem] text-[#7d2f29]">
                      {nErros === 1 ? 'Falta ajustar 1 campo.' : `Faltam ajustar ${nErros} campos.`} Veja as indicações abaixo.
                    </p>
                  )}
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label htmlFor="ag-nome" className="mb-2 block font-semibold">
                      Nome completo <span className="font-normal text-cinza">(obrigatório)</span>
                    </label>
                    <input
                      id="ag-nome"
                      className="campo"
                      autoComplete="name"
                      placeholder="Como devemos te chamar?"
                      value={nome}
                      onChange={(e) => setNome(e.target.value)}
                      aria-invalid={!!erros.nome}
                      aria-describedby={desc('nome')}
                      required
                    />
                    <Erro campo="nome" />
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="ag-whatsapp" className="mb-2 block font-semibold">
                      Seu WhatsApp <span className="font-normal text-cinza">(obrigatório)</span>
                    </label>
                    <input
                      id="ag-whatsapp"
                      className="campo"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel-national"
                      placeholder="(19) 99999-9999"
                      value={whats}
                      onChange={(e) => setWhats(mascaraTelefone(e.target.value))}
                      aria-invalid={!!erros.whatsapp}
                      aria-describedby={desc('whatsapp')}
                      required
                    />
                    <Erro campo="whatsapp" />
                  </div>

                  <fieldset className="sm:col-span-2" aria-invalid={!!erros.cidade} aria-describedby={desc('cidade')}>
                    <legend className="mb-2 font-semibold">
                      Cidade do atendimento <span className="font-normal text-cinza">(obrigatório)</span>
                    </legend>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {CONFIG.cidades.map((c, i) => (
                        <label key={c} className="opcao">
                          <input
                            type="radio"
                            name="ag-cidade"
                            id={i === 0 ? 'ag-cidade' : undefined}
                            value={c}
                            checked={cidade === c}
                            onChange={() => setCidade(c)}
                            required
                          />
                          <span className="marca-radio" aria-hidden="true" />
                          {c}
                        </label>
                      ))}
                    </div>
                    <Erro campo="cidade" />
                  </fieldset>

                  <fieldset className="sm:col-span-2">
                    <legend className="mb-2 font-semibold">Para quem é o atendimento</legend>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {PARA_QUEM.map((o) => (
                        <label key={o} className="opcao">
                          <input type="radio" name="ag-para" value={o} checked={para === o} onChange={() => setPara(o)} />
                          <span className="marca-radio" aria-hidden="true" />
                          {o}
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <div className="sm:col-span-2">
                    <label htmlFor="ag-atendimento" className="mb-2 block font-semibold">
                      Atendimento desejado{' '}
                      {CONFIG.agendamento.exigirAtendimento && <span className="font-normal text-cinza">(obrigatório)</span>}
                    </label>
                    <select
                      id="ag-atendimento"
                      className="campo"
                      value={atendimento}
                      onChange={(e) => setAtendimento(e.target.value)}
                      aria-invalid={!!erros.atendimento}
                      aria-describedby={desc('atendimento')}
                    >
                      <option value="">Escolha uma opção</option>
                      {OPCOES_ATENDIMENTO.map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                    <Erro campo="atendimento" />
                  </div>

                  <div>
                    <label htmlFor="ag-data" className="mb-2 block font-semibold">
                      Data preferida
                    </label>
                    <input
                      id="ag-data"
                      className="campo"
                      type="date"
                      min={min || undefined}
                      value={data}
                      onChange={(e) => {
                        const v = e.target.value;
                        setData(v);
                        setHorario('');
                        setErros((er) => ({ ...er, data: validarData(v) }));
                      }}
                      aria-invalid={!!erros.data}
                      aria-describedby={desc('data', 'ag-data-dica')}
                    />
                    <p id="ag-data-dica" className="mt-2 text-[0.85rem] text-cinza">
                      Segunda a sexta. Sábado e domingo sem atendimento.
                    </p>
                    <Erro campo="data" />
                  </div>

                  <div>
                    <label htmlFor="ag-horario" className="mb-2 block font-semibold">
                      Horário preferido
                    </label>
                    <select
                      id="ag-horario"
                      className="campo"
                      value={horario}
                      onChange={(e) => setHorario(e.target.value)}
                      disabled={!horarios.length}
                      aria-describedby="ag-horario-dica"
                    >
                      <option value="">Escolha um horário</option>
                      {horarios.map((h) => (
                        <option key={h} value={h}>
                          {h}
                        </option>
                      ))}
                    </select>
                    <p id="ag-horario-dica" className="mt-2 text-[0.85rem] text-cinza">
                      {horarios.length ? 'O horário da visita é combinado pelo WhatsApp.' : 'Escolha uma data com atendimento para ver os horários.'}
                    </p>
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="ag-obs" className="mb-2 block font-semibold">
                      Observações
                    </label>
                    <textarea
                      id="ag-obs"
                      className="campo min-h-[7rem] resize-y"
                      maxLength={LIMITE_OBS}
                      placeholder="Se quiser, conte o que você precisa."
                      value={obs}
                      onChange={(e) => setObs(e.target.value)}
                      aria-describedby="ag-obs-dica"
                    />
                    <div id="ag-obs-dica" className="mt-2 flex justify-between gap-4 text-[0.85rem] text-cinza">
                      <span>Não escreva dados sensíveis de saúde aqui. Conversamos com calma pelo WhatsApp.</span>
                      <span className="flex-none tabular-nums" aria-live="off">
                        {obs.length}/{LIMITE_OBS}
                      </span>
                    </div>
                  </div>
                </div>

                <button type="submit" className="btn btn-cacau mt-9 w-full sm:w-auto">
                  <IconeWhatsApp />
                  Enviar solicitação pelo WhatsApp
                </button>
                <p id="ag-aviso" className="mt-5 max-w-[34rem] text-[0.85rem] leading-relaxed text-cinza">
                  Ao enviar, você abre uma conversa no WhatsApp com a {CONFIG.profissional.nomeCurto}. Este site não guarda os dados
                  digitados.{' '}
                  <a href="/privacidade.html" className="link-fio text-cacau">
                    Política de privacidade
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
