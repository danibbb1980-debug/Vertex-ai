import { useMemo, useRef, useState, type FormEvent } from 'react'
import { CONFIG } from '../config'
import { IconeWhatsapp } from './Botoes'
import { TituloSecao } from './Titulo'

const pad = (n: number) => String(n).padStart(2, '0')
const isoLocal = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
const paraMin = (hhmm: string) => { const [h, m] = hhmm.split(':').map(Number); return h * 60 + m }
const deMin = (m: number) => `${pad(Math.floor(m / 60))}:${pad(m % 60)}`

/** Blocos de 1 hora que terminam até o fechamento, sem o intervalo de almoço. */
export function gerarHorarios(dataIso: string, agora = new Date()): string[] {
  const { abre, fecha, almoco } = CONFIG.horarios
  const inicio = paraMin(abre)
  const fim = paraMin(fecha)
  const slots: string[] = []
  for (let m = inicio; m + 60 <= fim; m += 60) {
    if (almoco && m < paraMin(almoco.fim) && m + 60 > paraMin(almoco.inicio)) continue
    slots.push(deMin(m))
  }
  if (dataIso && dataIso === isoLocal(agora)) {
    const minAgora = agora.getHours() * 60 + agora.getMinutes()
    return slots.filter((s) => paraMin(s) > minAgora)
  }
  return slots
}

export function diaAtende(dataIso: string) {
  const [a, m, d] = dataIso.split('-').map(Number)
  const dia = new Date(a, m - 1, d).getDay()
  return (CONFIG.horarios.dias as number[]).includes(dia)
}

export function montarMensagem(v: { nome: string; atendimento: string; data: string; horario: string; obs: string }) {
  const data = v.data ? v.data.split('-').reverse().join('/') : 'a combinar'
  return [
    CONFIG.agendamento.mensagemInicial,
    `Nome: ${v.nome.trim()}`,
    `Atendimento: ${v.atendimento || 'a definir'}`,
    `Data preferida: ${data}`,
    `Horário preferido: ${v.horario || 'a combinar'}`,
    `Observações: ${v.obs.trim() || '-'}`,
  ].join('\n')
}

type Erros = Partial<Record<'nome' | 'atendimento' | 'data' | 'obs', string>>

