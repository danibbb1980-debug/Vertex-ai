import { useId, useMemo, useState, type FormEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { CONFIG, type Dia } from '../config'
import { ChatIcon, SectionTitle } from './ui'

const pad = (n: number) => String(n).padStart(2, '0')
const hojeISO = () => {
  const d = new Date()
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}
const diaDaSemana = (iso: string) => new Date(`${iso}T12:00:00`).getDay() as Dia
const formatarData = (iso: string) => iso.split('-').reverse().join('/')

function horariosDoDia(iso: string): string[] {
  if (!iso) return []
  const regra = CONFIG.agenda[diaDaSemana(iso)]
  if (!regra) return []
  const lista: string[] = []
  for (let h = regra.inicio; h <= regra.fim; h++) {
    if (regra.almoco && h >= regra.almoco[0] && h < regra.almoco[1]) continue
    lista.push(`${pad(h)}:00`)
  }
  return lista
}

const OPCOES_FIXAS_FIM = ['Ainda não sei, quero conversar']

export function Agendamento() {
  const uid = useId()
  const reduce = useReducedMotion()
  const opcoes = useMemo(() => {
    const areas = CONFIG.atendimentos.map((a) => a.nome)
    return [CONFIG.primeiroPasso.nome, ...areas, ...OPCOES_FIXAS_FIM]
  }, [])

  const [nome, setNome] = useState('')
  const [atendimento, setAtendimento] = useState('')
  const [convenio, setConvenio] = useState('')
  const [data, setData] = useState('')
  const [hora, setHora] = useState('')
  const [obs, setObs] = useState('')
  const [erros, setErros] = useState<Record<string, string>>({})
  const [enviadoUrl, setEnviadoUrl] = useState('')

  const horas = horariosDoDia(data)
  const min = hojeISO()

  function validarData(v: string) {
    if (!v) return ''
    if (v < min) return 'Escolha uma data a partir de hoje.'
    if (!CONFIG.agenda[diaDaSemana(v)]) return 'Dia sem atendimento, escolha outra data.'
    return ''
  }

  function onData(v: string) {
    setData(v)
    setHora('')
    setErros((e) => ({ ...e, data: validarData(v) }))
  }

  function enviar(ev: FormEvent) {
    ev.preventDefault()
    const novo: Record<string, string> = {}
    if (nome.trim().length < 2) novo.nome = 'Escreva seu nome para a clínica saber com quem está falando.'
    if (CONFIG.agendamento.exigirAtendimento && !atendimento) novo.atendimento = 'Escolha um atendimento.'
    const eData = validarData(data)
    if (eData) novo.data = eData
    setErros(novo)
    if (Object.keys(novo).length) {
      const primeiro = Object.keys(novo)[0]
      document.getElementById(`${uid}-${primeiro}`)?.focus()
      return
    }
    const linhas = [
      'Olá! Vim pelo site da Spectrum Re-habilitar e gostaria de solicitar um agendamento.',
      `Nome: ${nome.trim()}`,
      `Atendimento: ${atendimento || 'a definir'}`,
      `Data preferida: ${data ? formatarData(data) : 'a combinar'}`,
      `Horário preferido: ${hora || 'a combinar'}`,
    ]
    if (convenio.trim()) linhas.push(`Convênio: ${convenio.trim()}`)
    linhas.push(`Observações: ${obs.trim() || '-'}`)
    const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(linhas.join('\n'))}`
    window.open(url, '_blank', 'noopener,noreferrer')
    setEnviadoUrl(url)
  }

  const desc = (campo: string, extra?: string) =>
    [erros[campo] ? `${uid}-${campo}-err` : '', extra ?? ''].filter(Boolean).join(' ') || undefined

  return (
    <section id="agendar" aria-labelledby="agendar-titulo" className="py-20 sm:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="label mb-5 text-petrol">Praticidade</p>
          <SectionTitle id="agendar-titulo" lines={['Peça seu horário', 'em poucos passos.']} />
          <div className="mt-8 max-w-[34rem] space-y-4 text-slate">
            <p>
              Escolha o atendimento e o dia e horário que preferir. A solicitação chega à clínica pelo WhatsApp, e a
              clínica responde com a disponibilidade.
            </p>
            <p>O dia e o horário escolhidos são uma sugestão. A clínica confirma o dia e o horário pelo WhatsApp.</p>
            <p className="text-[0.95rem]">Este formulário não é um serviço de urgência.</p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-line bg-white p-5 sm:p-8">
            <AnimatePresence mode="wait" initial={false}>
              {enviadoUrl ? (
                <motion.div
                  key="ok"
                  initial={reduce ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  role="status"
                  className="py-6"
                >
                  <p className="display text-[1.9rem] text-deep">Pronto.</p>
                  <p className="mt-4 max-w-[30rem]">
                    Abrimos o WhatsApp com sua solicitação. É só enviar a mensagem. A clínica confirma a disponibilidade.
                  </p>
                  <p className="mt-6 text-[0.95rem] text-slate">Se o WhatsApp não abriu, use o botão abaixo.</p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <a href={enviadoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                      <ChatIcon />
                      Abrir WhatsApp
                    </a>
                    <button type="button" className="btn btn-ghost" onClick={() => setEnviadoUrl('')}>
                      Editar solicitação
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={reduce ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  noValidate
                  onSubmit={enviar}
                  className="grid gap-5 sm:grid-cols-2"
                >
                  <div className="sm:col-span-2">
                    <label htmlFor={`${uid}-nome`} className="mb-1.5 block font-display font-semibold">
                      Nome completo
                    </label>
                    <input
                      id={`${uid}-nome`}
                      className="field"
                      autoComplete="name"
                      required
                      aria-required="true"
                      placeholder="Como devemos te chamar?"
                      value={nome}
                      onChange={(e) => setNome(e.target.value)}
                      aria-invalid={!!erros.nome}
                      aria-describedby={desc('nome')}
                    />
                    {erros.nome && (
                      <p id={`${uid}-nome-err`} className="err">
                        {erros.nome}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor={`${uid}-atendimento`} className="mb-1.5 block font-display font-semibold">
                      Atendimento desejado{' '}
                      {!CONFIG.agendamento.exigirAtendimento && <span className="font-normal text-slate">(opcional)</span>}
                    </label>
                    <select
                      id={`${uid}-atendimento`}
                      className="field"
                      value={atendimento}
                      onChange={(e) => setAtendimento(e.target.value)}
                      aria-invalid={!!erros.atendimento}
                      aria-describedby={desc('atendimento')}
                    >
                      <option value="">Escolha um atendimento</option>
                      {opcoes.map((o) => (
                        <option key={o} value={o}>
                          {o}
                        </option>
                      ))}
                    </select>
                    {erros.atendimento && (
                      <p id={`${uid}-atendimento-err`} className="err">
                        {erros.atendimento}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor={`${uid}-data`} className="mb-1.5 block font-display font-semibold">
                      Data preferida <span className="font-normal text-slate">(opcional)</span>
                    </label>
                    <input
                      id={`${uid}-data`}
                      type="date"
                      className="field"
                      min={min}
                      value={data}
                      onChange={(e) => onData(e.target.value)}
                      aria-invalid={!!erros.data}
                      aria-describedby={desc('data', `${uid}-data-hint`)}
                    />
                    <p id={`${uid}-data-hint`} className="mt-1.5 text-[0.85rem] text-slate">
                      Segunda a sábado. Domingo fechado.
                    </p>
                    {erros.data && (
                      <p id={`${uid}-data-err`} className="err">
                        {erros.data}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor={`${uid}-hora`} className="mb-1.5 block font-display font-semibold">
                      Horário preferido <span className="font-normal text-slate">(opcional)</span>
                    </label>
                    <select
                      id={`${uid}-hora`}
                      className="field disabled:cursor-not-allowed disabled:bg-paper disabled:text-slate"
                      value={hora}
                      onChange={(e) => setHora(e.target.value)}
                      disabled={!horas.length || !!erros.data}
                      aria-describedby={`${uid}-hora-hint`}
                    >
                      <option value="">Escolha um horário</option>
                      {horas.map((h) => (
                        <option key={h} value={h}>
                          {h}
                        </option>
                      ))}
                    </select>
                    <p id={`${uid}-hora-hint`} className="mt-1.5 text-[0.85rem] text-slate">
                      {horas.length ? 'Blocos de 1 hora.' : 'Escolha a data primeiro.'}
                    </p>
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor={`${uid}-convenio`} className="mb-1.5 block font-display font-semibold">
                      Convênio <span className="font-normal text-slate">(opcional)</span>
                    </label>
                    <input
                      id={`${uid}-convenio`}
                      className="field"
                      placeholder="Nome do convênio, se tiver"
                      value={convenio}
                      maxLength={80}
                      onChange={(e) => setConvenio(e.target.value)}
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor={`${uid}-obs`} className="mb-1.5 block font-display font-semibold">
                      Observações <span className="font-normal text-slate">(opcional)</span>
                    </label>
                    <textarea
                      id={`${uid}-obs`}
                      className="field"
                      maxLength={300}
                      placeholder="Se quiser, conte o que você precisa."
                      value={obs}
                      onChange={(e) => setObs(e.target.value)}
                      aria-describedby={`${uid}-obs-hint`}
                    />
                    <p id={`${uid}-obs-hint`} className="mt-1.5 flex justify-between gap-4 text-[0.85rem] text-slate">
                      <span>Não é preciso informar dados de saúde aqui. Conversamos com calma pelo WhatsApp.</span>
                      <span aria-hidden="true" className="tabular-nums">
                        {obs.length}/300
                      </span>
                    </p>
                  </div>

                  <div className="sm:col-span-2">
                    <div aria-live="polite" className="sr-only">
                      {Object.values(erros).filter(Boolean).length
                        ? `Há ${Object.values(erros).filter(Boolean).length} campo(s) para corrigir.`
                        : ''}
                    </div>
                    <button type="submit" className="btn btn-primary w-full sm:w-auto">
                      <ChatIcon />
                      Enviar solicitação pelo WhatsApp
                    </button>
                    <p className="mt-4 text-[0.85rem] text-slate">
                      Ao enviar, você abre uma conversa no WhatsApp com a clínica. Este site não guarda os dados
                      digitados.{' '}
                      <a className="link text-deep" href="/privacidade.html">
                        Privacidade
                      </a>
                    </p>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
