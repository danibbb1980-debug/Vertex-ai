import { useEffect, useRef, useState, type ReactNode } from 'react'
import { TracoS } from './Marca'

/** Marca o elemento como visível uma única vez (para as revelações de título). */
export function useVisivelUmaVez<T extends Element>() {
  const ref = useRef<T>(null)
  const [visivel, setVisivel] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) {
      setVisivel(true)
      return
    }
    const io = new IntersectionObserver(
      (entradas) => {
        if (entradas.some((e) => e.isIntersecting)) {
          setVisivel(true)
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -12% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return { ref, visivel }
}

type TituloProps = {
  id: string
  rotulo?: string
  linhas: ReactNode[]
  claro?: boolean
  className?: string
}

/** Título de seção: revelação por linha (máscara) + traço em S que se desenha. */
export function TituloSecao({ id, rotulo, linhas, claro, className = '' }: TituloProps) {
  const { ref, visivel } = useVisivelUmaVez<HTMLDivElement>()
  return (
    <div ref={ref} className={`titulo ${visivel ? 'is-in' : ''} ${claro ? 'titulo--claro' : ''} ${className}`}>
      {rotulo && <p className="rotulo">{rotulo}</p>}
      <h2 id={id} className="titulo__h2">
        {linhas.map((l, i) => (
          <span className="mascara" key={i}>
            <span className="mascara__linha" style={{ transitionDelay: `${i * 90}ms` }}>
              {l}
            </span>
          </span>
        ))}
      </h2>
      <TracoS />
    </div>
  )
}
