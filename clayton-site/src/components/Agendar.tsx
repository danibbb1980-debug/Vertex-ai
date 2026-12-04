import { useId, useMemo, useState } from 'react'
import { CONFIG, type DiaSemana } from '../config'
import { IconeWhatsapp } from './Icones'

const pad = (n: number) => String(n).padStart(2, '0')
const isoLocal = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
const parseIso = (s: string) => {
  const [y, m, d] = s.split('-').map(Number)
  return new Date(y, m - 1, d)
}
const brData = (s: string) => {
  const [y, m, d] = s.split('-')
  return `${d}/${m}/${y}`
}

/** Horários de início do dia escolhido (sem almoço e sem o horário de fechamento). Hoje: só os que ainda não passaram. */
function horariosDoDia(iso: string): string[] {
  if (!iso) return []
  const data = parseIso(iso)
  const lista = CONFIG.agenda[data.getDay() as DiaSemana] ?? []
  if (iso !== isoLocal(new Date())) return lista
  const agora = new Date()
  const minutos = agora.getHours() * 60 + agora.getMinutes()
  return lista.filter((h) => {
    const [hh, mm] = h.split(':').map(Number)
    return hh * 60 + mm > minutos + 30
  })
}

type Erros = Partial<Record<'nome' | 'tema' | 'data' | 'obs', string>>

