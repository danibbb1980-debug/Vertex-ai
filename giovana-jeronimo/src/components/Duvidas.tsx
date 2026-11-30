import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import { useId, useState } from 'react';
import { CONFIG, cidadesTexto } from '../config';
import { TituloSecao } from './ui';

const PERGUNTAS: { p: string; r: string }[] = [
  {
    p: 'O que é fisioterapia domiciliar?',
    r: 'É a fisioterapia feita na casa da pessoa atendida. A fisioterapeuta vai até lá, avalia e conduz as sessões no próprio ambiente em que ela vive.',
  },
  {
    p: 'Quando a família costuma procurar?',
    r: 'Muitas vezes quando sair de casa ficou difícil para a pessoa idosa, depois de uma cirurgia ou lesão ortopédica, ou quando a família quer orientação sobre a rotina em casa. A indicação depende sempre de avaliação individual.',
  },
  {
    p: 'Preciso de indicação médica?',
    r: 'Você pode entrar em contato diretamente. Se houver encaminhamento, exames ou relatórios recentes, é útil tê-los à mão no dia da avaliação.',
  },
  {
    p: 'Como é a primeira avaliação?',
    r: 'A fisioterapeuta conversa com a pessoa e com a família, conhece o histórico e a rotina, observa como ela se movimenta pela casa e, a partir disso, explica o que propõe.',
  },
  {
    p: 'Quais cidades são atendidas?',
    r: `${cidadesTexto}, no estado de São Paulo. O atendimento é somente a domicílio.`,
  },
  {
    p: 'Quais são os horários?',
    r: 'Segunda a quinta, das 08h às 17h; sexta, das 08h às 15h. Sábado e domingo, sem atendimento. O horário de cada visita é combinado pelo WhatsApp e pode variar em feriados.',
  },
  {
    p: 'Quanto tempo dura cada sessão e com que frequência?',
    r: 'Isso é combinado na avaliação, conforme cada caso.',
  },
  {
    p: 'Como funcionam valores e pagamento?',
    r: 'Valores e condições são informados diretamente pelo WhatsApp.',
  },
  {
    p: 'Como agendar?',
    r: `Pelo WhatsApp ${CONFIG.whatsappExibicao} ou pela solicitação de agendamento desta página, que monta a mensagem para você. A visita é marcada depois que a fisioterapeuta responde com a disponibilidade.`,
  },
  {
    p: 'É um serviço de urgência?',
    r: 'Não. Em situações de urgência ou emergência, ligue para o SAMU (192) ou procure o pronto atendimento mais próximo.',
  },
];

function Item({ p, r, aberto, onToggle }: { p: string; r: string; aberto: boolean; onToggle: () => void }) {
  const id = useId();
  const reduz = useReducedMotion();
  return (
    <li className="border-b border-cacau/15">
      <h3>
        <button
          type="button"
          id={`${id}-b`}
          aria-expanded={aberto}
          aria-controls={`${id}-p`}
          onClick={onToggle}
          className="flex min-h-16 w-full items-center justify-between gap-6 py-5 text-left"
        >
          <span className="serif text-[1.3rem] leading-snug font-[440] text-cacau sm:text-[1.5rem]">{p}</span>
          <span aria-hidden="true" className="relative h-4 w-4 flex-none">
            <span className="absolute left-0 top-1/2 h-px w-4 bg-rosa-escuro" />
            <span className={`absolute left-1/2 top-0 h-4 w-px bg-rosa-escuro transition-transform duration-300 ${aberto ? 'scale-y-0' : ''}`} />
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {aberto && (
          <m.div
            id={`${id}-p`}
            role="region"
            aria-labelledby={`${id}-b`}
            initial={reduz ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={reduz ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="max-w-[40rem] pb-7 pr-10 text-cacau/80">{r}</p>
          </m.div>
        )}
      </AnimatePresence>
    </li>
  );
}

export function Duvidas() {
  const [aberto, setAberto] = useState<number | null>(0);
  return (
    <section id="duvidas" aria-labelledby="t-duvidas" className="grao relative py-24 lg:py-36">
      <div className="mx-auto grid max-w-[84rem] gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-36">
            <TituloSecao id="t-duvidas" rotulo="Dúvidas frequentes" linhas={['O que as famílias', 'costumam perguntar.']} />
          </div>
        </div>
        <ul className="border-t border-cacau/15 lg:col-span-7 lg:col-start-6">
          {PERGUNTAS.map((q, i) => (
            <Item key={q.p} {...q} aberto={aberto === i} onToggle={() => setAberto(aberto === i ? null : i)} />
          ))}
        </ul>
      </div>
    </section>
  );
}
