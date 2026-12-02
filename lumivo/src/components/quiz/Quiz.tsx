import { useCallback, useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from 'react'
import { AnimatePresence, m } from 'motion/react'
import { config } from '../../config'
import { MarcaLumivo } from '../Logo'
import { Seta } from '../Seta'
import { useFocoPreso } from '../useFocoPreso'
import { travarRolagem } from '../../motion/useLenis'
import { useReducedMotion } from '../../motion/useReducedMotion'
import { dur, ease, stagger } from '../../motion/tokens'
import {
  areaFinal,
  formatarWhatsapp,
  instagramValido,
  linkWhatsapp,
  mapsValido,
  normalizarInstagram,
  respostasVazias,
  whatsappValido,
  type Respostas,
} from './mensagem'
import { novoIdLead, registrarLead } from './lead'
import { rastrear } from '../../analytics/pixel'

const TOTAL = 4
const RESUMO = 4
const SUCESSO = 5

type Erros = Partial<Record<keyof Respostas, string>>

const sacode = { x: [0, -6, 6, -6, 6, -3, 0], transition: { duration: 0.3 } }
const TREMOR = { t0: sacode, t1: sacode, parado: { x: 0 } }

const TITULOS = ['Seu nome e o do seu negócio', 'Seu WhatsApp e onde te encontrar', 'Qual a sua área?', 'Você já tem site?']

function Campo({ id, rotulo, erro, ajuda, tremer, children }: { id: string; rotulo: string; erro?: string; ajuda?: ReactNode; tremer: number; children: ReactNode }) {
  return (
    <m.div className={`campo ${erro ? 'campo--erro' : ''}`} variants={TREMOR} animate={erro ? `t${tremer % 2}` : 'parado'}>
      <label className="rotulo" htmlFor={id}>{rotulo}</label>
      {children}
      {ajuda && !erro && <p className="campo__ajuda" id={`${id}-ajuda`}>{ajuda}</p>}
      {erro && <p className="campo__erro" id={`${id}-erro`} role="alert">{erro}</p>}
    </m.div>
  )
}

function Opcoes({ nome, opcoes, valor, onEscolher }: { nome: string; opcoes: string[]; valor: string; onEscolher: (v: string) => void }) {
  const [escolhida, setEscolhida] = useState<string | null>(null)
  return (
    <div className="opcoes" role="radiogroup" aria-label={nome}>
      {opcoes.map((o, i) => {
        const marcada = (escolhida ?? valor) === o
        return (
          <m.button
            type="button"
            key={o}
            role="radio"
            aria-checked={marcada}
            className={`opcao ${marcada ? 'opcao--marcada' : ''}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0, scale: escolhida === o ? 1.01 : 1 }}
            transition={{ delay: escolhida ? 0 : i * stagger.opcoes, duration: escolhida === o ? 0.3 : dur.curta }}
            // avança ao fim da animação de seleção (0,3 s), sem setTimeout
            onAnimationComplete={() => {
              if (escolhida === o) {
                setEscolhida(null)
                onEscolher(o)
              }
            }}
            onClick={() => setEscolhida(o)}
          >
            <span className="opcao__marca" aria-hidden="true" />
            {o}
          </m.button>
        )
      })}
    </div>
  )
}

export default function Quiz({ onFechar }: { onFechar: () => void }) {
  const [passo, setPasso] = useState(0)
  const [direcao, setDirecao] = useState(1)
  const [r, setR] = useState<Respostas>(respostasVazias)
  const [erros, setErros] = useState<Erros>({})
  const [tremer, setTremer] = useState(0)
  const [abrindo, setAbrindo] = useState(false)
  const [honeypot, setHoneypot] = useState('')
  const reduzido = useReducedMotion()
  const [flash, setFlash] = useState(true)
  const painelRef = useRef<HTMLDivElement>(null)
  const raizRef = useRef<HTMLDivElement>(null)
  const corpoRef = useRef<HTMLDivElement>(null)
  const leadId = useRef(novoIdLead())
  const uid = useId()

  useEffect(() => {
    travarRolagem(true)
    return () => travarRolagem(false)
  }, [])

  useFocoPreso(raizRef, true, onFechar)

  // Teclado virtual: o painel acompanha a área visível (visualViewport) e o campo focado fica no centro.
  useEffect(() => {
    const vv = window.visualViewport
    const raiz = raizRef.current
    if (!vv || !raiz) return
    const atualizar = () => {
      raiz.style.setProperty('--vvh', `${vv.height}px`)
      raiz.style.setProperty('--vvt', `${vv.offsetTop}px`)
      const ativo = document.activeElement
      if (ativo instanceof HTMLInputElement && raiz.contains(ativo)) ativo.scrollIntoView({ block: 'center' })
    }
    atualizar()
    vv.addEventListener('resize', atualizar)
    vv.addEventListener('scroll', atualizar)
    return () => {
      vv.removeEventListener('resize', atualizar)
      vv.removeEventListener('scroll', atualizar)
    }
  }, [])

  // Foco no primeiro campo de cada etapa.
  useEffect(() => {
    if (flash && !reduzido) return
    const el = corpoRef.current?.querySelector<HTMLElement>('input:not(.hp), .opcao, .resumo__enviar, .sucesso a')
    el?.focus({ preventScroll: true })
  }, [passo, flash, reduzido])

  // Mobile: quando o app do WhatsApp assume a tela, a página fica oculta; ao voltar, mostra o agradecimento.
  useEffect(() => {
    if (!abrindo) return
    const aoOcultar = () => {
      if (document.visibilityState === 'hidden') {
        setDirecao(1)
        setPasso(SUCESSO)
        setAbrindo(false)
      }
    }
    document.addEventListener('visibilitychange', aoOcultar)
    // se o app não abrir (sem WhatsApp instalado), mostra a tela com o botão de novo
    const reserva = window.setTimeout(() => {
      setDirecao(1)
      setPasso(SUCESSO)
      setAbrindo(false)
    }, 2500)
    return () => {
      document.removeEventListener('visibilitychange', aoOcultar)
      window.clearTimeout(reserva)
    }
  }, [abrindo])

  const set = (k: keyof Respostas, v: string) => {
    setR((a) => ({ ...a, [k]: v }))
    if (erros[k]) setErros((e) => ({ ...e, [k]: undefined }))
  }

  const ir = useCallback(
    (novo: number) => {
      setDirecao(novo > passo ? 1 : -1)
      setErros({})
      setPasso(novo)
    },
    [passo],
  )

  const validar = (): Erros => {
    const e: Erros = {}
    if (passo === 0) {
      if (!r.nome.trim()) e.nome = 'Escreva seu nome.'
      if (!r.negocio.trim()) e.negocio = 'Escreva o nome do seu negócio.'
    }
    if (passo === 1) {
      if (!whatsappValido(r.whatsapp)) e.whatsapp = 'Use DDD + número, ex.: (35) 99999-9999.'
      if (!instagramValido(r.instagram)) e.instagram = 'Sem espaços. Só letras, números, ponto e _.'
      if (!mapsValido(r.maps)) e.maps = 'Cole o link completo, começando com http.'
    }
    if (passo === 2 && r.area === config.quiz.areaOutra && !r.areaOutra.trim()) e.areaOutra = 'Escreva a sua área.'
    return e
  }

  const avancar = (ev?: FormEvent) => {
    ev?.preventDefault()
    const e = validar()
    if (Object.keys(e).length) {
      setErros(e)
      setTremer((t) => t + 1)
      document.getElementById(`${uid}-${Object.keys(e)[0]}`)?.focus()
      return
    }
    if (passo === 1) registrarLead(leadId.current, 'contato', r, honeypot)
    if (passo === 2) registrarLead(leadId.current, 'area', r, honeypot)
    ir(passo + 1)
  }

  /** Enter/"Próximo" do teclado: vai ao próximo campo; no último, envia a etapa. */
  const aoTeclar = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== 'Enter') return
    const campos = Array.from(e.currentTarget.form?.querySelectorAll<HTMLInputElement>('input:not(.hp)') ?? [])
    const i = campos.indexOf(e.currentTarget)
    if (i > -1 && i < campos.length - 1) {
      e.preventDefault()
      campos[i + 1].focus()
    }
  }

  const input = (k: keyof Respostas, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <input
      id={`${uid}-${k}`}
      name={k}
      className="campo__input"
      value={r[k]}
      onChange={(e) => set(k, k === 'whatsapp' ? formatarWhatsapp(e.target.value) : e.target.value)}
      onFocus={(e) => e.currentTarget.scrollIntoView({ block: 'center', behavior: reduzido ? 'auto' : 'smooth' })}
      onKeyDown={aoTeclar}
      aria-invalid={!!erros[k]}
      aria-describedby={erros[k] ? `${uid}-${k}-erro` : props['aria-describedby']}
      {...props}
    />
  )

  const enviar = () => {
    if (abrindo) return
    // Lead no Pixel só depois que o servidor confirmou a gravação (sem dados pessoais)
    registrarLead(leadId.current, 'enviado', r, honeypot).then((ok) => {
      if (ok) rastrear('Lead')
    })
    const url = linkWhatsapp(r)
    if (window.matchMedia('(pointer: coarse)').matches) {
      // celular: navega na mesma aba (sem abrir aba em branco) e o sistema passa para o app
      setAbrindo(true)
      window.location.href = url
    } else {
      window.open(url, '_blank', 'noopener,noreferrer')
      ir(SUCESSO)
    }
  }

  const aviso = (
    <>
      Usamos seus dados só para montar e enviar o seu rascunho e falar com você pelo WhatsApp.{' '}
      <a href="/privacidade/" target="_blank" rel="noopener">Privacidade</a>
    </>
  )

  const resumo: [string, string][] = (
    [
      ['Nome', r.nome],
      ['Negócio', r.negocio],
      ['WhatsApp', r.whatsapp],
      ['Instagram', normalizarInstagram(r.instagram)],
      ['Cidade', r.cidade],
      ['Google Maps', r.maps],
      ['Área', r.area ? areaFinal(r) : ''],
      ['Site atual', r.temSite],
    ] as [string, string][]
  ).filter(([, v]) => v.trim())

  const variantes = {
    entra: (d: number) => ({ opacity: 0, x: reduzido ? 0 : 24 * d }),
    centro: { opacity: 1, x: 0, transition: { duration: reduzido ? 0.15 : 0.35, ease: ease.outExpo } },
    sai: (d: number) => ({ opacity: 0, x: reduzido ? 0 : -24 * d, transition: { duration: reduzido ? 0.15 : 0.2 } }),
  }

  const continuar = (
    <button type="submit" className="botao botao--primario quiz__continuar">
      Continuar
      <Seta className="botao__seta" />
    </button>
  )
  const voltar = passo > 0 && (
    <button type="button" className="botao botao--contorno" onClick={() => ir(passo - 1)}>
      Voltar
    </button>
  )

  let conteudo: ReactNode
  if (passo < TOTAL) {
    const outra = passo === 2 && r.area === config.quiz.areaOutra
    conteudo = (
      <form onSubmit={avancar} noValidate className="quiz__form" autoComplete="on">
        <fieldset>
          <legend className="quiz__pergunta">{TITULOS[passo]}</legend>
          {passo === 0 && (
            <>
              <Campo id={`${uid}-nome`} rotulo="Seu nome" erro={erros.nome} tremer={tremer}>
                {input('nome', { autoComplete: 'name', autoCapitalize: 'words', enterKeyHint: 'next' })}
              </Campo>
              <Campo id={`${uid}-negocio`} rotulo="Nome do negócio" erro={erros.negocio} tremer={tremer}>
                {input('negocio', { autoComplete: 'off', autoCapitalize: 'words', enterKeyHint: 'go' })}
              </Campo>
            </>
          )}
          {passo === 1 && (
            <>
              <Campo id={`${uid}-whatsapp`} rotulo="WhatsApp com DDD" erro={erros.whatsapp} ajuda={aviso} tremer={tremer}>
                {input('whatsapp', {
                  type: 'tel',
                  inputMode: 'tel',
                  autoComplete: 'tel-national',
                  placeholder: '(35) 99999-9999',
                  enterKeyHint: 'next',
                  'aria-describedby': `${uid}-whatsapp-ajuda`,
                })}
              </Campo>
              <Campo id={`${uid}-instagram`} rotulo="Instagram (opcional)" erro={erros.instagram} tremer={tremer}>
                {input('instagram', { autoComplete: 'off', autoCapitalize: 'none', autoCorrect: 'off', spellCheck: false, placeholder: '@seunegocio', enterKeyHint: 'next' })}
              </Campo>
              <Campo id={`${uid}-cidade`} rotulo="Cidade (opcional)" erro={erros.cidade} tremer={tremer}>
                {input('cidade', { autoComplete: 'off', autoCapitalize: 'words', enterKeyHint: 'next' })}
              </Campo>
              <Campo
                id={`${uid}-maps`}
                rotulo="Link do Google Maps (opcional)"
                erro={erros.maps}
                ajuda="Se tiver, cole o link do Google Maps. Ajuda a montar o rascunho."
                tremer={tremer}
              >
                {input('maps', {
                  type: 'url',
                  inputMode: 'url',
                  autoComplete: 'off',
                  autoCapitalize: 'none',
                  autoCorrect: 'off',
                  spellCheck: false,
                  placeholder: 'https://maps.app.goo.gl/...',
                  enterKeyHint: 'go',
                  'aria-describedby': `${uid}-maps-ajuda`,
                })}
              </Campo>
              {/* honeypot: invisível para pessoas */}
              <input className="hp" tabIndex={-1} aria-hidden="true" autoComplete="off" name="hp_confirmar" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
            </>
          )}
          {passo === 2 && (
            <>
              <Opcoes
                nome={TITULOS[2]}
                opcoes={config.quiz.areas}
                valor={r.area}
                onEscolher={(v) => {
                  set('area', v)
                  if (v !== config.quiz.areaOutra) {
                    registrarLead(leadId.current, 'area', { ...r, area: v }, honeypot)
                    ir(3)
                  }
                }}
              />
              {outra && (
                <div className="quiz__outra">
                  <Campo id={`${uid}-areaOutra`} rotulo="Qual?" erro={erros.areaOutra} tremer={tremer}>
                    {input('areaOutra', { autoComplete: 'off', maxLength: 80, enterKeyHint: 'go', autoFocus: true })}
                  </Campo>
                </div>
              )}
            </>
          )}
          {passo === 3 && (
            <Opcoes
              nome={TITULOS[3]}
              opcoes={config.quiz.temSite}
              valor={r.temSite}
              onEscolher={(v) => {
                set('temSite', v)
                registrarLead(leadId.current, 'tem_site', { ...r, temSite: v }, honeypot)
                ir(RESUMO)
              }}
            />
          )}
        </fieldset>
        <div className="quiz__acoes quiz__acoes--fixo">
          {voltar}
          {(passo < 2 || outra) && continuar}
          {passo === 2 && !outra && r.area && (
            <button type="button" className="botao botao--primario quiz__continuar" onClick={() => ir(3)}>
              Continuar
              <Seta className="botao__seta" />
            </button>
          )}
          {passo === 3 && r.temSite && (
            <button type="button" className="botao botao--primario quiz__continuar" onClick={() => ir(RESUMO)}>
              Continuar
              <Seta className="botao__seta" />
            </button>
          )}
        </div>
      </form>
    )
  } else if (passo === RESUMO) {
    conteudo = (
      <div className="resumo">
        <h2 className="quiz__pergunta">Confira e envie</h2>
        <dl className="resumo__tabela">
          {resumo.map(([k, v], i) => (
            <m.div key={k} className="resumo__linha" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </m.div>
          ))}
        </dl>
        <button type="button" className="botao botao--primario botao--largo resumo__enviar" onClick={enviar} aria-busy={abrindo} aria-live="polite">
          {abrindo ? 'Abrindo o WhatsApp...' : 'Enviar pelo WhatsApp'}
          {!abrindo && <Seta className="botao__seta" />}
        </button>
        <p className="quiz__nota">{aviso}</p>
        <div className="quiz__acoes">
          <button type="button" className="botao botao--contorno" onClick={() => ir(RESUMO - 1)}>
            Voltar
          </button>
          <button type="button" className="link-secundario" onClick={() => ir(0)}>
            Refazer
          </button>
        </div>
      </div>
    )
  } else {
    conteudo = (
      <div className="sucesso">
        <div className="tracejado" aria-hidden="true">
          {Array.from({ length: 18 }, (_, i) => (
            <m.i key={i} initial={{ opacity: 0.15 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }} />
          ))}
        </div>
        <m.h2 className="quiz__pergunta" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: dur.media, ease: ease.outExpo }}>
          Obrigado, {r.nome.trim().split(' ')[0]}!
        </m.h2>
        <m.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: dur.media, ease: ease.outExpo }}>
          <p className="quiz__texto">
            Já recebi suas respostas. Vou te chamar no WhatsApp para pedir logo, Instagram e Google Maps e montar seu rascunho.
          </p>
          <p className="quiz__nota">Se o WhatsApp não abriu, toque no botão abaixo e envie a mensagem que já vem escrita.</p>
          <a className="botao botao--primario botao--largo" href={linkWhatsapp(r)}>
            Abrir no WhatsApp
            <Seta className="botao__seta" />
          </a>
          <button type="button" className="link-secundario sucesso__fechar" onClick={onFechar}>
            Voltar ao site
          </button>
        </m.div>
      </div>
    )
  }

  const etapaAnunciada = passo < TOTAL ? `Pergunta ${passo + 1} de ${TOTAL}` : passo === RESUMO ? 'Resumo' : 'Enviado'

  return (
    <div className="quiz" role="dialog" aria-modal="true" aria-labelledby={`${uid}-titulo`} ref={raizRef}>
      <m.div
        ref={painelRef}
        className="quiz__painel"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: reduzido ? 0 : 0.45, duration: dur.curta }}
      >
        <div className="quiz__topo">
          <p id={`${uid}-titulo`} className="rotulo" aria-live="polite">{etapaAnunciada}</p>
          <button type="button" className="quiz__fechar" onClick={onFechar} aria-label="Fechar formulário">
            <span />
            <span />
          </button>
        </div>
        <div className="quiz__progresso" aria-hidden="true">
          {Array.from({ length: TOTAL + 1 }, (_, i) => (
            <span key={i} className="quiz__seg">
              <m.span
                className="quiz__seg-fill"
                initial={false}
                animate={{ scaleX: passo > i || passo === SUCESSO ? 1 : passo === i ? 0.35 : 0 }}
                transition={{ duration: 0.4, ease: ease.outExpo }}
              />
            </span>
          ))}
        </div>
        <div className="quiz__corpo" ref={corpoRef}>
          <AnimatePresence mode="wait" custom={direcao} initial={false}>
            <m.div key={passo} custom={direcao} variants={variantes} initial="entra" animate="centro" exit="sai">
              {conteudo}
            </m.div>
          </AnimatePresence>
        </div>
      </m.div>
      {flash && !reduzido && (
        <m.div
          className="quiz__flash"
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 1, 0] }}
          transition={{ duration: 0.75, times: [0, 0.2, 0.6, 1], ease: 'linear' }}
          onAnimationComplete={() => setFlash(false)}
        >
          <MarcaLumivo className="quiz__flash-marca" />
        </m.div>
      )}
    </div>
  )
}
