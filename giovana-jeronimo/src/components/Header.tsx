import { useEffect, useRef, useState } from 'react';
import { CONFIG } from '../config';
import { BotaoWhats, Marca } from './ui';

const LINKS = [
  { href: '#atendimento', rotulo: 'Atendimento', secao: 'atendimento' },
  { href: '#como-funciona', rotulo: 'Como funciona', secao: 'comoFunciona' },
  { href: '#sobre', rotulo: 'Sobre', secao: 'sobre' },
  { href: '#duvidas', rotulo: 'Dúvidas', secao: 'duvidas' },
  { href: '#contato', rotulo: 'Contato', secao: 'contato' },
  { href: '#agendar', rotulo: 'Solicitar agendamento', secao: 'agendar' },
] as const;

export function Header() {
  const [rolou, setRolou] = useState(false);
  const [aberto, setAberto] = useState(false);
  const botaoRef = useRef<HTMLButtonElement>(null);
  const links = LINKS.filter((l) => CONFIG.secoes[l.secao]);

  useEffect(() => {
    const onScroll = () => setRolou(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!aberto) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setAberto(false);
        botaoRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [aberto]);

  const solido = rolou || aberto;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {CONFIG.rascunho && (
        <div className="bg-cacau px-4 py-1.5 text-center text-[0.78rem] leading-snug text-creme/90" role="note">
          Rascunho para avaliação. Informações sujeitas a confirmação.
        </div>
      )}
      <div
        className={`transition-[background-color,border-color,box-shadow] duration-300 ${
          solido ? 'border-b border-cacau/10 bg-creme/95 backdrop-blur-sm' : 'border-b border-transparent bg-transparent'
        }`}
      >
        <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-14 focus:z-50 focus:rounded-lg focus:bg-creme focus:px-4 focus:py-2">
          Pular para o conteúdo
        </a>
        <div className="mx-auto flex h-[4.25rem] max-w-[84rem] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
          <a href="#inicio" className="flex min-h-12 items-center gap-2.5">
            <Marca className="h-10 w-10 flex-none" />
            <span className="flex flex-col leading-none">
              <span className="serif text-[1.3rem] font-[480] tracking-[-0.01em] text-cacau">{CONFIG.marca}</span>
              <span className="mt-1 text-[0.68rem] tracking-[0.04em] text-cinza">
                {CONFIG.profissional.titulo} · {CONFIG.profissional.registro}
              </span>
            </span>
          </a>

          <nav aria-label="Principal" className="hidden xl:block">
            <ul className="flex items-center gap-7 text-[0.94rem]">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="py-3 text-cacau/85 transition-colors hover:text-cacau">
                    {l.rotulo}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <BotaoWhats className="hidden !min-h-11 !px-5 !text-[0.9rem] md:inline-flex">Agendar pelo WhatsApp</BotaoWhats>
            <button
              ref={botaoRef}
              type="button"
              className="grid h-12 w-12 place-items-center rounded-full xl:hidden"
              aria-expanded={aberto}
              aria-controls="menu-movel"
              onClick={() => setAberto((v) => !v)}
            >
              <span className="sr-only">{aberto ? 'Fechar menu' : 'Abrir menu'}</span>
              <span aria-hidden="true" className="relative block h-3 w-6">
                <span className={`absolute left-0 top-0 h-px w-6 bg-cacau transition-transform duration-300 ${aberto ? 'translate-y-1.5 rotate-45' : ''}`} />
                <span className={`absolute bottom-0 left-0 h-px w-6 bg-cacau transition-transform duration-300 ${aberto ? '-translate-y-1.5 -rotate-45' : ''}`} />
              </span>
            </button>
          </div>
        </div>

        <div id="menu-movel" hidden={!aberto} className="h-[calc(100dvh-6.25rem)] overflow-y-auto border-t border-cacau/10 bg-creme px-4 pb-10 pt-4 sm:px-6 xl:hidden">
          <nav aria-label="Menu">
            <ul>
              {links.map((l) => (
                <li key={l.href} className="border-b border-cacau/10">
                  <a href={l.href} onClick={() => setAberto(false)} className="serif flex min-h-14 items-center text-[1.65rem] font-[420] text-cacau">
                    {l.rotulo}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <BotaoWhats className="mt-8 w-full">Agendar pelo WhatsApp</BotaoWhats>
        </div>
      </div>
    </header>
  );
}
