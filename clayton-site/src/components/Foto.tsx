type Def = { base: string; larguras: number[]; w: number; h: number; alt: string }

type Props = {
  foto?: Def | null
  sizes: string
  className?: string
  imgClassName?: string
  posicao?: string
  prioridade?: boolean
}

/** <picture> com AVIF + WebP, dimensões reais e corte por object-position. Sem foto, não renderiza nada. */
export function Foto({ foto, sizes, className, imgClassName = '', posicao = 'center', prioridade = false }: Props) {
  if (!foto || !foto.base) return null
  const set = (ext: string) => foto.larguras.map((l) => `${foto.base}-${l}.${ext} ${l}w`).join(', ')
  const maior = foto.larguras[foto.larguras.length - 1]
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={set('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={set('webp')} sizes={sizes} />
      <img
        src={`${foto.base}-${maior}.webp`}
        width={foto.w}
        height={foto.h}
        alt={foto.alt}
        loading={prioridade ? 'eager' : 'lazy'}
        decoding={prioridade ? 'sync' : 'async'}
        fetchPriority={prioridade ? 'high' : 'auto'}
        className={`block h-full w-full object-cover ${imgClassName}`}
        style={{ objectPosition: posicao }}
      />
    </picture>
  )
}
