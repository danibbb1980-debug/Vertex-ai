import { useId, useMemo, useState, type FormEvent } from 'react'
import { CONFIG, waLink } from '../config'
import { IconWhatsApp } from '../components/Brand'
import { SectionTitle } from '../components/ui'

const OPC_FINAL = 'Ainda não sei, quero conversar'

const toMin = (h: string) => {
  const [a, b] = h.split(':').map(Number)
  return a * 60 + b
}
const fmt = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`

function hojeISO() {
  const d = new Date()
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset())
  return d.toISOString().slice(0, 10)
}

function horarioDoDia(iso: string) {
  if (!iso) return undefined
  const [y, m, d] = iso.split('-').map(Number)
  const dia = new Date(y, m - 1, d).getDay()
  return CONFIG.horarios.find((h) => h.dias.includes(dia as never))
}

/** Blocos de 1 hora que terminam até o fechamento, sem o intervalo de almoço. */
function blocos(iso: string): string[] {
  const h = horarioDoDia(iso)
  if (!h) return []
  const out: string[] = []
  for (let t = toMin(h.abre); t + 60 <= toMin(h.fecha); t += 60) {
    if (h.almoco && t < toMin(h.almoco.ate) && t + 60 > toMin(h.almoco.de)) continue
    out.push(fmt(t))
  }
  return out
}

type Erros = Partial<Record<'nome' | 'atendimento' | 'data' | 'hora', string>>

export function Agendar() {
  const uid = useId()
  const id = (k: string) => `${uid}-${k}`
  const opcoes = [...CONFIG.atendimentos, OPC_FINAL]
  const min = hojeISO()

  const [nome, setNome] = useState('')
  const [atend, setAtend] = useState('')
  const [data, setData] = useState('')
  const [hora, setHora] = useState('')
  const [obs, setObs] = useState('')
  const [erros, setErros] = useState<Erros>({})
  const [enviado, setEnviado] = useState<string | null>(null)
  const [bloqueado, setBloqueado] = useState(false)

  const horas = useMemo(() => blocos(data), [data])

  function validar(): Erros {
    const e: Erros = {}
    if (nome.trim().length < 2) e.nome = 'Escreva o seu nome para a clínica saber com quem fala.'
    if (CONFIG.agendamento.exigirAtendimento && !atend) e.atendimento = 'Escolha o atendimento desejado.'
    if (data) {
      if (data < min) e.data = 'Escolha uma data a partir de hoje.'
      else if (!horarioDoDia(data)) e.data = 'Dia sem atendimento, escolha outra data'
    }
    if (hora && !horas.includes(hora)) e.hora = 'Escolha um horário da lista para o dia selecionado.'
    return e
  }

  function onData(v: string) {
    setData(v)
    setHora('')
    const e = { ...erros }
    delete e.data
    if (v && v < min) e.data = 'Escolha uma data a partir de hoje.'
    else if (v && !horarioDoDia(v)) e.data = 'Dia sem atendimento, escolha outra data'
    setErros(e)
  }

  function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault()
    const e = validar()
    setErros(e)
    if (Object.keys(e).length) {
      const first = (['nome', 'atendimento', 'data', 'hora'] as const).find((k) => e[k])
      if (first) document.getElementById(id(first))?.focus()
      return
    }
    const dataBR = data ? data.split('-').reverse().join('/') : 'a combinar'
    const msg = [
      'Olá! Vim pelo site e gostaria de solicitar um agendamento.',
      `Nome: ${nome.trim()}`,
      `Atendimento: ${atend || 'a definir'}`,
      `Data preferida: ${dataBR}`,
      `Horário preferido: ${hora || 'a combinar'}`,
      `Observações: ${obs.trim() || '-'}`,
    ].join('\n')
    const url = waLink(msg)
    const w = window.open(url, '_blank', 'noopener')
    setBloqueado(!w)
    setEnviado(url)
  }

  const err = (k: keyof Erros) =>
    erros[k] ? (
      <p id={id(`${k}-err`)} className="field__err">
        {erros[k]}
      </p>
    ) : null

  return (
    <section id="agendar" className="sec sec--paper agendar" aria-labelledby="agendar-t">
      <div className="wrap agendar__grid">
        <div className="agendar__intro">
          <SectionTitle
            id="agendar-t"
            rotulo="Praticidade"
            linhas={[
              'Peça seu horário',
              <>
                em poucos <em>cliques.</em>
              </>,
            ]}
          />
          <p>
            Escolha o atendimento, o dia e o horário que preferir. Sua solicitação chega ao Dr. Tiago pelo WhatsApp, e o
            Dr. Tiago confirma a disponibilidade.
          </p>
          <p className="small muted">
            Data e horário são preferências, sujeitas à confirmação da clínica. O horário de cada profissional é
            confirmado pelo WhatsApp. Este não é um serviço de urgência.
          </p>
        </div>

        <div className="form-card">
          {enviado ? (
            <div className="form-done" role="status" aria-live="polite">
              <p className="form-done__t">Pronto!</p>
              <p>
                Abrimos o WhatsApp com sua solicitação. É só enviar a mensagem. O Dr. Tiago confirma a disponibilidade.
              </p>
              {bloqueado && <p className="small">O navegador não abriu uma nova aba. Use o botão abaixo.</p>}
              <a className="btn btn--solid" href={enviado} target="_blank" rel="noopener noreferrer">
                <IconWhatsApp className="btn__icon" />
                <span>Abrir WhatsApp</span>
              </a>
              <button type="button" className="linkish" onClick={() => setEnviado(null)}>
                Editar a solicitação
              </button>
            </div>
          ) : (
            <form noValidate onSubmit={onSubmit} aria-describedby={id('nota')}>
              <div className="sr-only" aria-live="polite">
                {Object.keys(erros).length ? 'Há campos para corrigir no formulário.' : ''}
              </div>

              <div className="field">
                <label htmlFor={id('nome')}>
                  Nome completo <span className="req">(obrigatório)</span>
                </label>
                <input
                  id={id('nome')}
                  type="text"
                  autoComplete="name"
                  placeholder="Como devemos te chamar?"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  aria-invalid={!!erros.nome}
                  aria-describedby={erros.nome ? id('nome-err') : undefined}
                  required
                />
                {err('nome')}
              </div>

              <div className="field">
                <label htmlFor={id('atendimento')}>
                  Atendimento desejado
                  {!CONFIG.agendamento.exigirAtendimento && <span className="req"> (opcional)</span>}
                </label>
                <select
                  id={id('atendimento')}
                  value={atend}
                  onChange={(e) => setAtend(e.target.value)}
                  aria-invalid={!!erros.atendimento}
                  aria-describedby={erros.atendimento ? id('atendimento-err') : undefined}
                >
                  <option value="">Escolha um atendimento</option>
                  {opcoes.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
                {err('atendimento')}
              </div>

              <div className="field-row">
                <div className="field">
                  <label htmlFor={id('data')}>
                    Data preferida <span className="req">(opcional)</span>
                  </label>
                  <input
                    id={id('data')}
                    type="date"
                    min={min}
                    value={data}
                    onChange={(e) => onData(e.target.value)}
                    aria-invalid={!!erros.data}
                    aria-describedby={erros.data ? id('data-err') : undefined}
                  />
                  {err('data')}
                </div>
                <div className="field">
                  <label htmlFor={id('hora')}>
                    Horário preferido <span className="req">(opcional)</span>
                  </label>
                  <select
                    id={id('hora')}
                    value={hora}
                    onChange={(e) => setHora(e.target.value)}
                    disabled={!horas.length}
                    aria-invalid={!!erros.hora}
                    aria-describedby={erros.hora ? id('hora-err') : id('hora-dica')}
                  >
                    <option value="">Escolha um horário</option>
                    {horas.map((h) => (
                      <option key={h} value={h}>
                        {h}
                      </option>
                    ))}
                  </select>
                  {erros.hora ? (
                    err('hora')
                  ) : (
                    <p id={id('hora-dica')} className="field__hint">
                      {horas.length ? 'Blocos de 1 hora dentro do funcionamento do dia.' : 'Escolha a data para ver os horários.'}
                    </p>
                  )}
                </div>
              </div>

              <div className="field">
                <label htmlFor={id('obs')}>
                  Observações <span className="req">(opcional)</span>
                </label>
                <textarea
                  id={id('obs')}
                  rows={3}
                  maxLength={300}
                  placeholder="Se quiser, conte o que você precisa."
                  value={obs}
                  onChange={(e) => setObs(e.target.value)}
                  aria-describedby={id('obs-dica')}
                />
                <p id={id('obs-dica')} className="field__hint field__hint--row">
                  <span>Não é preciso informar dados de saúde aqui. Conversamos com calma pelo WhatsApp.</span>
                  <span aria-hidden="true">{obs.length}/300</span>
                </p>
              </div>

              <button type="submit" className="btn btn--solid btn--block">
                <IconWhatsApp className="btn__icon" />
                <span>Enviar solicitação pelo WhatsApp</span>
              </button>
              <p id={id('nota')} className="small muted form-note">
                Ao enviar, você abre uma conversa no WhatsApp com o Dr. Tiago. Este site não guarda os dados digitados.{' '}
                <a href="/privacidade.html">Privacidade</a>
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