export function Agendar() {
  const uid = useId()
  const [nome, setNome] = useState('')
  const [tema, setTema] = useState('')
  const [data, setData] = useState('')
  const [hora, setHora] = useState('')
  const [obs, setObs] = useState('')
  const [erros, setErros] = useState<Erros>({})
  const [enviado, setEnviado] = useState<string | null>(null)
  const [bloqueado, setBloqueado] = useState(false)

  const hoje = isoLocal(new Date())
  const horarios = useMemo(() => horariosDoDia(data), [data])
  const opcoesTema = [...CONFIG.atendimentos, 'Ainda não sei, quero conversar']
  if (CONFIG.atendimentos.length === 0) opcoesTema.unshift('Primeira avaliação')

  if (!CONFIG.secoes.agendar || !CONFIG.whatsapp) return null

  const validarData = (v: string): string | undefined => {
    if (!v) return undefined
    if (v < hoje) return 'Escolha uma data a partir de hoje.'
    const dia = parseIso(v).getDay() as DiaSemana
    if (!CONFIG.agenda[dia]?.length) return 'Dia sem atendimento, escolha outra data.'
    if (horariosDoDia(v).length === 0) return 'Não há mais horários neste dia, escolha outra data.'
    return undefined
  }

  const aoMudarData = (v: string) => {
    setData(v)
    setHora('')
    setErros((e) => ({ ...e, data: validarData(v) }))
  }

  const enviar = (ev: React.FormEvent) => {
    ev.preventDefault()
    const novo: Erros = {}
    if (nome.trim().length < 2) novo.nome = 'Escreva o seu nome para continuar.'
    if (CONFIG.agendamento.exigirAtendimento && !tema) novo.tema = 'Escolha o tema da conversa.'
    const ed = validarData(data)
    if (ed) novo.data = ed
    if (obs.length > 300) novo.obs = 'Use no máximo 300 caracteres.'
    setErros(novo)
    const primeiro = (['nome', 'tema', 'data', 'obs'] as const).find((k) => novo[k])
    if (primeiro) {
      document.getElementById(`${uid}-${primeiro}`)?.focus()
      return
    }
    const msg = [
      CONFIG.mensagemFormulario,
      `Nome: ${nome.trim()}`,
      `Tema: ${tema || 'a definir'}`,
      `Data preferida: ${data ? brData(data) : 'a combinar'}`,
      `Horário preferido: ${hora || 'a combinar'}`,
      `Observações: ${obs.trim() || '-'}`,
    ].join('\n')
    const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`
    const janela = window.open(url, '_blank')
    if (janela) janela.opener = null
    setBloqueado(!janela)
    setEnviado(url)
  }

  const erroId = (k: keyof Erros) => (erros[k] ? `${uid}-${k}-erro` : undefined)
  const desc = (...ids: (string | undefined)[]) => ids.filter(Boolean).join(' ') || undefined

  return (
    <section id="agendar" aria-labelledby="t-agendar" className="bg-marinho-2 py-20 text-marfim lg:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-36">
          <p className="text-ouro-claro">Praticidade</p>
          <h2 id="t-agendar" className="mt-3 text-[clamp(2.3rem,4.4vw,3.5rem)] leading-[1.03] tracking-[-0.02em] font-[400]">
            Peça seu horário em poucos <em className="text-ouro-claro">cliques</em>.
          </h2>
          <p className="mt-6 max-w-[28rem] text-marfim/85">
            Escolha o tema, o dia e o horário que preferir. A sua solicitação chega ao Dr. Clayton pelo WhatsApp, e ele confirma a disponibilidade.
          </p>
          <p className="mt-4 max-w-[28rem] text-marfim/70 text-[0.95rem]">
            Os horários são preferências. O escritório confirma o dia e o horário pelo WhatsApp.
          </p>
        </div>

        <div className="rounded-[12px] bg-marfim p-5 text-tinta sm:p-9 lg:col-span-6 lg:col-start-7">
          {enviado ? (
            <div role="status" aria-live="polite">
              <svg aria-hidden="true" viewBox="0 0 88 12" className="h-3 w-[88px]">
                <path d="M1 7 C 20 9, 34 3, 52 5 S 70 8, 78 6" fill="none" stroke="var(--color-ouro-texto)" strokeWidth="1.2" strokeLinecap="round" />
                <circle cx="83" cy="6" r="2.6" fill="var(--color-ouro-texto)" />
              </svg>
              <h3 className="mt-5 text-[1.9rem] leading-tight text-marinho">Pronto!</h3>
              <p className="mt-3 text-tinta-2">
                Abrimos o WhatsApp com sua solicitação. É só enviar a mensagem. O Dr. Clayton confirma a disponibilidade.
              </p>
              {bloqueado && <p className="mt-3 text-tinta-2">Se o WhatsApp não abriu, use o botão abaixo.</p>}
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a href={enviado} target="_blank" rel="noopener noreferrer" className="btn btn-marinho">
                  <IconeWhatsapp className="size-[18px]" />
                  Abrir WhatsApp
                </a>
                <button type="button" className="btn btn-linha-escura" onClick={() => setEnviado(null)}>
                  Fazer outra solicitação
                </button>
              </div>
            </div>
          ) : (
            <form noValidate onSubmit={enviar} aria-describedby={`${uid}-legenda`}>
              <p id={`${uid}-legenda`} className="text-[0.92rem] text-tinta-2">
                Só o nome é obrigatório. Os demais campos podem ficar para a conversa.
              </p>

              <div className="mt-6">
                <label htmlFor={`${uid}-nome`} className="block font-semibold text-marinho">
                  Nome completo <span className="font-normal text-tinta-2">(obrigatório)</span>
                </label>
                <input
                  id={`${uid}-nome`}
                  className="campo mt-2"
                  type="text"
                  autoComplete="name"
                  placeholder="Como devemos te chamar?"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  aria-invalid={!!erros.nome}
                  aria-describedby={erroId('nome')}
                  required
                />
                {erros.nome && <p id={`${uid}-nome-erro`} className="mt-2 text-[0.92rem] text-[#a3341f]">{erros.nome}</p>}
              </div>

              <div className="mt-5">
                <label htmlFor={`${uid}-tema`} className="block font-semibold text-marinho">
                  Tema da conversa{' '}
                  {!CONFIG.agendamento.exigirAtendimento && <span className="font-normal text-tinta-2">(opcional)</span>}
                </label>
                <select
                  id={`${uid}-tema`}
                  className="campo mt-2"
                  value={tema}
                  onChange={(e) => setTema(e.target.value)}
                  aria-invalid={!!erros.tema}
                  aria-describedby={erroId('tema')}
                >
                  <option value="">Escolha um tema</option>
                  {opcoesTema.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
                {erros.tema && <p id={`${uid}-tema-erro`} className="mt-2 text-[0.92rem] text-[#a3341f]">{erros.tema}</p>}
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor={`${uid}-data`} className="block font-semibold text-marinho">
                    Data preferida <span className="font-normal text-tinta-2">(opcional)</span>
                  </label>
                  <input
                    id={`${uid}-data`}
                    className="campo mt-2 num"
                    type="date"
                    min={hoje}
                    value={data}
                    onChange={(e) => aoMudarData(e.target.value)}
                    aria-invalid={!!erros.data}
                    aria-describedby={desc(`${uid}-data-dica`, erroId('data'))}
                  />
                  <p id={`${uid}-data-dica`} className="mt-2 text-[0.85rem] text-tinta-2">Segunda a sexta.</p>
                  {erros.data && <p id={`${uid}-data-erro`} className="mt-1 text-[0.92rem] text-[#a3341f]">{erros.data}</p>}
                </div>
                <div>
                  <label htmlFor={`${uid}-hora`} className="block font-semibold text-marinho">
                    Horário preferido <span className="font-normal text-tinta-2">(opcional)</span>
                  </label>
                  <select
                    id={`${uid}-hora`}
                    className="campo mt-2 num"
                    value={hora}
                    onChange={(e) => setHora(e.target.value)}
                    disabled={!data || !!erros.data || horarios.length === 0}
                    aria-describedby={`${uid}-hora-dica`}
                  >
                    <option value="">Escolha um horário</option>
                    {horarios.map((h) => (
                      <option key={h} value={h}>
                        {h}
                      </option>
                    ))}
                  </select>
                  <p id={`${uid}-hora-dica`} className="mt-2 text-[0.85rem] text-tinta-2">
                    {data && !erros.data ? 'Horários de início, sujeitos a confirmação.' : 'Escolha primeiro a data.'}
                  </p>
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor={`${uid}-obs`} className="block font-semibold text-marinho">
                  Observações <span className="font-normal text-tinta-2">(opcional)</span>
                </label>
                <textarea
                  id={`${uid}-obs`}
                  className="campo mt-2 min-h-[96px] resize-y"
                  maxLength={300}
                  rows={3}
                  placeholder="Se quiser, conte o que você precisa."
                  value={obs}
                  onChange={(e) => setObs(e.target.value)}
                  aria-invalid={!!erros.obs}
                  aria-describedby={desc(`${uid}-obs-dica`, erroId('obs'))}
                />
                <div className="mt-2 flex justify-between gap-4 text-[0.85rem] text-tinta-2">
                  <p id={`${uid}-obs-dica`}>Não é preciso contar o seu caso aqui. Conversamos com calma pelo WhatsApp.</p>
                  <span className="num shrink-0" aria-hidden="true">
                    {obs.length}/300
                  </span>
                </div>
                {erros.obs && <p id={`${uid}-obs-erro`} className="mt-1 text-[0.92rem] text-[#a3341f]">{erros.obs}</p>}
              </div>

              <p className="sr-only" aria-live="assertive">
                {Object.values(erros).filter(Boolean).join(' ')}
              </p>

              <button type="submit" className="btn btn-marinho mt-7 w-full px-4">
                <IconeWhatsapp className="size-[18px]" />
                Enviar solicitação pelo WhatsApp
              </button>
              <p className="mt-4 text-[0.88rem] leading-relaxed text-tinta-2">
                Ao enviar, você abre uma conversa no WhatsApp com o Dr. Clayton. Este site não guarda os dados digitados. Este não é um serviço de urgência.{' '}
                <a href="/privacidade.html" className="link-sublinhado text-marinho">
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
