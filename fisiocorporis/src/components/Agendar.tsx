import { useId, useMemo, useRef, useState, type FormEvent } from 'react'
import { CONFIG, waLink } from '../config'
import { IconeWhats, TituloSecao } from './ui'

type Periodo = '' | 'Manhã' | 'Tarde'
type Erros = Partial<Record<'nome' | 'atendimento' | 'data', string>>

const LIMITE_OBS = 300
const pad = (n: number) => String(n).padStart(2, '0')
const hojeISO = () => {
  const d = new Date()
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}
const lerData = (iso: string) => {
  const [a, m, d] = iso.split('-').map(Number)
  return new Date(a, m - 1, d)
}
const formatarData = (iso: string) => {
  const [a, m, d] = iso.split('-')
  return `${d}/${m}/${a}`
}
const minutos = (h: string) => {
  const [hh, mm] = h.split(':').map(Number)
  return hh * 60 + mm
}

/** Blocos de 1 hora dentro de cada período, sem o horário de fechamento e sem o intervalo. */
function gerarHorarios(): { hora: string; periodo: Exclude<Periodo, ''> }[] {
  const lista: { hora: string; periodo: Exclude<Periodo, ''> }[] = []
  for (const p of CONFIG.agenda.periodos) {
    for (let t = minutos(p.inicio); t + 60 <= minutos(p.fim); t += 60) {
      lista.push({ hora: `${pad(Math.floor(t / 60))}:${pad(t % 60)}`, periodo: t < 12 * 60 ? 'Manhã' : 'Tarde' })
    }
  }
  return lista
}

export function erroDaData(iso: string): string | undefined {
  if (!iso) return undefined
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return 'Data inválida, escolha outra data.'
  if (iso < hojeISO()) return 'Essa data já passou, escolha outra data.'
  if (!CONFIG.agenda.dias.includes(lerData(iso).getDay())) return 'Dia sem atendimento, escolha outra data.'
  return undefined
}

