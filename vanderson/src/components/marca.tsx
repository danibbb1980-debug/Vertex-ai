import { useId } from 'react';
import { nome, subtitulo } from '../brand/wordmark';

type Tom = 'cor' | 'claro';

/** Monograma V + L com a fita métrica. "cor" para fundo claro; "claro" (um tom) para fundo escuro. */
export function Monograma({ tom = 'cor', className = '', titulo }: { tom?: Tom; className?: string; titulo?: string }) {
  const id = useId().replace(/:/g, '');
  const ouro = tom === 'cor' ? `url(#v${id})` : 'currentColor';
  const fita = tom === 'cor' ? `url(#t${id})` : 'currentColor';
  const sombra = tom === 'cor' ? '#9C6C2A' : 'currentColor';
  const azul = tom === 'cor' ? '#6B9DB3' : 'currentColor';
  const marca = tom === 'cor' ? '#FFF6E2' : 'var(--fundo-marca, #1F3A47)';
  return (
    <svg viewBox="0 0 420 350" className={className} role={titulo ? 'img' : undefined} aria-hidden={titulo ? undefined : true} aria-label={titulo}>
      {tom === 'cor' && (
        <defs>
          <linearGradient id={`v${id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#A06F2C" /><stop offset=".5" stopColor="#F6DA9E" /><stop offset="1" stopColor="#C79A52" />
          </linearGradient>
          <linearGradient id={`t${id}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#A3742F" /><stop offset=".55" stopColor="#E6C27F" /><stop offset="1" stopColor="#B6853D" />
          </linearGradient>
        </defs>
      )}
      <path fill={ouro} d="M16 52 C12 30 30 10 52 10 C72 10 86 24 94 46 C114 104 132 206 148 296 C148 302 142 304 140 298 C124 210 104 120 80 52 C74 34 64 24 52 24 C38 24 28 36 24 54 C22 60 17 58 16 52 Z" />
      <path fill={tom === 'cor' ? '#B07D36' : 'currentColor'} d="M230 134 C238 128 244 136 240 144 L184 238 C179 245 168 240 172 232 Z" />
      <g opacity={tom === 'cor' ? 1 : 0.92}>
        <path fill={fita} d="M190 225 H312 V259 H190 Z" />
        <path fill={sombra} opacity={tom === 'cor' ? 1 : 0.6} d="M312 259 H294 L214 292 H236 Z" />
        <path fill={fita} d="M198 294 L334 290 L332 328 L212 334 Z" />
      </g>
      <g stroke={marca} strokeWidth="2" strokeLinecap="round">
        <path d="M198 227v11M206 227v6M214 227v6M222 227v11M230 227v6M238 227v6M246 227v11M254 227v6M262 227v6M270 227v11M278 227v6M286 227v6M294 227v11M302 227v6" />
        <path d="M214 296v11M222 296v6M230 296v6M238 296v11M246 296v6M254 296v6M262 295v11M270 295v6M278 295v6M286 294v11M294 294v6M302 293v6M310 293v11M318 292v6M326 292v6" />
      </g>
      <g fill="none" stroke={azul} strokeLinecap="round" strokeLinejoin="round">
        <path strokeWidth="3.5" d="M209 197 C232 168 268 130 288 108 C298 94 296 76 282 76 C254 80 214 130 188 180 C168 220 160 262 182 282 C206 300 262 290 300 274 C340 258 372 236 398 214 C402 211 405 208 406 205 C400 222 396 244 382 262 C376 250 384 234 394 222" />
        <path strokeWidth="10" d="M286 80 C258 80 216 128 190 178 C172 214 164 248 172 270" />
        <path strokeWidth="6" d="M292 84 C298 94 296 100 290 106" />
      </g>
    </svg>
  );
}

/** Logo completo: monograma, nome em script (em curvas) e subtítulo. */
export function LogoCompleto({ tom = 'cor', className = '' }: { tom?: Tom; className?: string }) {
  const W = 699, H = 450, mw = 300, mh = 250;
  const azul = tom === 'cor' ? '#6B9DB3' : 'currentColor';
  const ouro = tom === 'cor' ? '#A57A3A' : 'currentColor';
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={className} role="img" aria-label="Vanderson Lopes, nutricionista clínico e esportivo">
      <svg x={(W - mw) / 2} y={0} width={mw} height={mh} viewBox="0 0 420 350" overflow="visible">
        <Monograma tom={tom} />
      </svg>
      <path fill={azul} transform={`translate(${(W - nome.width) / 2} 360)`} d={nome.d} />
      <path fill={ouro} transform={`translate(${(W - subtitulo.width) / 2} 422)`} d={subtitulo.d} />
    </svg>
  );
}
