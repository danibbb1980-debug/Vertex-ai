import { useMemo, useState, type FormEvent } from 'react'
import { CONFIG } from '../config'
import { IconeWhatsapp, TituloSecao } from '../lib/ui'

const pad = (n: number) => String(n).padStart(2, '0')
const hojeISO = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}` }
const paraData = (iso: string) => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d) }
const formatar = (iso: string) => { const [y, m, d] = iso.split('-'); return `${d}/${m}/${y}` }

function horariosDoDia(iso: string): string[] {
  if (!iso) return []
  const data = paraData(iso)
  const lista = CONFIG.agenda[data.getDay()] ?? []
  const agora = new Date()
  const ehHoje = iso === hojeISO()
  return lista.filter((h) => !ehHoje || h > agora.getHours()).map((h) => `${pad(h)}:00`)
}

type Erros = Partial<Record<'nome' | 'atendimento' | 'data' | 'horario', string>>

export function Agendar() {
  const opcoes = CONFIG.atendimentos.length ? CONFIG.agendamento.opcoes : ['Primeira avaliação', 'Ainda não sei, quero conversar']
  const [nome, setNome] = useState('')
  const [atendimento, setAtendimento] = useState('')
  const [data, setData] = useState('')
  const [horario, setHorario] = useState('')
  const [obs, setObs] = useState('')
  const [erros, setErros] = useState<Erros>({})
  const [enviado, setEnviado] = useState<string | null>(null)
  const [bloqueado, setBloqueado] = useState(false)

  const horas = useMemo(() => horariosDoDia(data), [data])
  const diaSemAtendimento = data !== '' && horas.length === 0

  function mudarData(v: string) {
    setData(v)
    setHorario('')
    const proximo: Erros = { ...erros, data: undefined }
    if (v && v < hojeISO()) proximo.data = 'Escolha uma data a partir de hoje.'
    else if (v && horariosDoDia(v).length === 0) proximo.data = 'Dia sem atendimento, escolha outra data.'
    setErros(proximo)
  }

  function enviar(ev: FormEvent) {
    ev.preventDefault()
    const e: Erros = {}
    if (nome.trim().length < 2) e.nome = 'Informe como devemos te chamar.'
    if (CONFIG.agendamento.exigirAtendimento && !atendimento) e.atendimento = 'Escolha o atendimento desejado.'
    if (data && data < hojeISO()) e.data = 'Escolha uma data a partir de hoje.'
    else if (diaSemAtendimento) e.data = 'Dia sem atendimento, escolha outra data.'
    if (horario && !horas.includes(horario)) e.horario = 'Escolha um horário da lista.'
    setErros(e)
    if (Object.keys(e).length) {
      const primeiro = Object.keys(e)[0]
      document.getElementById(`ag-${primeiro}`)?.focus()
      return
    }
    const mensagem = [
      CONFIG.agendamento.mensagemInicial,
      `Nome: ${nome.trim()}`,
      `Atendimento: ${atendimento || 'a definir'}`,
      `Data preferida: ${data ? formatar(data) : 'a combinar'}`,
      `Horário preferido: ${horario || 'a combinar'}`,
      `Observações: ${obs.trim() || '-'}`,
    ].join('\n')
    const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(mensagem)}`
    const janela = window.open(url, '_blank')
    if (janela) janela.opener = null
    setBloqueado(!janela)
    setEnviado(url)
  }

  const desc = (campo: keyof Erros, extra?: string) => [erros[campo] ? `ag-${campo}-erro` : '', extra ?? ''].filter(Boolean).join(' ') || undefined
  const Erro = ({ campo }: { campo: keyof Erros }) => erros[campo] ? <p id={`ag-${campo}-erro`} className="mt-2 text-[.9rem] font-medium text-[#A33A2B]">{erros[campo]}</p> : null
  const rotulo = 'mb-2 block font-semibold'

  return (
    <section id="agendar" aria-labelledby="t-agendar" className="claro bg-areia py-20 md:py-32">
      <div className="mx-auto grid max-w-[78rem] gap-12 px-4 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="rotulo text-ouro-texto">Praticidade</p>
          <TituloSecao id="t-agendar" linhas={['Peça seu horário', 'em poucos cliques.']} className="mt-4" />
          <p className="mt-8 max-w-[26rem] text-[1.125rem]">
            Escolha o atendimento, o dia e o horário que preferir. Sua solicitação chega à equipe pelo WhatsApp, e a equipe confirma a disponibilidade.
          </p>
          <p className="mt-5 max-w-[26rem] text-cinza">
            Os dias e horários escolhidos são preferências. A equipe confirma o dia e o horário pelo WhatsApp.
          </p>
          <p className="mt-5 max-w-[26rem] text-[.9375rem] text-cinza">Este não é um serviço de urgência.</p>
        </div>

        <div className="rounded-[18px] border border-[#D3C8B3] bg-marfim p-5 sm:p-9 lg:col-span-7">
          {enviado ? (
            <div role="status" aria-live="polite" className="py-6">
              <svg width="56" height="30" viewBox="0 0 56 30" aria-hidden="true"><ellipse cx="28" cy="15" rx="26" ry="12" transform="rotate(-6 28 15)" fill="none" stroke="#B8923A" strokeWidth="1.4" /></svg>
              <p className="mt-5 font-display text-[2rem] leading-tight">Pronto! Abrimos o WhatsApp com sua solicitação.</p>
              <p className="mt-4 max-w-[30rem] text-[1.0625rem]">É só enviar a mensagem. A equipe confirma a disponibilidade.</p>
              <p className="mt-6 text-cinza">
                {bloqueado ? 'O navegador não abriu a nova aba. ' : 'Se o WhatsApp não abriu, '}
                <a className="link font-semibold" href={enviado} target="_blank" rel="noopener noreferrer">Abrir WhatsApp</a>
              </p>
              <button type="button" className="btn btn-fio-escuro mt-8" onClick={() => setEnviado(null)}>Editar a solicitação</button>
            </div>
          ) : (
            <form noValidate onSubmit={enviar} aria-describedby="ag-aviso">
              <div aria-live="polite" className="sr-only">{Object.keys(erros).filter((k) => erros[k as keyof Erros]).length ? 'Há campos para corrigir no formulário.' : ''}</div>
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="ag-nome" className={rotulo}>Nome completo <span className="font-normal text-cinza">(obrigatório)</span></label>
                  <input id="ag-nome" className="campo" autoComplete="name" required placeholder="Como devemos te chamar?" value={nome}
                    onChange={(ev) => { setNome(ev.target.value); if (erros.nome) setErros({ ...erros, nome: undefined }) }}
                    aria-invalid={!!erros.nome} aria-describedby={desc('nome')} />
                  <Erro campo="nome" />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="ag-atendimento" className={rotulo}>
                    Atendimento desejado {CONFIG.agendamento.exigirAtendimento ? <span className="font-normal text-cinza">(obrigatório)</span> : <span className="font-normal text-cinza">(opcional)</span>}
                  </label>
                  <select id="ag-atendimento" className="campo" value={atendimento} onChange={(ev) => { setAtendimento(ev.target.value); setErros({ ...erros, atendimento: undefined }) }}
                    aria-invalid={!!erros.atendimento} aria-describedby={desc('atendimento')}>
                    <option value="">Escolha um atendimento</option>
                    {opcoes.map((o) => <option key={o}>{o}</option>)}
                  </select>
                  <Erro campo="atendimento" />
                </div>
                <div>
                  <label htmlFor="ag-data" className={rotulo}>Data preferida <span className="font-normal text-cinza">(opcional)</span></label>
                  <input id="ag-data" type="date" className="campo" min={hojeISO()} value={data} onChange={(ev) => mudarData(ev.target.value)}
                    aria-invalid={!!erros.data} aria-describedby={desc('data', 'ag-data-dica')} />
                  <p id="ag-data-dica" className="mt-2 text-[.875rem] text-cinza">Segunda a sexta. Sábado e domingo fechado.</p>
                  <Erro campo="data" />
                </div>
                <div>
                  <label htmlFor="ag-horario" className={rotulo}>Horário preferido <span className="font-normal text-cinza">(opcional)</span></label>
                  <select id="ag-horario" className="campo" value={horario} disabled={!data || diaSemAtendimento} onChange={(ev) => { setHorario(ev.target.value); setErros({ ...erros, horario: undefined }) }}
                    aria-invalid={!!erros.horario} aria-describedby={desc('horario', 'ag-horario-dica')}>
                    <option value="">Escolha um horário</option>
                    {horas.map((h) => <option key={h}>{h}</option>)}
                  </select>
                  <p id="ag-horario-dica" className="mt-2 text-[.875rem] text-cinza">{data ? 'Horários de início, em blocos de 1 hora.' : 'Escolha a data para ver os horários.'}</p>
                  <Erro campo="horario" />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="ag-obs" className={rotulo}>Observações <span className="font-normal text-cinza">(opcional)</span></label>
                  <textarea id="ag-obs" className="campo min-h-28 resize-y" maxLength={300} rows={3} placeholder="Se quiser, conte o que você precisa." value={obs}
                    onChange={(ev) => setObs(ev.target.value)} aria-describedby="ag-obs-dica" />
                  <p id="ag-obs-dica" className="mt-2 flex justify-between gap-4 text-[.875rem] text-cinza">
                    <span>Não é preciso informar dados de saúde aqui. Conversamos com calma pelo WhatsApp.</span>
                    <span className="shrink-0 tabular-nums" aria-hidden="true">{obs.length}/300</span>
                  </p>
                </div>
              </div>
              <button type="submit" className="btn btn-verde mt-8 w-full sm:w-auto">
                <IconeWhatsapp />
                Enviar solicitação pelo WhatsApp
              </button>
              <p id="ag-aviso" className="mt-5 text-[.875rem] text-cinza">
                Ao enviar, você abre uma conversa no WhatsApp com a equipe. Este site não guarda os dados digitados.{' '}
                <a className="link" href="/privacidade.html">Privacidade</a>
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
