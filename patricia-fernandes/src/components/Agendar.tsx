import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { CONFIG, waUrl } from '../config';
import { IconeWhatsApp, TituloSecao } from './ui';

// Formulário que só MONTA a mensagem e abre o WhatsApp da clínica.
// Nada é enviado a servidor, nada é guardado (sem localStorage, cookies ou analytics).

const LIMITE_OBS = 300;
const OPCAO_ABERTA = 'Ainda não sei, quero conversar';

function hojeISO() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}

function dataBR(iso: string) {
  const [a, m, d] = iso.split('-');
  return `${d}/${m}/${a}`;
}

type Erros = Partial<Record<'nome' | 'atendimento' | 'data', string>>;

export function Agendar() {
  const uid = useId();
  const opcoes = CONFIG.agendamento.opcoes.length ? CONFIG.agendamento.opcoes : ['Primeira avaliação', OPCAO_ABERTA];
  const [nome, setNome] = useState('');
  const [atendimento, setAtendimento] = useState('');
  const [data, setData] = useState('');
  const [periodo, setPeriodo] = useState('');
  const [obs, setObs] = useState('');
  const [erros, setErros] = useState<Erros>({});
  const [hoje, setHoje] = useState<string | undefined>(undefined);
  useEffect(() => setHoje(hojeISO()), []);
  const [enviado, setEnviado] = useState<{ url: string; bloqueado: boolean } | null>(null);
  const resumoRef = useRef<HTMLDivElement>(null);
  const nomeRef = useRef<HTMLInputElement>(null);

  const id = (c: string) => `${uid}-${c}`;

  function validar(): Erros {
    const e: Erros = {};
    if (nome.trim().length < 2) e.nome = 'Escreva seu nome para a clínica saber com quem está falando.';
    if (CONFIG.agendamento.exigirAtendimento && !atendimento) e.atendimento = 'Escolha um atendimento.';
    if (data && data < hojeISO()) e.data = 'Escolha uma data a partir de hoje, ou deixe em branco.';
    return e;
  }

  function montarMensagem() {
    return [
      CONFIG.mensagens.agendamento,
      `Nome: ${nome.trim()}`,
      `Atendimento: ${atendimento || 'a definir'}`,
      `Data preferida: ${data ? dataBR(data) : 'a combinar'}`,
      `Período preferido: ${periodo || 'a combinar'}`,
      `Observações: ${obs.trim() || '-'}`,
    ].join('\n');
  }

  function enviar(ev: FormEvent) {
    ev.preventDefault();
    const e = validar();
    setErros(e);
    if (Object.keys(e).length) {
      if (e.nome) nomeRef.current?.focus();
      else document.getElementById(id(e.atendimento ? 'atendimento' : 'data'))?.focus();
      return;
    }
    const url = waUrl(montarMensagem());
    // Abre em nova aba sem dar acesso à página de origem (equivalente a noopener).
    const janela = window.open(url, '_blank');
    if (janela) janela.opener = null;
    setEnviado({ url, bloqueado: !janela });
    requestAnimationFrame(() => resumoRef.current?.focus());
  }

  const descr = (c: keyof Erros, extra?: string) =>
    [erros[c] ? id(`${c}-erro`) : '', extra ?? ''].filter(Boolean).join(' ') || undefined;

  return (
    <section id="agendar" aria-labelledby="titulo-agendar" className="border-t border-bordo/10 bg-nude/25 py-20 sm:py-28">
      <div className="mx-auto grid max-w-pagina gap-12 px-4 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="rotulo text-cinza">Solicitar agendamento</p>
          <div className="mt-5">
            <TituloSecao id="titulo-agendar" linhas={['Peça seu horário', 'em poucos cliques.']} />
          </div>
          <p className="mt-6 max-w-[36ch] text-[1.08rem] text-tinta">
            Escolha o atendimento e o período que prefere. Sua solicitação chega à clínica pelo WhatsApp, e a clínica
            confirma a disponibilidade.
          </p>
          <p className="mt-6 inline-flex items-center gap-3 border-y border-bordo/20 py-3 text-bordo">
            <span className="h-1.5 w-1.5 rounded-full bg-terracota" aria-hidden="true" />
            A clínica confirma o dia e o horário pelo WhatsApp.
          </p>
          <p className="mt-6 max-w-[36ch] text-[0.95rem] text-cinza">
            Data e período são preferências. Este não é um serviço de urgência.
          </p>
        </div>

        <div className="min-w-0 lg:col-span-7">
          <div className="rounded-card border border-bordo/15 bg-marfim p-6 sm:p-10">
            {enviado ? (
              <div ref={resumoRef} tabIndex={-1} role="status" aria-live="polite" className="outline-none">
                <p className="serif text-[2rem] italic leading-tight text-bordo">Pronto!</p>
                <p className="mt-4 max-w-[40ch] text-[1.05rem] text-tinta">
                  Abrimos o WhatsApp com sua solicitação. É só enviar a mensagem. A clínica confirma a disponibilidade.
                </p>
                <p className="mt-6 text-cinza">
                  {enviado.bloqueado ? 'O WhatsApp não abriu sozinho? ' : 'Se a conversa não apareceu, '}
                  <a href={enviado.url} target="_blank" rel="noopener noreferrer" className="link-fio font-medium text-bordo">
                    Abrir WhatsApp
                  </a>
                </p>
                <button type="button" onClick={() => setEnviado(null)} className="btn btn-linha mt-8">
                  Voltar ao formulário
                </button>
              </div>
            ) : (
              <form noValidate onSubmit={enviar} aria-describedby={id('ajuda')}>
                <div aria-live="polite" className="sr-only">
                  {Object.keys(erros).length ? 'Há campos para corrigir no formulário.' : ''}
                </div>

                <div className="grid gap-6">
                  <div>
                    <label htmlFor={id('nome')} className="mb-2 block font-medium text-tinta">
                      Nome completo <span className="font-normal text-cinza">(obrigatório)</span>
                    </label>
                    <input
                      ref={nomeRef}
                      id={id('nome')}
                      name="nome"
                      type="text"
                      autoComplete="name"
                      required
                      aria-required="true"
                      aria-invalid={!!erros.nome}
                      aria-describedby={descr('nome')}
                      placeholder="Como devemos te chamar?"
                      value={nome}
                      onChange={(e) => setNome(e.target.value)}
                      className="campo"
                    />
                    {erros.nome && (
                      <p id={id('nome-erro')} className="mt-2 text-[0.95rem] text-[#8f1a2b]">
                        {erros.nome}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor={id('atendimento')} className="mb-2 block font-medium text-tinta">
                      Atendimento desejado
                      {!CONFIG.agendamento.exigirAtendimento && <span className="font-normal text-cinza"> (opcional)</span>}
                    </label>
                    <select
                      id={id('atendimento')}
                      name="atendimento"
                      aria-invalid={!!erros.atendimento}
                      aria-describedby={descr('atendimento')}
                      value={atendimento}
                      onChange={(e) => setAtendimento(e.target.value)}
                      className="campo"
                    >
                      <option value="">Escolha uma opção</option>
                      {opcoes.map((o) => (
                        <option key={o} value={o}>
                          {o}
                        </option>
                      ))}
                    </select>
                    {erros.atendimento && (
                      <p id={id('atendimento-erro')} className="mt-2 text-[0.95rem] text-[#8f1a2b]">
                        {erros.atendimento}
                      </p>
                    )}
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor={id('data')} className="mb-2 block font-medium text-tinta">
                        Data desejada <span className="font-normal text-cinza">(opcional)</span>
                      </label>
                      <input
                        id={id('data')}
                        name="data"
                        type="date"
                        min={hoje}
                        aria-invalid={!!erros.data}
                        aria-describedby={descr('data')}
                        value={data}
                        onChange={(e) => setData(e.target.value)}
                        className="campo"
                      />
                      {erros.data && (
                        <p id={id('data-erro')} className="mt-2 text-[0.95rem] text-[#8f1a2b]">
                          {erros.data}
                        </p>
                      )}
                    </div>
                    <div>
                      <label htmlFor={id('periodo')} className="mb-2 block font-medium text-tinta">
                        Período preferido <span className="font-normal text-cinza">(opcional)</span>
                      </label>
                      <select
                        id={id('periodo')}
                        name="periodo"
                        value={periodo}
                        onChange={(e) => setPeriodo(e.target.value)}
                        className="campo"
                      >
                        <option value="">Escolha um período</option>
                        {CONFIG.agendamento.periodos.map((p) => (
                          <option key={p} value={p}>
                            {p}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor={id('obs')} className="mb-2 block font-medium text-tinta">
                      Observações <span className="font-normal text-cinza">(opcional)</span>
                    </label>
                    <textarea
                      id={id('obs')}
                      name="observacoes"
                      maxLength={LIMITE_OBS}
                      rows={3}
                      placeholder="Se quiser, conte o que você precisa."
                      aria-describedby={`${id('obs-aviso')} ${id('obs-cont')}`}
                      value={obs}
                      onChange={(e) => setObs(e.target.value.slice(0, LIMITE_OBS))}
                      className="campo"
                    />
                    <div className="mt-2 flex justify-between gap-4 text-[0.88rem] text-cinza">
                      <p id={id('obs-aviso')}>
                        Não é preciso informar dados de saúde aqui. Conversamos com calma pelo WhatsApp.
                      </p>
                      <p id={id('obs-cont')} className="flex-none tabular-nums" aria-live="off">
                        {obs.length}/{LIMITE_OBS}
                      </p>
                    </div>
                  </div>
                </div>

                <button type="submit" className="btn btn-cheio mt-8 w-full !whitespace-normal py-3 text-center sm:w-auto">
                  <IconeWhatsApp />
                  Enviar solicitação pelo WhatsApp
                </button>
                <p id={id('ajuda')} className="mt-5 max-w-[52ch] text-[0.9rem] text-cinza">
                  Ao enviar, você abre uma conversa no WhatsApp com a clínica. Este site não guarda os dados digitados.{' '}
                  <a href="/privacidade.html" className="link-fio text-bordo">
                    Privacidade
                  </a>
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
