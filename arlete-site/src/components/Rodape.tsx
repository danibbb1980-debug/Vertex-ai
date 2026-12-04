import { useEffect, useState } from "react";
import { CONFIG, waLink } from "../config";
import { IconeWhats, LogoLinha, enderecoCompleto } from "./ui";

export function Rodape() {
  const p = CONFIG.profissional;
  return (
    <footer className="escuro bg-abismo pb-28 pt-16 text-[0.9375rem] lg:pb-14" style={{ backgroundColor: "var(--color-abismo)" }}>
      <div className="mx-auto grid max-w-[1240px] gap-10 px-5 sm:px-8 md:grid-cols-12">
        <div className="md:col-span-5">
          <LogoLinha />
          <p className="mt-6 text-[#dfe3ec]">
            {p.nome}, {p.titulo}, {p.oab}
          </p>
        </div>
        <div className="text-[#dfe3ec] md:col-span-4">
          <h2 className="text-[0.8125rem] font-medium text-ouro-claro">Escritório</h2>
          <p className="mt-3">{enderecoCompleto()}</p>
          {CONFIG.horarios.resumo.map((r) => (
            <p key={r.dias} className="mt-1">
              {r.dias}: {r.horas}
            </p>
          ))}
        </div>
        <div className="md:col-span-3">
          <h2 className="text-[0.8125rem] font-medium text-ouro-claro">Contato</h2>
          <ul className="mt-3 space-y-1 text-[#dfe3ec]">
            <li>
              <a className="link-sublinhado inline-block py-1.5" href={waLink()} target="_blank" rel="noopener noreferrer">
                WhatsApp {CONFIG.whatsappExibicao}
              </a>
            </li>
            {CONFIG.instagram.url && (
              <li>
                <a className="link-sublinhado inline-block py-1.5" href={CONFIG.instagram.url} target="_blank" rel="noopener noreferrer">
                  Instagram {CONFIG.instagram.usuario}
                </a>
              </li>
            )}
            <li>
              <a className="link-sublinhado inline-block py-1.5" href="/privacidade.html">
                Privacidade
              </a>
            </li>
          </ul>
        </div>
        <p className="border-t border-white/10 pt-8 text-[0.8125rem] leading-relaxed text-[#b9c1d1] md:col-span-12">
          Conteúdo meramente informativo, sem caráter de consultoria jurídica nem promessa de resultado. Cada caso exige análise individual.
        </p>
      </div>
    </footer>
  );
}

/** Barra fixa no celular e botão flutuante discreto no desktop. Aparecem depois do hero. */
export function AcoesFixas() {
  const [visivel, setVisivel] = useState(false);
  useEffect(() => {
    const hero = document.getElementById("inicio");
    const agendar = document.getElementById("agendar");
    if (!hero) return;
    let passouHero = false;
    let noForm = false;
    const atualizar = () => setVisivel(passouHero && !noForm);
    const io = new IntersectionObserver(([e]) => {
      passouHero = !e.isIntersecting;
      atualizar();
    });
    io.observe(hero);
    const io2 = new IntersectionObserver(([e]) => {
      noForm = e.isIntersecting;
      atualizar();
    }, { threshold: 0.25 });
    if (agendar) io2.observe(agendar);
    return () => {
      io.disconnect();
      io2.disconnect();
    };
  }, []);
  return (
    <>
      <div className="barra-movel lg:hidden" data-visivel={visivel ? "1" : "0"} aria-hidden={!visivel} inert={!visivel ? true : undefined}>
        <a className="btn w-full" href={waLink()} target="_blank" rel="noopener noreferrer">
          <IconeWhats />
          Agendar conversa pelo WhatsApp
        </a>
      </div>
      <a
        className="flutuante hidden lg:grid"
        data-visivel={visivel ? "1" : "0"}
        href={waLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Agendar conversa pelo WhatsApp (abre em nova aba)"
        tabIndex={visivel ? 0 : -1}
      >
        <IconeWhats className="h-6 w-6" />
      </a>
    </>
  );
}
