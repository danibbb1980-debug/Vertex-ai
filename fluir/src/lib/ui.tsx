import { useEffect, useRef, useState, type ReactNode } from 'react'
import { CONFIG, type Foto } from '../config'

export const linkWhatsapp = (mensagem: string = CONFIG.mensagemWhatsapp) =>
  `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(mensagem)}`

/** Observa a entrada na viewport uma única vez. */
export function useVisivel<T extends Element>(margem = '0px 0px -12% 0px') {
  const ref = useRef<T>(null)
  const [visivel, setVisivel] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || visivel) return
    if (!('IntersectionObserver' in window)) { setVisivel(true); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisivel(true); io.disconnect() } }, { rootMargin: margem })
    io.observe(el)
    return () => io.disconnect()
  }, [visivel, margem])
  return [ref, visivel] as const
}

/** Título de seção: linhas reveladas por máscara + arco dourado que se desenha embaixo. */
export function TituloSecao({ linhas, id, tom = 'claro', className = '' }: { linhas: string[]; id: string; tom?: 'claro' | 'escuro'; className?: string }) {
  const [ref, visivel] = useVisivel<HTMLHeadingElement>()
  return (
    <div className={className}>
      <h2 id={id} ref={ref} className={`titulo-secao titulo-anim ${visivel ? 'visivel' : ''} ${tom === 'escuro' ? 'text-marfim' : 'text-tinta'}`}>
        {linhas.map((l) => (
          <span key={l} className="linha"><span>{l}</span></span>
        ))}
      </h2>
      <svg className="arco mt-4 block" width="132" height="14" viewBox="0 0 132 14" aria-hidden="true">
        <path d="M2 11 C 34 1, 98 1, 130 11" pathLength={1} fill="none" stroke={tom === 'escuro' ? '#B8923A' : '#9C7A2C'} strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    </div>
  )
}

export function IconeWhatsapp({ className = 'size-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3.5 20.5l1.3-4.1A8.5 8.5 0 1 1 8 19.4z" />
      <path d="M9 8.6c.2 2.9 3.4 6 6.4 6.4l1-1.3-2-1-1 .8c-1-.4-2.1-1.5-2.6-2.6l.8-1-1-2z" />
    </svg>
  )
}

export function BotaoWhatsapp({ children = 'Agendar pelo WhatsApp', className = 'btn-ouro', mensagem }: { children?: ReactNode; className?: string; mensagem?: string }) {
  return (
    <a className={`btn ${className}`} href={linkWhatsapp(mensagem)} target="_blank" rel="noopener noreferrer">
      <IconeWhatsapp />
      <span>{children}</span>
      <span className="sr-only">(abre o WhatsApp em nova aba)</span>
    </a>
  )
}

export function Imagem({ foto, sizes, className = '', prioridade = false }: { foto: Foto & { srcSet?: string }; sizes: string; className?: string; prioridade?: boolean }) {
  return (
    <img
      src={foto.src}
      srcSet={foto.srcSet}
      sizes={sizes}
      width={foto.largura}
      height={foto.altura}
      alt={foto.alt}
      loading={prioridade ? 'eager' : 'lazy'}
      fetchPriority={prioridade ? 'high' : 'auto'}
      decoding="async"
      className={className}
    />
  )
}
