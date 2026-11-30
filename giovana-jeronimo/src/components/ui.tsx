import { m, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';
import mark from '../brand/mark.json';
import { waLink } from '../config';

const CORES: Record<string, string> = {
  lavanda: '#8B90D6',
  rosa: '#C98FB0',
  creme: '#F6F1EA',
  cacau: '#4A362E',
};

type Part = { d?: string; stroke?: string; fill?: string; width?: number; cx?: number; cy?: number; r?: number };

/** Símbolo da marca (figura no círculo aberto com folha), recriado em vetor a partir da logo original. */
export function Marca({ className = '', fundo = 'creme' }: { className?: string; fundo?: 'creme' | 'cacau' }) {
  const cores: Record<string, string> = { ...CORES, creme: fundo === 'cacau' ? CORES.cacau : CORES.creme };
  return (
    <svg viewBox={mark.viewBox} className={className} aria-hidden="true" focusable="false">
      {(mark.parts as Part[]).map((p, i) =>
        p.cx != null ? (
          <circle key={i} cx={p.cx} cy={p.cy} r={p.r} fill={cores[p.fill!]} />
        ) : p.fill ? (
          <path key={i} d={p.d} fill={cores[p.fill]} />
        ) : (
          <path key={i} d={p.d} fill="none" stroke={cores[p.stroke!]} strokeWidth={p.width} strokeLinecap="round" strokeLinejoin="round" />
        ),
      )}
    </svg>
  );
}

/** Pequeno arco de porta que se desenha sob o título (mecanismo recorrente b). */
export function ArcoTitulo({ claro = false }: { claro?: boolean }) {
  const reduz = useReducedMotion();
  return (
    <svg viewBox="0 0 44 30" className="mt-5 h-[22px] w-[32px]" aria-hidden="true">
      <m.path
        d="M 3 29 L 3 22 A 19 19 0 0 1 41 22 L 41 29"
        fill="none"
        stroke={claro ? '#C98FB0' : '#C98FB0'}
        strokeWidth={1.6}
        strokeLinecap="round"
        initial={reduz ? false : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, margin: '0px 0px -15% 0px' }}
        transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1], delay: 0.35 }}
      />
      <m.circle
        cx="22"
        cy="20"
        r="2.2"
        fill="#8B90D6"
        initial={reduz ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '0px 0px -15% 0px' }}
        transition={{ duration: 0.4, delay: 1.2 }}
      />
    </svg>
  );
}

/** Revelação por máscara, linha a linha (mecanismo recorrente a). */
export function Linhas({ linhas, atraso = 0, noMount = false }: { linhas: ReactNode[]; atraso?: number; noMount?: boolean }) {
  const reduz = useReducedMotion();
  // O gatilho fica no contêiner (sempre visível); as linhas herdam por variants.
  const gatilho = noMount
    ? { animate: 'show' }
    : { whileInView: 'show', viewport: { once: true, margin: '0px 0px -12% 0px' } };
  return (
    <m.span className="block" initial={reduz ? false : 'hidden'} {...gatilho}>
      {linhas.map((l, i) => (
        <span key={i} className="block overflow-hidden pb-[0.14em] -mb-[0.14em]">
          <m.span
            className="block will-change-transform"
            variants={{
              hidden: { y: '108%' },
              show: { y: '0%', transition: { duration: 0.95, ease: [0.22, 1, 0.36, 1], delay: atraso + i * 0.11 } },
            }}
          >
            {l}
            {i < linhas.length - 1 ? ' ' : ''}
          </m.span>
        </span>
      ))}
    </m.span>
  );
}

export function TituloSecao({
  id,
  rotulo,
  linhas,
  claro = false,
  className = '',
}: {
  id: string;
  rotulo?: string;
  linhas: ReactNode[];
  claro?: boolean;
  className?: string;
}) {
  return (
    <div className={className}>
      {rotulo && <p className={`rotulo mb-5 ${claro ? 'text-rosa' : 'text-rosa-escuro'}`}>{rotulo}</p>}
      <h2 id={id} className={`text-[2.35rem] leading-[1.02] font-[420] sm:text-5xl lg:text-[3.6rem] ${claro ? 'text-creme' : 'text-cacau'}`}>
        <Linhas linhas={linhas} />
      </h2>
      <ArcoTitulo claro={claro} />
    </div>
  );
}

export function IconeWhatsApp({ className = 'h-[18px] w-[18px]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
      <path d="M3.5 20.5l1.3-4.1A8.5 8.5 0 1 1 8 19.5z" />
      <path d="M9 8.6c.2-.5.5-.6.8-.6h.5c.2 0 .4.1.5.4l.7 1.6c.1.3 0 .5-.1.7l-.5.6c.6 1.2 1.6 2.1 2.8 2.7l.6-.6c.2-.2.4-.2.7-.1l1.6.7c.3.1.4.3.4.5v.5c0 .4-.2.7-.6.9-.6.3-1.4.4-2.2.1-2.4-.8-4.4-2.7-5.3-5.1-.3-.8-.2-1.6.1-2.3z" strokeWidth="1.2" />
    </svg>
  );
}

export function IconeInstagram({ className = 'h-[18px] w-[18px]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function BotaoWhats({
  children,
  mensagem,
  variante = 'cacau',
  className = '',
}: {
  children: ReactNode;
  mensagem?: string;
  variante?: 'cacau' | 'creme' | 'linha' | 'linha-clara';
  className?: string;
}) {
  return (
    <a href={waLink(mensagem)} target="_blank" rel="noopener noreferrer" className={`btn btn-${variante} ${className}`}>
      <IconeWhatsApp />
      {children}
      <span className="sr-only"> (abre o WhatsApp em nova aba)</span>
    </a>
  );
}

/** Foto em webp com fallback jpg; base = caminho sem sufixo (ex.: /img/giovana-blazer). */
export function Foto({
  base,
  alt,
  className = '',
  sizes,
  prioridade = false,
}: {
  base: string;
  alt: string;
  className?: string;
  sizes: string;
  prioridade?: boolean;
}) {
  if (!base) return null;
  return (
    <picture>
      <source type="image/webp" srcSet={`${base}-480.webp 480w, ${base}-900.webp 900w`} sizes={sizes} />
      <img
        src={`${base}-900.jpg`}
        alt={alt}
        width={900}
        height={1125}
        className={className}
        loading={prioridade ? 'eager' : 'lazy'}
        decoding={prioridade ? 'sync' : 'async'}
        fetchPriority={prioridade ? 'high' : 'auto'}
      />
    </picture>
  );
}