export function Agendar() {
  const hoje = useMemo(() => isoLocal(new Date()), [])
  const limite = useMemo(() => { const d = new Date(); d.setDate(d.getDate() + 120); return isoLocal(d) }, [])
  const opcoes = CONFIG.atendimentos.length
    ? CONFIG.agendamento.opcoesFixas
    : ['Primeira avaliação', 'Ainda não sei, quero conversar']

  const [nome, setNome] = useState('')
  const [atendimento, setAtendimento] = useState('')
  const [data, setData] = useState('')
  const [horario, setHorario] = useState('')
  const [obs, setObs] = useState('')
  const [erros, setErros] = useState<Erros>({})
  const [estado, setEstado] = useState<'ok' | 'enviando' | 'enviado'>('ok')
  const [bloqueado, setBloqueado] = useState(false)
  const [url, setUrl] = useState('')
  const resumoRef = useRef<HTMLDivElement>(null)

  const horarios = useMemo(() => (data && !diaAtende(data) ? [] : gerarHorarios(data)), [data])
  const limiteObs = CONFIG.agendamento.limiteObservacoes

  function validarData(v: string): string | undefined {
    if (!v) return undefined
    if (v < hoje) return 'Escolha uma data a partir de hoje.'
    if (!diaAtende(v)) return 'Dia sem atendimento, escolha outra data.'
    if (gerarHorarios(v).length === 0) return 'Não há mais horários hoje, escolha outra data.'
    return undefined
  }

  function aoMudarData(v: string) {
    setData(v)
    setErros((e) => ({ ...e, data: validarData(v) }))
    if (horario && v && !gerarHorarios(v).includes(horario)) setHorario('')
  }

  function enviar(ev: FormEvent) {
    ev.preventDefault()
    const novos: Erros = {}
    if (nome.trim().length < 2) novos.nome = 'Informe o seu nome.'
    if (CONFIG.agendamento.exigirAtendimento && !atendimento) novos.atendimento = 'Escolha o atendimento desejado.'
    const ed = validarData(data); if (ed) novos.data = ed
    if (obs.length > limiteObs) novos.obs = `Use no máximo ${limiteObs} caracteres.`
    setErros(novos)
    const chaves = Object.keys(novos) as (keyof Erros)[]
    if (chaves.length) {
      document.getElementById(`ag-${chaves[0]}`)?.focus()
      return
    }
    setEstado('enviando')
    const link = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(montarMensagem({ nome, atendimento, data, horario, obs }))}`
    setUrl(link)
    const janela = window.open(link, '_blank')
    if (janela) { try { janela.opener = null } catch { /* sem acesso */ } }
    setBloqueado(!janela)
    setEstado('enviado')
    requestAnimationFrame(() => resumoRef.current?.focus())
  }

  const desc = (campo: keyof Erros, extra?: string) =>
    [erros[campo] ? `ag-${campo}-erro` : '', extra ?? ''].filter(Boolean).join(' ') || undefined

  return (
    <section id="agendar" className="secao secao--agendar" aria-labelledby="h-agendar">
      <div className="envelope agendar">
        <div className="agendar__intro">
          <TituloSecao id="h-agendar" rotulo="Praticidade" linhas={[<>Peça seu horário em poucos <em>cliques</em>.</>]} />
          <p className="paragrafo">
            Escolha o atendimento, o dia e o horário que preferir. Sua solicitação chega à clínica pelo WhatsApp, e a
            clínica confirma a disponibilidade.
          </p>
          <p className="paragrafo paragrafo--suave">
            Data e horário são preferências, sujeitas à confirmação da clínica. Este não é um serviço de urgência.
          </p>
        </div>

        <div className="cartao-form">
          {estado === 'enviado' ? (
            <div ref={resumoRef} tabIndex={-1} className="confirmacao" role="status">
              <p className="confirmacao__t">Pronto! Abrimos o WhatsApp com sua solicitação.</p>
              <p>É só enviar a mensagem. A clínica confirma a disponibilidade.</p>
              {bloqueado && <p className="confirmacao__aviso">O navegador bloqueou a nova aba. Use o botão abaixo.</p>}
              <a className={`botao ${bloqueado ? 'botao--solido' : 'botao--contorno'}`} href={url} target="_blank" rel="noopener noreferrer">
                <IconeWhatsapp /><span>Abrir WhatsApp</span>
              </a>
              <button type="button" className="botao botao--texto" onClick={() => setEstado('ok')}>Editar solicitação</button>
            </div>
          ) : (
            <form noValidate onSubmit={enviar} aria-describedby="ag-privacidade">
              <div className="campo">
                <label htmlFor="ag-nome">Nome completo <span className="campo__obrig">(obrigatório)</span></label>
                <input id="ag-nome" name="nome" type="text" autoComplete="name" required
                  placeholder="Como devemos te chamar?" value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  aria-invalid={!!erros.nome} aria-describedby={desc('nome')} />
                {erros.nome && <p id="ag-nome-erro" className="campo__erro">{erros.nome}</p>}
              </div>

              <div className="campo">
                <label htmlFor="ag-atendimento">
                  Atendimento desejado {!CONFIG.agendamento.exigirAtendimento && <span className="campo__obrig">(opcional)</span>}
                </label>
                <select id="ag-atendimento" value={atendimento} onChange={(e) => setAtendimento(e.target.value)}
                  aria-invalid={!!erros.atendimento} aria-describedby={desc('atendimento')}>
                  <option value="">Escolha o atendimento</option>
                  {opcoes.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
                {erros.atendimento && <p id="ag-atendimento-erro" className="campo__erro">{erros.atendimento}</p>}
              </div>

              <div className="campo-par">
                <div className="campo">
                  <label htmlFor="ag-data">Data preferida <span className="campo__obrig">(opcional)</span></label>
                  <input id="ag-data" type="date" min={hoje} max={limite} value={data}
                    onChange={(e) => aoMudarData(e.target.value)}
                    aria-invalid={!!erros.data} aria-describedby={desc('data', 'ag-data-dica')} />
                  <p id="ag-data-dica" className="campo__dica">Segunda a sexta.</p>
                  {erros.data && <p id="ag-data-erro" className="campo__erro">{erros.data}</p>}
                </div>
                <div className="campo">
                  <label htmlFor="ag-horario">Horário preferido <span className="campo__obrig">(opcional)</span></label>
                  <select id="ag-horario" value={horario} onChange={(e) => setHorario(e.target.value)} disabled={horarios.length === 0}>
                    <option value="">Escolha um horário</option>
                    {horarios.map((h) => <option key={h} value={h}>{h}</option>)}
                  </select>
                </div>
              </div>

              <div className="campo">
                <label htmlFor="ag-obs">Observações <span className="campo__obrig">(opcional)</span></label>
                <textarea id="ag-obs" rows={3} maxLength={limiteObs} value={obs}
                  placeholder="Se quiser, conte o que você precisa."
                  onChange={(e) => setObs(e.target.value)}
                  aria-invalid={!!erros.obs} aria-describedby={desc('obs', 'ag-obs-dica ag-obs-cont')} />
                <div className="campo__rodape">
                  <p id="ag-obs-dica" className="campo__dica">Não é preciso informar dados de saúde aqui. Conversamos com calma pelo WhatsApp.</p>
                  <p id="ag-obs-cont" className="campo__contador" aria-live="polite">{obs.length}/{limiteObs}</p>
                </div>
                {erros.obs && <p id="ag-obs-erro" className="campo__erro">{erros.obs}</p>}
              </div>

              <div className="sr-only" aria-live="assertive">
                {Object.values(erros).filter(Boolean).length > 0 ? 'Há campos para corrigir no formulário.' : ''}
              </div>

              <button type="submit" className="botao botao--solido botao--largo" disabled={estado === 'enviando'}>
                <IconeWhatsapp />
                <span>{estado === 'enviando' ? 'Abrindo o WhatsApp…' : 'Enviar solicitação pelo WhatsApp'}</span>
              </button>
              <p id="ag-privacidade" className="campo__dica campo__dica--centro">
                Ao enviar, você abre uma conversa no WhatsApp com a clínica. Este site não guarda os dados digitados.{' '}
                <a href="/privacidade.html">Privacidade</a>
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
