import { useEffect, useState } from 'react';
import { CONFIG, waUrl } from '../config';
import { IconeWhatsApp } from './ui';

const LINKS = [
  { href: '#atendimento', rotulo: 'Atendimento', secao: 'atendimento' },
  { href: '#clinica', rotulo: 'A clínica', secao: 'clinica' },
  { href: '#como-funciona', rotulo: 'Como funciona', secao: 'comoFunciona' },
  { href: '#duvidas', rotulo: 'Dúvidas', secao: 'duvidas' },
  { href: '#contato', rotulo: 'Contato', secao: 'contato' },
  { href: '#agendar', rotulo: 'Agendar', secao: 'agendar' },
] as const;

export function FaixaRascunho() {
  if (!CONFIG.rascunho) return null;
  return (
    <div
      role="note"
      className="fixed inset-x-0 top-0 z-50 flex h-[30px] items-center justify-center bg-nude-claro px-4 text-center text-[12.5px] leading-tight text-cinza"
    >
      Rascunho para avaliação. Informações sujeitas a confirmação.
    </div>
  );
}

export function Simbolo({ className = '' }: { className?: string }) {
  return <img src="/marca/simbolo.svg" alt="" width="30" height="46" className={className} />;
}

export function Marca({ claro = false }: { claro?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <Simbolo className="h-[42px] w-auto" />
      <span className="flex flex-col leading-none">
        <span className={`serif text-[1.3rem] italic ${claro ? 'text-marfim' : 'text-bordo'}`}>
          {CONFIG.marca.nomeCurto}
        </span>
        <span className={`rotulo mt-1.5 !text-[0.62rem] !tracking-[0.34em] ${claro ? 'text-nude' : 'text-cinza'}`}>
          Fisioclínica
        </span>
      </span>
    </span>
  );
}

export function Topo() {
  const [rolou, setRolou] = useState(false);
  const [aberto, setAberto] = useState(false);
  const links = LINKS.filter((l) => CONFIG.secoes[l.secao]);

  useEffect(() => {
    const onScroll = () => setRolou(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!aberto) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setAberto(false);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [aberto]);

  const topo = CONFIG.rascunho ? 'top-[30px]' : 'top-0';

  return (
    <header
      className={`fixed inset-x-0 ${topo} z-40 transition-[background-color,border-color] duration-300 ${
        rolou || aberto ? 'border-b border-bordo/10 bg-marfim' : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-pagina items-center justify-between px-4 sm:px-8">
        <a href="#inicio" className="rounded-md">
          <Marca />
          <span className="sr-only">, voltar ao início</span>
        </a>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-7 text-[0.95rem] text-tinta">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="py-3 transition-colors hover:text-bordo">
                  {l.rotulo}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={waUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-cheio hidden !min-h-[46px] !px-5 !text-[0.95rem] md:inline-flex"
          >
            <IconeWhatsApp />
            Agendar pelo WhatsApp
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
          <button
            type="button"
            className="flex h-12 w-12 items-center justify-center rounded-full lg:hidden"
            aria-expanded={aberto}
            aria-controls="menu-celular"
            onClick={() => setAberto((v) => !v)}
          >
            <span className="sr-only">{aberto ? 'Fechar menu' : 'Abrir menu'}</span>
            <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" stroke="#4A1128" strokeWidth="1.4" fill="none">
              {aberto ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <>
                  <path d="M4 8h16" />
                  <path d="M8 15h12" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      <div
        id="menu-celular"
        hidden={!aberto}
        className="h-[calc(100dvh-102px)] overflow-y-auto border-t border-bordo/10 bg-marfim px-4 pb-10 pt-4 lg:hidden"
      >
        <nav aria-label="Menu do celular">
          <ul>
            {links.map((l) => (
              <li key={l.href} className="border-b border-bordo/10">
                <a
                  href={l.href}
                  onClick={() => setAberto(false)}
                  className="serif flex min-h-[60px] items-center text-[1.9rem] italic text-bordo"
                >
                  {l.rotulo}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a href={waUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-cheio mt-8 w-full">
          <IconeWhatsApp />
          Agendar pelo WhatsApp
        </a>
      </div>
    </header>
  );
}
