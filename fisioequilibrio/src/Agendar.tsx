import { useId, useMemo, useState, type FormEvent } from 'react'
import { CONFIG } from './config'
import { IconeWhats, Titulo } from './ui'

const OPCOES = [...CONFIG.atendimentos, 'Ainda não sei, quero conversar']

const pad = (n: number) => String(n).padStart(2, '0')
const hojeISO = () => {
  const d = new Date()
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}
const diaSemana = (iso: string) => {
  const [a, m, d] = iso.split('-').map(Number)
  return new Date(a, m - 1, d).getDay()
}
const min = (h: string) => {
  const [a, b] = h.split(':').map(Number)
  return a * 60 + b
}

/** Blocos de 1 hora que terminam até o fechamento, sem o almoço (se houver). */
function horariosDoDia(iso: string): string[] {
  if (!iso) return []
  const h = CONFIG.horarios.dias[diaSemana(iso)]
  if (!h) return []
  const almoco = CONFIG.horarios.almoco
  const agora = new Date()
  const ehHoje = iso === hojeISO()
  const out: string[] = []
  for (let t = min(h.abre); t + 60 <= min(h.fecha); t += 60) {
    if (almoco && t < min(almoco.fim) && t + 60 > min(almoco.inicio)) continue
    if (ehHoje && t <= agora.getHours() * 60 + agora.getMinutes()) continue
    out.push(`${pad(Math.floor(t / 60))}:${pad(t % 60)}`)
  }
  return out
}

type Erros = Partial<Record<'nome' | 'atendimento' | 'data' | 'hora', string>>

