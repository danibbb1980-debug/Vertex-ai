import { useEffect, useRef, useState, type ReactNode } from 'react';
import { wa } from '../config';

export function useVisto<T extends Element>(margem = '0px 0px -12% 0px') {
  const ref = useRef<T>(null);
  const [visto, setVisto] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) { setVisto(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisto(true); io.disconnect(); } }, { rootMargin: margem });
    io.observe(el);
    return () => io.disconnect();
  }, [margem]);
  return [ref, visto] as const;
}

/** Fita de marcações. A marcação de índice `destaque` cresce em dourado. */
export function Fita({ marcas = 40, destaque, ligada, className = '', passo = 12, altura = 44, atraso = 24 }: {
  marcas?: number; destaque?: number; ligada: boolean; className?: string; passo?: number; altura?: number; atraso?: number;
}) {
  const w = marcas * passo;
  return (
    <svg className={`fita ${ligada ? 'on' : ''} ${className}`} viewBox={`0 0 ${w} ${altura}`} preserveAspectRatio="xMinYMax meet" aria-hidden="true">
      <line className="fita-base" x1="0" y1={altura - 1} x2={w} y2={altura - 1} style={{ ['--d' as string]: `${marcas * atraso}ms` }} />
      {Array.from({ length: marcas }, (_, i) => {
        const h = i % 10 === 0 ? altura * 0.62 : i % 5 === 0 ? altura * 0.42 : altura * 0.24;
        const ouro = i === destaque;
        return (
          <line key={i} className={ouro ? 'fita-ouro' : 'fita-marca'} x1={i * passo + passo / 2} x2={i * passo + passo / 2}
            y1={altura - 1} y2={ouro ? 2 : altura - 1 - h}
            style={{ ['--i' as string]: i, ['--a' as string]: `${atraso}ms` }} />
        );
      })}
    </svg>
  );
}

/** Título de seção: revelação por linha + pequena fita que se desenha embaixo. */
export function Titulo({ linhas, id, claro = false, className = '' }: { linhas: string[]; id?: string; claro?: boolean; className?: string }) {
  const [ref, visto] = useVisto<HTMLDivElement>();
  return (
    <div ref={ref} className={`titulo ${visto ? 'on' : ''} ${claro ? 'claro' : ''} ${className}`}>
      <h2 id={id}>
        {linhas.map((l, i) => (
          <span className="linha" key={i}><span style={{ ['--i' as string]: i }}>{l}</span>{i < linhas.length - 1 ? ' ' : ''}</span>
        ))}
      </h2>
      <Fita marcas={16} ligada={visto} passo={8} altura={14} atraso={28} className="fita-titulo" destaque={10} />
    </div>
  );
}

export function IconeWhats({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3.5 20.5l1.3-4.1A8.5 8.5 0 1 1 8 19.4l-4.5 1.1z" />
      <path d="M9 8.6c.2-.5.5-.6.8-.6h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .5-.1.6l-.5.6c-.1.2-.1.4 0 .5.6 1 1.4 1.8 2.4 2.3.2.1.4.1.5 0l.6-.6c.2-.2.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.5c0 .4-.2.7-.6.9-.6.3-1.5.4-2.6 0-2.1-.8-3.9-2.6-4.6-4.7-.3-1.1-.2-1.9.2-2.6z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function BotaoWhats({ texto, mensagem, variante = 'ouro', className = '' }: { texto: ReactNode; mensagem?: string; variante?: 'ouro' | 'linha' | 'linha-clara'; className?: string }) {
  return (
    <a className={`btn btn-${variante} ${className}`} href={wa(mensagem)} target="_blank" rel="noopener noreferrer">
      <IconeWhats className="btn-ico" />
      <span>{texto}</span>
    </a>
  );
}
