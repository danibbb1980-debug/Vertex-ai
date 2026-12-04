import { CONFIG, linkWhatsapp } from '../config'
import { NomeComFio } from './Fio'
import { Foto } from './Foto'
import { IconeWhatsapp } from './Icones'

export function Hero() {
  const p = CONFIG.profissional
  const wa = linkWhatsapp()
  const temFoto = !!p.fotos.hero?.base
  const linhaTitulo = [p.titulo, p.oab].filter(Boolean).join(', ')
  return (
    <section id="inicio" className="relative overflow-hidden bg-marinho text-marfim pt-[calc(104px+1.5rem)] lg:pt-[calc(104px+3rem)] pb-16 lg:pb-24">
      <div className={`wrap grid gap-10 lg:gap-12 ${temFoto ? 'lg:grid-cols-12 lg:items-center' : ''}`}>
        {temFoto && (
          <div className="lg:col-span-5 lg:col-start-8 lg:row-start-1">
            <div className="moldura aspect-[5/4] sm:aspect-[16/10] lg:aspect-[1/1.02] bg-marinho-2">
              <Foto
                foto={p.fotos.hero}
                sizes="(min-width: 1024px) 40vw, 100vw"
                posicao="40% 38%"
                prioridade
              />
            </div>
          </div>
        )}
        <div className="lg:col-span-7 lg:row-start-1">
          <p className="rotulo text-ouro-claro/90 text-[0.7rem] sm:text-[0.75rem]">
            Advocacia, Família e Sucessões
            <span className="block mt-1.5 text-marfim/70 tracking-[0.18em]">Eldorado, Contagem - MG</span>
          </p>
          <h1 className="mt-7 text-[clamp(3.6rem,10.5vw,8.6rem)] leading-[0.9] tracking-[-0.035em] font-[380] text-marfim">
            <NomeComFio nome={p.nome} />
          </h1>
          {linhaTitulo && <p className="mt-3 font-serif text-[1.35rem] sm:text-[1.6rem] italic text-ouro-claro">{linhaTitulo}</p>}
          <p className="mt-6 max-w-[34rem] text-[1.08rem] leading-relaxed text-marfim/85">
            Atendimento individual em Direito de Família e Sucessões, em Contagem. Agende uma conversa pelo WhatsApp.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {wa && (
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-ouro">
                <IconeWhatsapp className="size-[18px]" />
                Agendar conversa pelo WhatsApp
              </a>
            )}
            {CONFIG.secoes.atuacao && (
              <a href="#atuacao" className="btn btn-linha-clara">
                Conhecer a atuação
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