export function Agendar() {
  const id = useId()
  const [nome, setNome] = useState('')
  const [atendimento, setAtendimento] = useState('')
  const [data, setData] = useState('')
  const [hora, setHora] = useState('')
  const [obs, setObs] = useState('')
  const [erros, setErros] = useState<Erros>({})
  const [link, setLink] = useState('')
  const [bloqueado, setBloqueado] = useState(false)

  const horas = useMemo(() => horariosDoDia(data), [data])
  const diaFechado = data !== '' && !CONFIG.horarios.dias[diaSemana(data)]

  function validar(): Erros {
    const e: Erros = {}
    if (nome.trim().length < 2) e.nome = 'Escreva o seu nome.'
    if (CONFIG.agendamento.exigirAtendimento && !atendimento) e.atendimento = 'Escolha o atendimento desejado.'
    if (data) {
      if (data < hojeISO()) e.data = 'Escolha uma data a partir de hoje.'
      else if (diaFechado) e.data = 'Dia sem atendimento, escolha outra data'
      else if (horas.length === 0) e.data = 'Não há mais horários neste dia, escolha outra data.'
    }
    if (hora && !horas.includes(hora)) e.hora = 'Escolha um horário da lista.'
    return e
  }

  function enviar(ev: FormEvent) {
    ev.preventDefault()
    const e = validar()
    setErros(e)
    if (Object.keys(e).length) {
      const primeiro = Object.keys(e)[0]
      document.getElementById(`${id}-${primeiro}`)?.focus()
      return
    }
    const dataBR = data ? data.split('-').reverse().join('/') : 'a combinar'
    const msg = [
      'Olá! Vim pelo site e gostaria de solicitar um agendamento.',
      `Nome: ${nome.trim()}`,
      `Atendimento: ${atendimento || 'a definir'}`,
      `Data preferida: ${dataBR}`,
      `Horário preferido: ${hora || 'a combinar'}`,
      `Observações: ${obs.trim() || '-'}`,
    ].join('\n')
    const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`
    const janela = window.open(url, '_blank')
    if (janela) janela.opener = null
    setBloqueado(!janela)
    setLink(url)
  }

  const desc = (campo: keyof Erros) => (erros[campo] ? `${id}-${campo}-erro` : undefined)
  const Erro = ({ campo }: { campo: keyof Erros }) =>
    erros[campo] ? (
      <p id={`${id}-${campo}-erro`} className="mt-2 text-[0.95rem] font-medium text-[#a3342a]">
        {erros[campo]}
      </p>
    ) : null

  return (
    <section id="agendar" aria-labelledby="t-agendar" className="border-t fio bg-marfim-2/60">
      <div className="mx-auto grid max-w-[78rem] gap-12 px-4 py-20 sm:px-8 lg:grid-cols-12 lg:py-28">
        <div className="lg:col-span-5">
          <Titulo id="t-agendar" rotulo="Solicitar agendamento" linhas={['Peça seu horário', 'em poucos passos']} />
          <p className="mt-6 max-w-[28rem] text-cinza">
            Escolha o atendimento e o melhor dia e horário para você. Sua solicitação chega à clínica pelo WhatsApp, e a clínica confirma a disponibilidade.
          </p>
          <p className="mt-4 max-w-[28rem] text-cinza">
            Dia e horário escolhidos são preferências: o horário final é combinado com a clínica. Este não é um serviço de urgência.
          </p>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <div className="rounded-[16px] border fio bg-marfim p-5 sm:p-8">
            {link ? (
              <div role="status" aria-live="polite">
                <p className="display text-[1.8rem] leading-tight text-petroleo">Pronto!</p>
                <p className="mt-3">
                  Abrimos o WhatsApp com sua solicitação. É só enviar a mensagem. A clínica confirma a disponibilidade.
                </p>
                <p className="mt-3 text-cinza">{bloqueado ? 'O navegador bloqueou a nova aba. Use o botão abaixo para abrir o WhatsApp.' : 'Se o WhatsApp não abriu, use o botão abaixo.'}</p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a className="btn btn-primario" href={link} target="_blank" rel="noopener">
                    <IconeWhats /> Abrir WhatsApp
                  </a>
                  <button type="button" className="btn btn-linha" onClick={() => setLink('')}>
                    Editar solicitação
                  </button>
                </div>
              </div>
            ) : (
              <form noValidate onSubmit={enviar} aria-describedby={`${id}-aviso`}>
                <div className="sr-only" aria-live="assertive">
                  {Object.values(erros).filter(Boolean).length > 0 ? 'Há campos para corrigir no formulário.' : ''}
                </div>
                <div className="grid gap-6">
                  <div>
                    <label htmlFor={`${id}-nome`} className="mb-2 block font-medium">
                      Nome completo <span className="text-cinza">(obrigatório)</span>
                    </label>
                    <input
                      id={`${id}-nome`}
                      className="campo"
                      autoComplete="name"
                      placeholder="Como devemos te chamar?"
                      value={nome}
                      onChange={(e) => setNome(e.target.value)}
                      aria-invalid={Boolean(erros.nome)}
                      aria-describedby={desc('nome')}
                      required
                    />
                    <Erro campo="nome" />
                  </div>

                  <div>
                    <label htmlFor={`${id}-atendimento`} className="mb-2 block font-medium">
                      Atendimento desejado{' '}
                      {!CONFIG.agendamento.exigirAtendimento && <span className="text-cinza">(opcional)</span>}
                    </label>
                    <select
                      id={`${id}-atendimento`}
                      className="campo"
                      value={atendimento}
                      onChange={(e) => setAtendimento(e.target.value)}
                      aria-invalid={Boolean(erros.atendimento)}
                      aria-describedby={desc('atendimento')}
                    >
                      <option value="">Escolha o atendimento</option>
                      {OPCOES.map((o) => (
                        <option key={o} value={o}>
                          {o}
                        </option>
                      ))}
                    </select>
                    <Erro campo="atendimento" />
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div className="min-w-0">
                      <label htmlFor={`${id}-data`} className="mb-2 block font-medium">
                        Data preferida <span className="text-cinza">(opcional)</span>
                      </label>
                      <input
                        id={`${id}-data`}
                        type="date"
                        className="campo"
                        min={hojeISO()}
                        value={data}
                        onChange={(e) => {
                          const v = e.target.value
                          setData(v)
                          setHora('')
                          setErros((er) => ({
                            ...er,
                            data: v && !CONFIG.horarios.dias[diaSemana(v)] ? 'Dia sem atendimento, escolha outra data' : undefined,
                          }))
                        }}
                        aria-invalid={Boolean(erros.data)}
                        aria-describedby={[desc('data'), `${id}-data-dica`].filter(Boolean).join(' ')}
                      />
                      <p id={`${id}-data-dica`} className="mt-2 text-[0.9rem] text-cinza">
                        Atendimento de segunda a sexta.
                      </p>
                      <Erro campo="data" />
                    </div>
                    <div>
                      <label htmlFor={`${id}-hora`} className="mb-2 block font-medium">
                        Horário preferido <span className="text-cinza">(opcional)</span>
                      </label>
                      <select
                        id={`${id}-hora`}
                        className="campo"
                        value={hora}
                        onChange={(e) => setHora(e.target.value)}
                        disabled={!data || diaFechado || horas.length === 0}
                        aria-invalid={Boolean(erros.hora)}
                        aria-describedby={desc('hora')}
                      >
                        <option value="">Escolha um horário</option>
                        {horas.map((h) => (
                          <option key={h} value={h}>
                            {h}
                          </option>
                        ))}
                      </select>
                      <Erro campo="hora" />
                    </div>
                  </div>

                  <div>
                    <label htmlFor={`${id}-obs`} className="mb-2 block font-medium">
                      Observações <span className="text-cinza">(opcional)</span>
                    </label>
                    <textarea
                      id={`${id}-obs`}
                      className="campo min-h-28 resize-y"
                      maxLength={300}
                      rows={3}
                      placeholder="Se quiser, conte o que você precisa."
                      value={obs}
                      onChange={(e) => setObs(e.target.value)}
                      aria-describedby={`${id}-obs-dica`}
                    />
                    <p id={`${id}-obs-dica`} className="mt-2 flex justify-between gap-4 text-[0.9rem] text-cinza">
                      <span>Não é preciso informar dados de saúde aqui. Conversamos com calma pelo WhatsApp.</span>
                      <span className="num shrink-0" aria-hidden="true">
                        {obs.length}/300
                      </span>
                    </p>
                  </div>

                  <button type="submit" className="btn btn-primario w-full">
                    <IconeWhats /> Enviar solicitação pelo WhatsApp
                  </button>
                  <p id={`${id}-aviso`} className="text-[0.9rem] text-cinza">
                    Ao enviar, você abre uma conversa no WhatsApp com a clínica. Este site não guarda os dados digitados.{' '}
                    <a className="link" href="/privacidade.html">
                      Privacidade
                    </a>
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
