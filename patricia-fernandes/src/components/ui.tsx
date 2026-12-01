import { motion, useInView, useReducedMotion } from 'motion/react';
import { useRef, type ReactNode } from 'react';
import { waUrl } from '../config';

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

export function IconeWhatsApp({ className = 'h-[18px] w-[18px]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className={className} aria-hidden="true">
      <path d="M4.2 19.8l1.1-3.9A8.3 8.3 0 1 1 8.4 19l-4.2.8z" strokeLinejoin="round" />
      <path d="M9.2 8.4c.2-.4.6-.4.8-.4h.5c.2 0 .4.1.5.4l.6 1.4c.1.2 0 .5-.1.6l-.5.6c.6 1.2 1.6 2.1 2.8 2.7l.6-.6c.2-.2.4-.2.6-.1l1.4.6c.3.1.4.3.4.5v.5c0 .3-.1.6-.5.8-.6.4-1.5.5-2.4.1a8.6 8.6 0 0 1-4.6-4.6c-.4-.9-.3-1.9.3-2.5z" />
    </svg>
  );
}

const VARIANTES = { cheio: 'btn-cheio', claro: 'btn-claro', linha: 'btn-linha' } as const;

export function BotaoWhatsApp({
  children = 'Agendar pelo WhatsApp',
  variante = 'cheio',
  mensagem,
  className = '',
}: {
  children?: ReactNode;
  variante?: 'cheio' | 'claro' | 'linha';
  mensagem?: string;
  className?: string;
}) {
  return (
    <a
      href={waUrl(mensagem)}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn ${VARIANTES[variante]} ${className}`}
    >
      <IconeWhatsApp />
      {children}
      <span className="sr-only"> (abre o WhatsApp em nova aba)</span>
    </a>
  );
}

/**
 * Título de seção: revelação por linha (máscara) + um traço curto que se desenha embaixo.
 * Adaptado do componente "Text Reveal (Mask)" do 21st.dev: as linhas vêm prontas
 * (sem medição em tempo real), o que evita salto de layout.
 */
export function TituloSecao({
  linhas,
  id,
  escuro = false,
  className = '',
  as: Tag = 'h2',
}: {
  linhas: string[];
  id?: string;
  escuro?: boolean;
  className?: string;
  as?: 'h2' | 'h3';
}) {
  const ref = useRef<HTMLDivElement>(null);
  const visto = useInView(ref, { once: true, margin: '0px 0px -15% 0px' });
  const reduzir = useReducedMotion();
  const animar = !reduzir;

  return (
    <div ref={ref} className={className}>
      <Tag
        id={id}
        className={`serif text-[2.4rem] leading-[1.02] tracking-[-0.02em] sm:text-[3.2rem] lg:text-[4rem] ${
          escuro ? 'text-marfim' : 'text-bordo'
        }`}
      >
        {linhas.map((l, i) => (
          <span key={i} className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
            <motion.span
              className="block italic"
              initial={animar ? { y: '110%' } : false}
              animate={animar ? (visto ? { y: '0%' } : { y: '110%' }) : undefined}
              transition={{ duration: 0.9, delay: i * 0.09, ease: EXPO_OUT }}
            >
              {l}
            </motion.span>
          </span>
        ))}
      </Tag>
      <span className="mt-5 flex items-center gap-2" aria-hidden="true">
        <motion.span
          className={`block h-px w-[52px] origin-left ${escuro ? 'bg-nude' : 'bg-bordo'}`}
          initial={animar ? { scaleX: 0 } : false}
          animate={animar ? { scaleX: visto ? 1 : 0 } : undefined}
          transition={{ duration: 0.8, delay: 0.25 + linhas.length * 0.09, ease: EXPO_OUT }}
        />
        <span className={`block h-[5px] w-[5px] rounded-full ${escuro ? 'bg-nude' : 'bg-terracota'}`} />
      </span>
    </div>
  );
}

/** Textura do eixo (linha + pontos), tom sobre tom. Puramente decorativa. */
export function EixoTextura({ className = '', cor = '#5C1D37' }: { className?: string; cor?: string }) {
  const pontos = [6, 9, 13, 17, 17, 14, 11, 9, 7, 5];
  return (
    <svg viewBox="0 0 60 900" className={className} aria-hidden="true" preserveAspectRatio="xMidYMin meet">
      <line x1="30" y1="0" x2="30" y2="900" stroke={cor} strokeWidth="1.2" />
      {pontos.map((r, i) => (
        <circle key={i} cx="30" cy={120 + i * 66} r={r} fill={cor} />
      ))}
    </svg>
  );
}
