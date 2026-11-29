import { useEffect, useId, useMemo, useState, type FormEvent } from 'react'
import { CONFIG, linkWhatsApp, temTexto } from '../config'
import { IconeWhatsApp } from './ui'

const OPCOES_FIXAS = ['Primeira avaliação', 'Ainda não sei, quero conversar']
const LIMITE_OBS = 300

function hojeISO() {
  const d = new Date()
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`
}

/** "2026-12-03" -> Date local (sem fuso), evita erro de dia da semana. */
function dataLocal(iso: string) {
  const [a, m, d] = iso.split('-').map(Number)
  return new Date(a, m - 1, d)
}

function horarioDoDia(iso: string) {
  if (!iso) return undefined
  const dia = dataLocal(iso).getDay()
  return CONFIG.horarios.find((h) => (h.dias as number[]).includes(dia))
}

/** Blocos de 1 hora que terminam até o fechamento: 07:00 ... 17:00 (fecha 18:00). */
function blocos(abre: string, fecha: string) {
  const ini = Number(abre.slice(0, 2))
  const fim = Number(fecha.slice(0, 2))
  const out: string[] = []
  for (let h = ini; h + 1 <= fim; h++) out.push(`${String(h).padStart(2, '0')}:00`)
  return out
}

function formatarData(iso: string) {
  const [a, m, d] = iso.split('-')
  return `${d}/${m}/${a}`
}

type Erros = Partial<Record<'nome' | 'atendimento' | 'data' | 'horario' | 'obs', string>>

export function Agendar() {
  const uid = useId()
  const id = (s: string) => `${uid}-${s}`
  const [nome, setNome] = useState('')
  const [atendimento, setAtendimento] = useState('')
  const [data, setData] = useState('')
  const [horario, setHorario] = useState('')
  const [obs, setObs] = useState('')
  const [erros, setErros] = useState<Erros>({})
  const [urlEnviada, setUrlEnviada] = useState('')
  const [bloqueado, setBloqueado] = useState(false)

  const opcoes = useMemo(() => [...CONFIG.atendimentos, ...OPCOES_FIXAS], [])
  // calculado no navegador (o HTML é pré-renderizado no build)
  const [minimo, setMinimo] = useState('')
  useEffect(() => setMinimo(hojeISO()), [])
  const faixa = horarioDoDia(data)
  const horas = faixa ? blocos(faixa.abre, faixa.fecha) : []

  if (!CONFIG.secoes.agendar) return null

  function validarData(v: string): string | undefined {
    if (!v) return undefined
    if (v < (minimo || hojeISO())) return 'Escolha uma data a partir de hoje.'
    if (!horarioDoDia(v)) return 'Dia sem atendimento, escolha outra data.'
    return undefined
  }

  function onData(v: string) {
    setData(v)
    setHorario('')
    setErros((e) => ({ ...e, data: validarData(v), horario: undefined }))
  }

  function validar(): Erros {
    const e: Erros = {}
    if (nome.trim().length < 2) e.nome = 'Informe o seu nome.'
    if (CONFIG.agendamento.exigirAtendimento && !atendimento) e.atendimento = 'Escolha o atendimento desejado.'
    const ed = validarData(data)
    if (ed) e.data = ed
    if (obs.length > LIMITE_OBS) e.obs = `Use no máximo ${LIMITE_OBS} caracteres.`
    return e
  }

  function enviar(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault()
    const e = validar()
    setErros(e)
    const primeiro = (Object.keys(e) as (keyof Erros)[]).find((k) => e[k])
    if (primeiro) {
      document.getElementById(id(primeiro))?.focus()
      return
    }
    const msg = [
      CONFIG.agendamento.mensagemInicial,
      `Nome: ${nome.trim()}`,
      `Atendimento: ${atendimento || 'a definir'}`,
      `Data preferida: ${data ? formatarData(data) : 'a combinar'}`,
      `Horário preferido: ${horario || 'a combinar'}`,
      `Observações: ${obs.trim() || '-'}`,
    ].join('\n')
    const url = linkWhatsApp(msg)
    const janela = window.open(url, '_blank')
    if (janela) janela.opener = null
    setBloqueado(!janela)
    setUrlEnviada(url)
  }

  const nErros = Object.values(erros).filter(Boolean).length
  const descr = (campo: keyof Erros, extra?: string) =>
    [extra, erros[campo] ? id(`${campo}-erro`) : undefined].filter(Boolean).join(' ') || undefined

  return (
    <section id="agendar" aria-labelledby="titulo-agendar" className="relative bg-slate py-24 md:py-36">
      <div className="wrap grid gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-24">
        <div className="lg:pt-4">
          <p className="rotulo mb-6 text-pine-light">Praticidade</p>
          <h2 id="titulo-agendar" className="text-[clamp(2.6rem,6vw,4.4rem)] text-bone">
            Peça seu horário em poucos <em className="font-[380] text-silver">cliques.</em>
          </h2>
          <div aria-hidden className="fio mt-8 w-48" />
          <p className="mt-8 max-w-md text-silver">
            Escolha o atendimento e o melhor dia e horário para você. Sua solicitação chega ao Dr. Pedro pelo WhatsApp, e o Dr. Pedro confirma a disponibilidade.
          </p>
          <p className="mt-4 max-w-md text-[0.92rem] text-mist">
            Data e horário são preferências: o horário só fica marcado depois da confirmação.
          </p>
        </div>

        <div className="rounded-[4px] border border-silver/15 bg-slate-2 p-6 sm:p-9">
          {urlEnviada ? (
            <div role="status" aria-live="polite" className="flex min-h-[24rem] flex-col justify-center">
              <div aria-hidden className="fio mb-8 w-32" />
              <p className="font-serif text-[clamp(1.7rem,3.4vw,2.3rem)] leading-tight text-bone">Pronto! Abrimos o WhatsApp com sua solicitação.</p>
              <p className="mt-4 text-silver">É só enviar a mensagem. O Dr. Pedro confirma a disponibilidade.</p>
              <p className="mt-8 text-[0.92rem] text-mist">
                {bloqueado ? 'Se o WhatsApp não abriu, use o link abaixo.' : 'Não abriu? Use o link abaixo.'}
              </p>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                <a href={urlEnviada} target="_blank" rel="noopener noreferrer" className="btn btn-primario">
                  <IconeWhatsApp className="h-5 w-5" />
                  Abrir WhatsApp
                </a>
                <button type="button" className="btn btn-linha" onClick={() => setUrlEnviada('')}>
                  Editar solicitação
                </button>
              </div>
            </div>
          ) : (
            <form noValidate onSubmit={enviar} aria-describedby={id('privacidade')}>
              <div aria-live="polite" className="sr-only">
                {nErros > 0 ? `${nErros === 1 ? 'Há 1 campo' : `Há ${nErros} campos`} para corrigir.` : ''}
              </div>

              <div className="grid gap-6">
                <Campo rotulo="Nome completo" obrigatorio htmlFor={id('nome')} erro={erros.nome} idErro={id('nome-erro')}>
                  <input
                    id={id('nome')}
                    name="nome"
                    type="text"
                    autoComplete="name"
                    placeholder="Como devemos te chamar?"
                    className="campo"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    aria-invalid={!!erros.nome}
                    aria-required="true"
                    aria-describedby={descr('nome')}
                  />
                </Campo>

                <Campo
                  rotulo="Atendimento desejado"
                  obrigatorio={CONFIG.agendamento.exigirAtendimento}
                  htmlFor={id('atendimento')}
                  erro={erros.atendimento}
                  idErro={id('atendimento-erro')}
                >
                  <select
                    id={id('atendimento')}
                    name="atendimento"
                    className="campo"
                    value={atendimento}
                    onChange={(e) => setAtendimento(e.target.value)}
                    aria-invalid={!!erros.atendimento}
                    aria-describedby={descr('atendimento')}
                  >
                    <option value="">Escolha um atendimento</option>
                    {opcoes.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </Campo>

                <div className="grid gap-6 sm:grid-cols-2">
                  <Campo rotulo="Data preferida" htmlFor={id('data')} erro={erros.data} idErro={id('data-erro')}>
                    <input
                      id={id('data')}
                      name="data"
                      type="date"
                      min={minimo || undefined}
                      className="campo num"
                      value={data}
                      onChange={(e) => onData(e.target.value)}
                      aria-invalid={!!erros.data}
                      aria-describedby={descr('data', id('data-dica'))}
                    />
                    <p id={id('data-dica')} className="mt-2 text-[0.82rem] text-mist">
                      Segunda a sábado. Domingo sem atendimento.
                    </p>
                  </Campo>

                  <Campo rotulo="Horário preferido" htmlFor={id('horario')} erro={erros.horario} idErro={id('horario-erro')}>
                    <select
                      id={id('horario')}
                      name="horario"
                      className="campo num disabled:opacity-50"
                      value={horario}
                      onChange={(e) => setHorario(e.target.value)}
                      disabled={horas.length === 0 || !!erros.data}
                      aria-describedby={id('horario-dica')}
                    >
                      <option value="">Escolha um horário</option>
                      {horas.map((h) => (
                        <option key={h} value={h}>
                          {h}
                        </option>
                      ))}
                    </select>
                    <p id={id('horario-dica')} className="mt-2 text-[0.82rem] text-mist">
                      {faixa && !erros.data ? `${faixa.rotulo}: ${faixa.abre} às ${faixa.fecha}.` : 'Escolha a data primeiro.'}
                    </p>
                  </Campo>
                </div>

                <Campo rotulo="Observações" htmlFor={id('obs')} erro={erros.obs} idErro={id('obs-erro')}>
                  <textarea
                    id={id('obs')}
                    name="observacoes"
                    rows={3}
                    maxLength={LIMITE_OBS}
                    placeholder="Se quiser, conte o que você precisa."
                    className="campo resize-y"
                    value={obs}
                    onChange={(e) => setObs(e.target.value)}
                    aria-invalid={!!erros.obs}
                    aria-describedby={descr('obs', id('obs-dica'))}
                  />
                  <div id={id('obs-dica')} className="mt-2 flex justify-between gap-4 text-[0.82rem] text-mist">
                    <span>Não é preciso informar dados de saúde aqui. Conversamos com calma pelo WhatsApp.</span>
                    <span className="num shrink-0" aria-hidden>
                      {obs.length}/{LIMITE_OBS}
                    </span>
                  </div>
                </Campo>
              </div>

              <button type="submit" className="btn btn-primario mt-8 w-full">
                <IconeWhatsApp className="h-5 w-5" />
                Enviar solicitação pelo WhatsApp
              </button>
              <p id={id('privacidade')} className="mt-4 text-[0.85rem] leading-relaxed text-mist">
                Ao enviar, você abre uma conversa no WhatsApp com o Dr. Pedro. Este site não guarda os dados digitados.{' '}
                <a href="/privacidade.html" className="text-silver underline underline-offset-4 hover:text-bone">
                  Privacidade
                </a>
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

function Campo({
  rotulo,
  htmlFor,
  obrigatorio,
  erro,
  idErro,
  children,
}: {
  rotulo: string
  htmlFor: string
  obrigatorio?: boolean
  erro?: string
  idErro: string
  children: React.ReactNode
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 flex items-baseline justify-between text-[0.92rem] font-medium text-bone">
        {rotulo}
        <span className="text-[0.78rem] font-normal text-mist">{obrigatorio ? 'obrigatório' : 'opcional'}</span>
      </label>
      {children}
      {temTexto(erro) && (
        <p id={idErro} className="mt-2 text-[0.88rem] text-[#f0b8ae]">
          {erro}
        </p>
      )}
    </div>
  )
}
