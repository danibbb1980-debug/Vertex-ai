import { useId, useState, type ReactNode } from "react";
import { CONFIG } from "../config";
import { enderecoCidade, enderecoLinha } from "../lib/contato";
import { resumoHorarios } from "../lib/horarios";
import { Recipiente, Titulo } from "./ui";

function perguntas(): { p: string; r: ReactNode }[] {
  const horarios = resumoHorarios()
    .map((h) => `${h.dias}: ${h.faixa === "Fechado" ? "fechado" : h.faixa}`)
    .join(". ");
  return [
    {
      p: "O que é fisioterapia, em termos gerais?",
      r: "É a área da saúde que estuda o movimento do corpo humano. O atendimento é feito por profissional de fisioterapia, que avalia cada pessoa e conduz o trabalho com exercícios e recursos próprios da profissão.",
    },
    {
      p: "O que é Pilates?",
      r: "É um método de exercícios que trabalha força, mobilidade e controle do movimento, sempre com atenção à respiração. Pode ser feito no solo ou em aparelhos próprios do método.",
    },
    {
      p: "Pilates e fisioterapia são a mesma coisa?",
      r: "Não. São atendimentos diferentes, que podem ou não caminhar juntos. A indicação depende de avaliação individual.",
    },
    {
      p: "Preciso de indicação médica?",
      r: "Você pode entrar em contato e agendar uma avaliação. Se tiver pedido médico, exames ou relatórios, leve no dia. Se algum documento for necessário no seu caso, a clínica orienta pelo WhatsApp.",
    },
    {
      p: "Como é a primeira avaliação?",
      r: "É um momento de conversa e avaliação individual: histórico, rotina e o que você procura. A partir dela, o atendimento é explicado e combinado com você.",
    },
    {
      p: "O que levar no dia?",
      r: "Roupa confortável, que permita se movimentar, e exames ou relatórios, se tiver. Outras orientações são combinadas no agendamento.",
    },
    {
      p: "Quais são os horários?",
      r: `${horarios}. ${CONFIG.avisoFeriados}`.trim(),
    },
    {
      p: "Onde fica a clínica?",
      r: (
        <>
          {enderecoLinha()}, {enderecoCidade()}.{" "}
          {CONFIG.endereco.maps && (
            <a className="link text-petroleo" href={CONFIG.endereco.maps} target="_blank" rel="noopener noreferrer">
              Abrir no Google Maps<span className="sr-only"> (abre em nova aba)</span>
            </a>
          )}
        </>
      ),
    },
    {
      p: "Como agendar?",
      r: `Pelo WhatsApp ${CONFIG.whatsappExibicao}${
        CONFIG.secoes.agendar ? " ou pelo formulário de solicitação nesta página" : ""
      }. A clínica confirma o dia e o horário pela conversa.`,
    },
    {
      p: "Quanto custa e quais as formas de pagamento?",
      r: "Essas informações são passadas diretamente pela clínica, pelo WhatsApp.",
    },
  ];
}

function Item({ p, r, aberto, alternar }: { p: string; r: ReactNode; aberto: boolean; alternar: () => void }) {
  const id = useId();
  return (
    <li className="border-b border-petroleo/25">
      <h3>
        <button
          type="button"
          id={`${id}-b`}
          aria-expanded={aberto}
          aria-controls={`${id}-p`}
          onClick={alternar}
          className="flex min-h-16 w-full items-center justify-between gap-6 py-5 text-left text-[1.08rem] font-semibold text-tinta hover:text-petroleo"
        >
          <span>{p}</span>
          <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true" className="shrink-0 text-petroleo">
            <path d="M3 11h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            <path
              d="M11 3v16"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              style={{ transform: aberto ? "scaleY(0)" : "none", transformOrigin: "center", transition: "transform .25s ease" }}
            />
          </svg>
        </button>
      </h3>
      <div
        id={`${id}-p`}
        role="region"
        aria-labelledby={`${id}-b`}
        className="painel"
        data-aberto={aberto}
        inert={!aberto}
      >
        <div className="overflow-hidden">
          <p className="max-w-[44rem] pb-6 pr-10 text-tinta">{r}</p>
        </div>
      </div>
    </li>
  );
}

export function Duvidas() {
  const lista = perguntas();
  const [aberto, setAberto] = useState<number | null>(0);
  return (
    <section id="duvidas" aria-labelledby="t-duvidas" className="border-t border-fio bg-salvia-claro/50 py-20 md:py-28">
      <Recipiente className="grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
        <div>
          <Titulo id="t-duvidas" rotulo="Dúvidas frequentes" linhas={["Antes da", "primeira", "visita."]} />
          <p className="mt-6 max-w-[22rem] text-ardosia">Respostas gerais. O que depende de cada caso é combinado na avaliação.</p>
        </div>
        <ul className="border-t border-petroleo/25">
          {lista.map((q, i) => (
            <Item key={q.p} p={q.p} r={q.r} aberto={aberto === i} alternar={() => setAberto(aberto === i ? null : i)} />
          ))}
        </ul>
      </Recipiente>
    </section>
  );
}