export function Agendar() {
  const uid = useId()
  const [nome, setNome] = useState('')
  const [atendimento, setAtendimento] = useState('')
  const [data, setData] = useState('')
  const [periodo, setPeriodo] = useState<Periodo>('')
  const [hora, setHora] = useState('')
  const [obs, setObs] = useState('')
  const [erros, setErros] = useState<Erros>({})
  const [enviado, setEnviado] = useState<string | null>(null)
  const [aviso, setAviso] = useState('')
  const nomeRef = useRef<HTMLInputElement>(null)
  const atendRef = useRef<HTMLSelectElement>(null)
  const dataRef = useRef<HTMLInputElement>(null)
  const sucessoRef = useRef<HTMLDivElement>(null)

  const todosHorarios = useMemo(gerarHorarios, [])
  const periodosDisponiveis = useMemo(() => Array.from(new Set(todosHorarios.map((h) => h.periodo))), [todosHorarios])

  const horarios = useMemo(() => {
    let lista = todosHorarios
    if (periodo) lista = lista.filter((h) => h.periodo === periodo)
    if (data && data === hojeISO()) {
      const agora = new Date()
      const agoraMin = agora.getHours() * 60 + agora.getMinutes()
      lista = lista.filter((h) => minutos(h.hora) > agoraMin)
    }
    return lista
  }, [todosHorarios, periodo, data])

  const opcoes = CONFIG.agendamento.opcoes.length ? CONFIG.agendamento.opcoes : ['Avaliação individual', 'Ainda não sei, quero conversar']

  function validar(): Erros {
    const e: Erros = {}
    if (nome.trim().length < 2) e.nome = 'Escreva seu nome para a clínica saber com quem está falando.'
    if (CONFIG.agendamento.exigirAtendimento && !atendimento) e.atendimento = 'Escolha um atendimento.'
    const ed = erroDaData(data)
    if (ed) e.data = ed
    return e
  }

  function montarMensagem() {
    return [
      CONFIG.mensagens.inicialAgendamento,
      `Nome: ${nome.trim()}`,
      `Atendimento: ${atendimento || 'a definir'}`,
      `Data preferida: ${data ? formatarData(data) : 'a combinar'}`,
      `Período preferido: ${periodo || 'a combinar'}`,
      `Horário preferido: ${hora || 'a combinar'}`,
      `Observações: ${obs.trim() || '-'}`,
    ].join('\n')
  }

  function enviar(ev: FormEvent) {
    ev.preventDefault()
    const e = validar()
    setErros(e)
    if (Object.keys(e).length) {
      setAviso(`Há ${Object.keys(e).length === 1 ? 'um campo' : 'campos'} para corrigir.`)
      if (e.nome) nomeRef.current?.focus()
      else if (e.atendimento) atendRef.current?.focus()
      else if (e.data) dataRef.current?.focus()
      return
    }
    setAviso('')
    const url = waLink(montarMensagem())
    window.open(url, '_blank', 'noopener,noreferrer')
    setEnviado(url)
    requestAnimationFrame(() => sucessoRef.current?.focus())
  }

  const idErro = (campo: keyof Erros) => `${uid}-${campo}-erro`

  return (
    <section id="agendar" aria-labelledby="t-agendar" className="border-t border-linha py-20 lg:py-32">
      <div className="mx-auto grid max-w-[1240px] gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-36">
            <TituloSecao id="t-agendar" rotulo="Praticidade" linhas={['Peça seu horário', 'em poucos cliques.']} />
            <p className="mt-6 max-w-[28rem] text-musgo">
              Escolha o atendimento, o dia e o horário que preferir. Sua solicitação chega à clínica pelo WhatsApp, e a clínica confirma a
              disponibilidade.
            </p>
            <p className="mt-6 max-w-[28rem] border-l-2 border-folha pl-4 font-medium text-tinta">A clínica confirma o dia e o horário pelo WhatsApp.</p>
            <p className="mt-4 max-w-[28rem] text-sm text-musgo">
              Dia e horário escolhidos aqui são preferências. Este não é um serviço de urgência.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-[16px] border border-linha bg-white p-5 shadow-[0_1px_0_var(--color-linha)] sm:p-9">
            {enviado ? (
              <div ref={sucessoRef} tabIndex={-1} role="status" className="outline-none">
                <svg viewBox="0 0 112 20" className="h-5 w-28" aria-hidden="true">
                  <path d="M2 4C22 18 70 20 110 6" fill="none" stroke="#6FA85A" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <p className="mt-4 font-display text-4xl font-extrabold uppercase leading-none text-floresta">Pronto!</p>
                <p className="mt-4 text-tinta">
                  Abrimos o WhatsApp com sua solicitação. É só enviar a mensagem. A clínica confirma a disponibilidade.
                </p>
                <p className="mt-6 text-sm text-musgo">O WhatsApp não abriu?</p>
                <a href={enviado} target="_blank" rel="noopener noreferrer" className="btn btn-principal mt-2">
                  <IconeWhats />
                  Abrir WhatsApp
                </a>
                <button type="button" onClick={() => setEnviado(null)} className="mt-4 block min-h-12 text-sm font-semibold text-floresta underline underline-offset-4">
                  Voltar ao formulário
                </button>
              </div>
            ) : (
              <form noValidate onSubmit={enviar} aria-describedby={`${uid}-ajuda`}>
                <p id={`${uid}-ajuda`} className="mb-6 text-sm text-musgo">
                  Só o nome é obrigatório.
                </p>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label htmlFor={`${uid}-nome`} className="mb-2 block font-semibold">
                      Nome completo
                    </label>
                    <input
                      ref={nomeRef}
                      id={`${uid}-nome`}
                      name="nome"
                      type="text"
                      autoComplete="name"
                      required
                      maxLength={80}
                      placeholder="Como devemos te chamar?"
                      value={nome}
                      onChange={(e) => setNome(e.target.value)}
                      aria-invalid={!!erros.nome}
                      aria-describedby={erros.nome ? idErro('nome') : undefined}
                      className="campo"
                    />
                    {erros.nome && (
                      <p id={idErro('nome')} className="mt-2 text-sm font-medium text-[#a3271f]">
                        {erros.nome}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor={`${uid}-atend`} className="mb-2 block font-semibold">
                      Atendimento desejado {!CONFIG.agendamento.exigirAtendimento && <span className="font-normal text-musgo">(opcional)</span>}
                    </label>
                    <select
                      ref={atendRef}
                      id={`${uid}-atend`}
                      name="atendimento"
                      value={atendimento}
                      onChange={(e) => setAtendimento(e.target.value)}
                      aria-invalid={!!erros.atendimento}
                      aria-describedby={erros.atendimento ? idErro('atendimento') : undefined}
                      className="campo"
                    >
                      <option value="">Escolha um atendimento</option>
                      {opcoes.map((o) => (
                        <option key={o} value={o}>
                          {o}
                        </option>
                      ))}
                    </select>
                    {erros.atendimento && (
                      <p id={idErro('atendimento')} className="mt-2 text-sm font-medium text-[#a3271f]">
                        {erros.atendimento}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor={`${uid}-data`} className="mb-2 block font-semibold">
                      Data preferida <span className="font-normal text-musgo">(opcional)</span>
                    </label>
                    <input
                      ref={dataRef}
                      id={`${uid}-data`}
                      name="data"
                      type="date"
                      min={hojeISO()}
                      value={data}
                      onChange={(e) => {
                        const v = e.target.value
                        setData(v)
                        setHora('')
                        setErros((prev) => ({ ...prev, data: erroDaData(v) }))
                      }}
                      aria-invalid={!!erros.data}
                      aria-describedby={`${uid}-data-dica${erros.data ? ' ' + idErro('data') : ''}`}
                      className="campo"
                    />
                    <p id={`${uid}-data-dica`} className="mt-2 text-sm text-musgo">
                      {CONFIG.agenda.textoDias}.
                    </p>
                    {erros.data && (
                      <p id={idErro('data')} className="mt-1 text-sm font-medium text-[#a3271f]">
                        {erros.data}
                      </p>
                    )}
                  </div>

                  <fieldset>
                    <legend className="mb-2 font-semibold">
                      Período <span className="font-normal text-musgo">(opcional)</span>
                    </legend>
                    <div className="grid grid-cols-2 gap-2">
                      {periodosDisponiveis.map((p) => (
                        <label
                          key={p}
                          className={`flex min-h-[52px] cursor-pointer items-center justify-center rounded-[12px] border-[1.5px] px-3 font-medium transition-colors has-[:focus-visible]:ring-[3px] has-[:focus-visible]:ring-folha/50 ${
                            periodo === p ? 'border-floresta bg-nevoa text-profundo' : 'border-[#b9c7b4] bg-white text-tinta hover:border-musgo'
                          }`}
                        >
                          <input
                            type="radio"
                            name="periodo"
                            value={p}
                            checked={periodo === p}
                            onChange={() => {
                              setPeriodo(p)
                              setHora('')
                            }}
                            onClick={() => {
                              if (periodo === p) {
                                setPeriodo('')
                              }
                            }}
                            className="sr-only"
                          />
                          {p}
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <div className="sm:col-span-2">
                    <label htmlFor={`${uid}-hora`} className="mb-2 block font-semibold">
                      Horário preferido <span className="font-normal text-musgo">(opcional)</span>
                    </label>
                    <select
                      id={`${uid}-hora`}
                      name="horario"
                      value={hora}
                      onChange={(e) => setHora(e.target.value)}
                      disabled={horarios.length === 0}
                      className="campo numeral disabled:opacity-60"
                    >
                      <option value="">{horarios.length ? 'Escolha um horário' : 'Sem horários neste dia, escolha outra data'}</option>
                      {horarios.map((h) => (
                        <option key={h.hora} value={h.hora}>
                          {h.hora} ({h.periodo.toLowerCase()})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor={`${uid}-obs`} className="mb-2 block font-semibold">
                      Observações <span className="font-normal text-musgo">(opcional)</span>
                    </label>
                    <textarea
                      id={`${uid}-obs`}
                      name="observacoes"
                      rows={3}
                      maxLength={LIMITE_OBS}
                      placeholder="Se quiser, conte o que você precisa."
                      value={obs}
                      onChange={(e) => setObs(e.target.value.slice(0, LIMITE_OBS))}
                      aria-describedby={`${uid}-obs-aviso`}
                      className="campo resize-y"
                    />
                    <div id={`${uid}-obs-aviso`} className="mt-2 flex justify-between gap-4 text-xs text-musgo">
                      <span>Não é preciso informar dados de saúde aqui. Conversamos com calma pelo WhatsApp.</span>
                      <span className="numeral shrink-0" aria-hidden="true">
                        {obs.length}/{LIMITE_OBS}
                      </span>
                    </div>
                  </div>
                </div>

                <p aria-live="polite" className="mt-6 min-h-6 text-sm font-semibold text-[#a3271f]">
                  {aviso}
                </p>

                <button type="submit" className="btn btn-principal mt-2 w-full sm:w-auto">
                  <IconeWhats />
                  Enviar solicitação pelo WhatsApp
                </button>
                <p className="mt-4 text-sm text-musgo">
                  Ao enviar, você abre uma conversa no WhatsApp com a clínica. Este site não guarda os dados digitados.{' '}
                  <a href="/privacidade.html" className="link-sublinhado font-semibold text-floresta">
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
  )
}
