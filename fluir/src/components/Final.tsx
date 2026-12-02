import { CONFIG } from '../config'
import { BotaoWhatsapp, IconeWhatsapp, linkWhatsapp, useVisivel } from '../lib/ui'
import { Marca } from './Topo'

const e = CONFIG.endereco

export function CtaFinal() {
  const [ref, visivel] = useVisivel<HTMLDivElement>()
  return (
    <section aria-labelledby="t-cta" className="escuro relative overflow-hidden bg-carvao py-24 text-marfim md:py-36">
      <div ref={ref} className="relative mx-auto max-w-[78rem] px-4 sm:px-6">
        <div className="relative mx-auto max-w-[46rem] px-2 py-10 text-center sm:px-10 sm:py-16">
          <svg className={`arco pointer-events-none absolute inset-0 h-full w-full ${visivel ? 'visivel' : ''}`} viewBox="0 0 600 300" preserveAspectRatio="none" aria-hidden="true" fill="none">
            <path d="M300 8 C 470 8 592 70 592 150 C 592 230 470 292 300 292 C 130 292 8 230 8 150 C 8 70 130 8 300 8 Z" transform="rotate(-5 300 150)" stroke="#B8923A" strokeWidth="1.2" pathLength={1} vectorEffect="non-scaling-stroke" />
          </svg>
          <h2 id="t-cta" className="relative text-[clamp(2.4rem,1.6rem+3.6vw,4.5rem)] leading-[1.02] tracking-[-.012em]">O primeiro passo é uma conversa.</h2>
          <div className="relative mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <BotaoWhatsapp />
            <a className="btn btn-fio-claro" href={CONFIG.instagram.url} target="_blank" rel="noopener noreferrer">
              Ver no Instagram<span className="sr-only"> (abre em nova aba)</span>
            </a>
          </div>
          {CONFIG.secoes.agendar && (
            <p className="relative mt-8 text-[#B9B2A5]">Prefere escolher dia e horário? <a className="link" href="#agendar">Solicitar agendamento</a></p>
          )}
        </div>
      </div>
    </section>
  )
}

export function Rodape() {
  return (
    <footer className="escuro bg-carvao-2 pb-28 pt-16 text-[#CFC8BB] lg:pb-16">
      <div className="mx-auto grid max-w-[78rem] gap-10 px-4 sm:px-6 md:grid-cols-12">
        <div className="md:col-span-4"><Marca tamanho="md" /></div>
        <div className="text-[.9375rem] md:col-span-4">
          <p>{e.rua}, {e.complemento}<br />{e.edificio}<br />{e.bairro}, {e.cidade} - {e.uf}, {e.cep}</p>
        </div>
        <ul className="space-y-2 text-[.9375rem] md:col-span-4">
          <li><a className="link" href={linkWhatsapp()} target="_blank" rel="noopener noreferrer">WhatsApp {CONFIG.whatsappExibicao}</a></li>
          <li><a className="link" href={CONFIG.instagram.url} target="_blank" rel="noopener noreferrer">Instagram {CONFIG.instagram.usuario}</a></li>
          <li><a className="link" href={e.maps} target="_blank" rel="noopener noreferrer">Como chegar</a></li>
          <li><a className="link" href="/privacidade.html">Privacidade</a></li>
        </ul>
        <p className="border-t border-white/10 pt-6 text-[.8125rem] leading-relaxed text-[#A39C90] md:col-span-12">
          Conteúdo informativo, sem finalidade de diagnóstico. A indicação de cada atendimento depende de avaliação profissional.
          <br />© {new Date().getFullYear()} {CONFIG.marca}
        </p>
      </div>
    </footer>
  )
}

/** Desktop: botão flutuante discreto. Celular: barra fixa (o rodapé reserva espaço para ela). */
export function WhatsappFixo() {
  return (
    <>
      <a href={linkWhatsapp()} target="_blank" rel="noopener noreferrer" aria-label="Agendar pelo WhatsApp (abre em nova aba)"
        className="fixed bottom-6 right-6 z-30 hidden size-14 items-center justify-center rounded-full bg-verde text-white shadow-[0_6px_20px_rgba(20,25,28,.25)] hover:bg-verde-escuro lg:flex">
        <IconeWhatsapp className="size-6" />
      </a>
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-white/10 bg-carvao/95 px-4 py-2.5 backdrop-blur-sm lg:hidden" style={{ paddingBottom: 'max(.625rem, env(safe-area-inset-bottom))' }}>
        <BotaoWhatsapp className="btn-ouro w-full" />
      </div>
    </>
  )
}
