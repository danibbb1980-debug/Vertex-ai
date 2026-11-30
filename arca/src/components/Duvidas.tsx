import { useId, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { CONFIG, enderecoLinha } from "../config";
import { faixa } from "../lib/agenda";
import { waLink } from "../lib/whatsapp";
import { ExtLink, SectionTitle } from "./ui";

const horariosTexto = () => {
  const partes = CONFIG.horarios.map((h) => `${h.rotulo.toLowerCase()}, das ${faixa(h)}`);
  const txt = partes.join("; ");
  return `${txt.charAt(0).toUpperCase()}${txt.slice(1)}. ${CONFIG.fechado.rotulo}, a clínica não abre. ${CONFIG.avisoFeriados}`;
};

export const FAQ: { q: string; a: string }[] = [
  {
    q: "O que é fisioterapia ortopédica?",
    a: "É a área da fisioterapia que cuida do sistema musculoesquelético: ossos, articulações, músculos, tendões e ligamentos. O atendimento começa por uma avaliação individual.",
  },
  {
    q: "E a fisioterapia traumatológica?",
    a: "É a área voltada à reabilitação depois de traumas, como fraturas, entorses e luxações, e depois de cirurgias ortopédicas. O plano parte da avaliação e, quando houver, das orientações da equipe médica.",
  },
  {
    q: "E a fisioterapia esportiva?",
    a: "É a área voltada a quem pratica esporte ou atividade física, considerando as demandas de cada modalidade, tanto na prevenção quanto na reabilitação de lesões.",
  },
  {
    q: "Preciso de indicação médica?",
    a: "Em geral, a fisioterapeuta pode ser procurada diretamente, sem encaminhamento. Se você tiver pedido médico, exames ou relatórios, leve à avaliação.",
  },
  {
    q: "Vocês atendem em casa?",
    a: "Sim. O atendimento a domicílio é combinado pelo WhatsApp, incluindo dia, horário e endereço.",
  },
  { q: "Quais são os horários?", a: horariosTexto() },
  {
    q: "Como faço para agendar?",
    a: `Pelo WhatsApp ${CONFIG.whatsappExibicao} ou pelo formulário desta página, que monta a mensagem para você. O horário só fica marcado depois que a clínica confirma.`,
  },
  {
    q: "Onde fica a clínica?",
    a: `${enderecoLinha}.`,
  },
  {
    q: "O que levar na primeira avaliação?",
    a: "Exames, laudos ou relatórios que você tiver e uma roupa confortável, que permita se movimentar. O restante é combinado na avaliação.",
  },
  {
    q: "Quantas sessões vou precisar?",
    a: "Isso é definido na avaliação, conforme cada caso.",
  },
];

export function Duvidas() {
  const [aberta, setAberta] = useState<number | null>(0);
  const base = useId().replace(/:/g, "");
  return (
    <section id="duvidas" aria-labelledby="titulo-duvidas" className="bg-paper py-24 md:py-36">
      <div className="wrap grid grid-cols-1 gap-y-12 md:grid-cols-12 md:gap-x-10">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-[calc(var(--bar-h)+var(--header-h)+48px)]">
            <SectionTitle id="titulo-duvidas" label="Dúvidas frequentes" lines={["Antes da", "primeira", "conversa."]} />
            <p className="mt-8 max-w-[20rem] text-stone">
              Não encontrou a sua?{" "}
              <ExtLink href={waLink()} className="ulink-static text-ink hover:text-arc-deep">
                Pergunte pelo WhatsApp
              </ExtLink>
              .
            </p>
          </div>
        </div>
        <div className="md:col-span-8">
          <ul className="border-b border-ink/15">
            {FAQ.map((f, i) => {
              const open = aberta === i;
              const bid = `${base}-b${i}`;
              const pid = `${base}-p${i}`;
              return (
                <li key={f.q} className="border-t border-ink/15">
                  <h3 className="font-sans text-[1.0625rem] font-medium sm:text-[1.1875rem]">
                    <button
                      id={bid}
                      type="button"
                      aria-expanded={open}
                      aria-controls={pid}
                      onClick={() => setAberta(open ? null : i)}
                      className="group flex min-h-16 w-full items-center justify-between gap-6 py-5 text-left"
                    >
                      <span>{f.q}</span>
                      <span
                        className={`relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
                          open ? "border-arc" : "border-ink/25 group-hover:border-ink/60"
                        }`}
                        aria-hidden="true"
                      >
                        <span className="absolute h-px w-3 bg-current" />
                        <span
                          className={`absolute h-3 w-px bg-current transition-transform duration-300 ${
                            open ? "scale-y-0" : ""
                          }`}
                        />
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {open && (
                      <m.div
                        id={pid}
                        role="region"
                        aria-labelledby={bid}
                        key="c"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-[40rem] pb-7 pr-12 text-ink/80">{f.a}</p>
                      </m.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
