import { useMemo, useState, type FormEvent } from 'react'
import { CONFIG, type Dia } from '../config'
import { IconeWa, TituloSecao } from './ui'

const hojeISO = () => {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}
const diaDaSemana = (iso: string) => {
  const [a, m, d] = iso.split('-').map(Number)
  return new Date(a, m - 1, d).getDay() as Dia
}
const br = (iso: string) => iso.split('-').reverse().join('/')

type Erros = Partial<Record<'nome' | 'atendimento' | 'data' | 'horario', string>>

export function montarMensagem(v: { nome: string; atendimento: string; data: string; horario: string; obs: string }) {
  return [
    CONFIG.mensagemAgendamento,
    `Nome: ${v.nome.trim()}`,
    `Atendimento: ${v.atendimento || 'a definir'}`,
    `Data preferida: ${v.data ? br(v.data) : 'a combinar'}`,
    `Horário preferido: ${v.horario || 'a combinar'}`,
    `Observações: ${v.obs.trim() || '-'}`,
  ].join('\n')
}

export function Agendar() {
  const [nome, setNome] = useState('')
  const [atendimento, setAtendimento] = useState('')
  const [data, setData] = useState('')
  const [horario, setHorario] = useState('')
  const [obs, setObs] = useState('')
  const [erros, setErros] = useState<Erros>({})
  const [enviado, setEnviado] = useState<string | null>(null)
  const [bloqueado, setBloqueado] = useState(false)

  const opcoes = CONFIG.agendamento.opcoes.length
    ? CONFIG.agendamento.opcoes
    : ['Primeira avaliação', 'Ainda não sei, quero conversar']

  const diaValido = (iso: string) => !!iso && iso >= hojeISO() && CONFIG.agenda.diasAtendimento.includes(diaDaSemana(iso))

  const blocos = useMemo(() => {
    if (data && !diaValido(data)) return []
    const livres = CONFIG.agenda.blocos.filter((b) => !CONFIG.agenda.almoco.includes(b))
    if (data && data === hojeISO()) {
      const agora = new Date()
      const min = agora.getHours() * 60 + agora.getMinutes() + 60
      return livres.filter((b) => { const [h, m] = b.split(':').map(Number); return h * 60 + m >= min })
    }
    return livres
  }, [data])

  function mudarData(v: string) {
    setData(v)
    setHorario('')
    if (v && v < hojeISO()) setErros((e) => ({ ...e, data: 'Escolha uma data a partir de hoje.' }))
    else if (v && !diaValido(v)) setErros((e) => ({ ...e, data: 'Dia sem atendimento, escolha outra data (segunda a sexta).' }))
    else setErros((e) => ({ ...e, data: undefined }))
  }

  function enviar(ev: FormEvent) {
    ev.preventDefault()
    const e: Erros = {}
    if (nome.trim().length < 2) e.nome = 'Escreva o seu nome.'
    if (CONFIG.agendamento.exigirAtendimento && !atendimento) e.atendimento = 'Escolha o atendimento.'
    if (data && !diaValido(data)) e.data = 'Dia sem atendimento, escolha outra data (segunda a sexta).'
    if (data && diaValido(data) && blocos.length === 0) e.horario = 'Não há mais horários hoje. Escolha outra data.'
    setErros(e)
    if (Object.values(e).some(Boolean)) {
      const primeiro = (['nome', 'atendimento', 'data', 'horario'] as const).find((k) => e[k])
      if (primeiro) document.getElementById(`ag-${primeiro}`)?.focus()
      return
    }
    const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(montarMensagem({ nome, atendimento, data, horario, obs }))}`
    const w = window.open(url, '_blank')
    if (w) { try { w.opener = null } catch { /* ignore */ } }
    setBloqueado(!w)
    setEnviado(url)
  }

  if (!CONFIG.secoes.agendar) return null

  const campo = 'mt-2 block min-h-[52px] w-full rounded-[14px] border bg-white px-4 text-[1rem] text-tinta outline-none transition-colors placeholder:text-suave focus:border-petroleo focus:ring-2 focus:ring-petroleo/25'
  const borda = (k: keyof Erros) => (erros[k] ? 'border-[#A33A2B]' : 'border-petroleo/25')
  const rotulo = 'font-display text-[1rem] text-tinta'
  const Erro = ({ k }: { k: keyof Erros }) => erros[k] ? <p id={`ag-${k}-erro`} className="mt-2 text-[0.92rem] text-[#A33A2B]">{erros[k]}</p> : null
  const desc = (k: keyof Erros, extra?: string) => [erros[k] ? `ag-${k}-erro` : '', extra || ''].filter(Boolean).join(' ') || undefined

  return (
    <section id="agendar" aria-labelledby="t-agendar" className="py-20 lg:py-32">
      <div className="mx-auto grid max-w-[1240px] gap-12 px-4 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-display text-[0.85rem] tracking-[0.14em] text-oliva">Praticidade</p>
          <div className="mt-4">
            <TituloSecao id="t-agendar" linhas={['Peça seu horário', 'em poucos cliques.']} />
          </div>
          <p className="mt-6 max-w-[26rem] text-tinta/85">
            Escolha o atendimento e o melhor dia e horário para você. Sua solicitação chega à Ana Paula pelo WhatsApp, e a Ana Paula confirma a disponibilidade.
          </p>
          <ul className="mt-8 max-w-[26rem] space-y-3 border-t border-petroleo/15 pt-6 text-[0.98rem] text-tinta/85">
            <li className="flex gap-3"><span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-limao" />Dia e horário são preferências. A Ana Paula confirma o dia e o horário pelo WhatsApp.</li>
            <li className="flex gap-3"><span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-limao" />Este não é um serviço de urgência.</li>
          </ul>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <div className="rounded-[18px] border border-petroleo/15 bg-white/70 p-6 sm:p-9">
            {enviado ? (
              <div role="status" aria-live="polite">
                <svg width="76" height="40" viewBox="0 0 76 40" aria-hidden="true"><path d="M2 8 Q38 52 74 8" fill="none" stroke="#1B5468" strokeWidth="1.5" strokeLinecap="round" /><circle cx="38" cy="20" r="6" fill="#8CC63F" /></svg>
                <p className="mt-4 font-display text-[1.6rem] font-light leading-snug text-petroleo">Pronto! Abrimos o WhatsApp com sua solicitação.</p>
                <p className="mt-3 text-tinta/85">É só enviar a mensagem. A Ana Paula confirma a disponibilidade.</p>
                {bloqueado && <p className="mt-3 text-tinta/85">Se o WhatsApp não abriu, use o botão abaixo.</p>}
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a href={enviado} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-petroleo px-6 font-display text-white hover:bg-petroleo-fundo">
                    <IconeWa /> Abrir WhatsApp
                  </a>
                  <button type="button" onClick={() => { setEnviado(null); setBloqueado(false) }} className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-petroleo/40 px-6 font-display text-petroleo hover:border-petroleo">
                    Editar solicitação
                  </button>
                </div>
              </div>
            ) : (
              <form noValidate onSubmit={enviar} aria-describedby="ag-privacidade">
                <div aria-live="polite" className="sr-only">{Object.values(erros).filter(Boolean).join(' ')}</div>
                <div className="space-y-6">
                  <div>
                    <label htmlFor="ag-nome" className={rotulo}>Nome completo</label>
                    <input id="ag-nome" name="nome" type="text" autoComplete="name" required value={nome} onChange={(e) => setNome(e.target.value)}
                      placeholder="Como devemos te chamar?" aria-invalid={!!erros.nome} aria-describedby={desc('nome')} className={`${campo} ${borda('nome')}`} />
                    <Erro k="nome" />
                  </div>
                  <div>
                    <label htmlFor="ag-atendimento" className={rotulo}>Atendimento desejado{!CONFIG.agendamento.exigirAtendimento && <span className="text-suave"> (opcional)</span>}</label>
                    <select id="ag-atendimento" name="atendimento" value={atendimento} onChange={(e) => setAtendimento(e.target.value)}
                      aria-invalid={!!erros.atendimento} aria-describedby={desc('atendimento')} className={`${campo} ${borda('atendimento')}`}>
                      <option value="">Escolha o atendimento</option>
                      {opcoes.map((o) => <option key={o} value={o}>{o}</option>)}
                    </select>
                    <Erro k="atendimento" />
                  </div>
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="ag-data" className={rotulo}>Data preferida <span className="text-suave">(opcional)</span></label>
                      <input id="ag-data" name="data" type="date" min={hojeISO()} value={data} onChange={(e) => mudarData(e.target.value)}
                        aria-invalid={!!erros.data} aria-describedby={desc('data', 'ag-data-dica')} className={`${campo} ${borda('data')}`} />
                      <p id="ag-data-dica" className="mt-2 text-[0.88rem] text-suave">Segunda a sexta.</p>
                      <Erro k="data" />
                    </div>
                    <div>
                      <label htmlFor="ag-horario" className={rotulo}>Horário preferido <span className="text-suave">(opcional)</span></label>
                      <select id="ag-horario" name="horario" value={horario} onChange={(e) => setHorario(e.target.value)} disabled={!!data && blocos.length === 0}
                        aria-invalid={!!erros.horario} aria-describedby={desc('horario')} className={`${campo} ${borda('horario')} disabled:opacity-60`}>
                        <option value="">Escolha um horário</option>
                        {blocos.map((b) => <option key={b} value={b}>{b}</option>)}
                      </select>
                      <Erro k="horario" />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="ag-obs" className={rotulo}>Observações <span className="text-suave">(opcional)</span></label>
                    <textarea id="ag-obs" name="obs" rows={3} maxLength={300} value={obs} onChange={(e) => setObs(e.target.value)}
                      placeholder="Se quiser, conte o que você precisa." aria-describedby="ag-obs-aviso"
                      className={`${campo} border-petroleo/25 py-3`} />
                    <p id="ag-obs-aviso" className="mt-2 flex justify-between gap-4 text-[0.88rem] text-suave">
                      <span>Não é preciso informar dados de saúde aqui. Conversamos com calma pelo WhatsApp.</span>
                      <span className="num shrink-0" aria-hidden="true">{obs.length}/300</span>
                    </p>
                  </div>
                </div>
                <button type="submit" className="mt-8 inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-full bg-petroleo px-6 font-display text-[1.05rem] text-white transition-colors hover:bg-petroleo-fundo">
                  <IconeWa /> Enviar solicitação pelo WhatsApp
                </button>
                <p id="ag-privacidade" className="mt-4 text-[0.88rem] leading-relaxed text-suave">
                  Ao enviar, você abre uma conversa no WhatsApp com a Ana Paula. Este site não guarda os dados digitados.{' '}
                  <a href="/privacidade.html" className="text-petroleo underline underline-offset-2">Privacidade</a>
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
