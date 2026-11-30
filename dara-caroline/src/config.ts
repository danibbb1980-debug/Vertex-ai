/**
 * Todos os dados do site ficam aqui.
 * Regra: campo vazio ("" / [] / null) = o bloco correspondente NÃO aparece.
 */

export type Area = {
  slug: string;
  nome: string;
  /** Rótulo usado no select do formulário de agendamento */
  rotuloFormulario: string;
  frase: string;
  /** Trecho que completa "gostaria de informações sobre fisioterapia ..." */
  mensagem: string;
};

export type Horario = { abre: string; fecha: string } | null;

export type Pergunta = { pergunta: string; resposta: string };

export const CONFIG = {
  /** true = faixa de rascunho + noindex. Ver README para publicar de vez. */
  rascunho: true,
  siteUrl: "https://darafisio-rascunho.vercel.app",

  nome: "Dara Caroline",
  titulo: "Fisioterapeuta",
  registro: "CREFITO-3/319765-F",
  cidadeSede: "São João da Boa Vista - SP",

  whatsapp: "5519995951815",
  whatsappExibicao: "(19) 99595-1815",
  telefoneSchema: "+55-19-99595-1815",
  instagram: {
    url: "https://www.instagram.com/daracarolinesr/",
    usuario: "@daracarolinesr",
  },
  email: "",

  endereco: {
    logradouro: "R. Carolina Malheiros, 294",
    bairro: "Vila Conrado",
    cidade: "São João da Boa Vista",
    uf: "SP",
    cep: "13870-720",
  },
  mapsUrl: "https://maps.app.goo.gl/z7sY56vLyqGjNAM18",
  /** URL de incorporação (embed) do Google Maps. Vazio = sem mapa incorporado. */
  mapaIncorporadoUrl: "",

  atendeConsultorio: true,
  atendeDomicilio: true,
  cidadesAtendidas: ["São João da Boa Vista - SP", "Águas da Prata - SP"],

  /** 0 = domingo ... 6 = sábado. null = fechado. */
  horarios: {
    0: null,
    1: { abre: "07:00", fecha: "19:00" },
    2: { abre: "07:00", fecha: "19:00" },
    3: { abre: "07:00", fecha: "19:00" },
    4: { abre: "07:00", fecha: "19:00" },
    5: { abre: "07:00", fecha: "17:00" },
    6: null,
  } as Record<number, Horario>,
  /** Intervalo sem atendimento, ex.: { inicio: "12:00", fim: "13:00" }. null = não informado. */
  almoco: null as { inicio: string; fim: string } | null,
  avisosHorario: [
    "Horários podem variar em feriados.",
    "Atendimento a domicílio combinado pelo WhatsApp.",
  ],

  areas: [
    {
      slug: "ortopedica",
      nome: "Ortopédica",
      rotuloFormulario: "Fisioterapia ortopédica",
      frase:
        "Fisioterapia voltada a músculos, articulações, ossos e tendões, conforme avaliação individual.",
      mensagem: "ortopédica",
    },
    {
      slug: "traumato",
      nome: "Traumato-ortopédica funcional",
      rotuloFormulario: "Fisioterapia traumato-ortopédica funcional",
      frase:
        "Fisioterapia voltada à função do movimento depois de lesões e cirurgias ortopédicas, conforme avaliação individual.",
      mensagem: "traumato-ortopédica funcional",
    },
    {
      slug: "esportiva",
      nome: "Esportiva",
      rotuloFormulario: "Fisioterapia esportiva",
      frase:
        "Fisioterapia voltada a quem pratica esporte ou atividade física, conforme avaliação individual.",
      mensagem: "esportiva",
    },
    {
      slug: "geriatrica",
      nome: "Geriátrica",
      rotuloFormulario: "Fisioterapia geriátrica",
      frase:
        "Fisioterapia voltada à pessoa idosa, à mobilidade e à autonomia no dia a dia, conforme avaliação individual.",
      mensagem: "geriátrica",
    },
  ] as Area[],

  formacao: [
    "Graduação em Fisioterapia",
    "Pós-graduação em Traumato-Ortopedia e Esportiva",
    "Instrutora de Pilates",
  ],

  profissional: {
    nome: "Dara Caroline",
    titulo: "Fisioterapeuta",
    registro: "CREFITO-3/319765-F",
    /** Caminho de uma foto AUTORIZADA em /public (ex.: "/fotos/dara-caroline.webp"). Vazio = sem foto. */
    foto: "/fotos/dara-caroline.webp",
    fotoAlt: "Dara Caroline, fisioterapeuta, de jaleco branco",
  },

  /** Sem depoimentos: as normas do conselho não permitem. Mantenha vazio. */
  depoimentos: [] as string[],

  agendamento: {
    exigirAtendimento: false,
    limiteObservacoes: 300,
  },

  faq: [
    {
      pergunta: "O que é fisioterapia, em termos gerais?",
      resposta:
        "É a área da saúde que estuda o movimento do corpo e atua na prevenção e na reabilitação de alterações da função. Todo atendimento começa por uma avaliação individual.",
    },
    {
      pergunta: "O que é fisioterapia esportiva?",
      resposta:
        "É a fisioterapia voltada a quem pratica esporte ou atividade física, por lazer ou em competição, considerando as exigências de cada modalidade.",
    },
    {
      pergunta: "E a fisioterapia geriátrica?",
      resposta:
        "É a fisioterapia voltada à pessoa idosa, com atenção à mobilidade, ao equilíbrio e à autonomia nas atividades do dia a dia. Familiares podem fazer o primeiro contato.",
    },
    {
      pergunta: "Qual a diferença entre ortopédica e traumato-ortopédica funcional?",
      resposta:
        "As duas olham para músculos, articulações, ossos e tendões. A traumato-ortopédica funcional dá ênfase à função do movimento depois de lesões e cirurgias. Qual se aplica ao seu caso é definido na avaliação.",
    },
    {
      pergunta: "Preciso de indicação médica?",
      resposta:
        "Você pode entrar em contato mesmo sem encaminhamento. Se tiver pedido médico ou exames, leve na avaliação: eles ajudam a entender o seu caso.",
    },
    {
      pergunta: "O atendimento é no consultório ou em casa?",
      resposta:
        "Os dois. O consultório fica na Vila Conrado, em São João da Boa Vista. O atendimento a domicílio é feito em São João da Boa Vista e em Águas da Prata, combinado pelo WhatsApp.",
    },
    {
      pergunta: "Quais são os horários?",
      resposta:
        "Segunda a quinta, das 07h às 19h, e sexta, das 07h às 17h. Sábado e domingo não há atendimento. Os horários podem variar em feriados.",
    },
    {
      pergunta: "Como faço para agendar?",
      resposta:
        "Pelo WhatsApp (19) 99595-1815 ou pelo formulário desta página, que monta a mensagem para você. A Dara responde com a disponibilidade de dia e horário.",
    },
    {
      pergunta: "Quantas sessões vou precisar?",
      resposta:
        "Isso depende de cada caso e é combinado na avaliação, assim como a frequência e a duração dos encontros.",
    },
    {
      pergunta: "Posso usar o site ou o WhatsApp em uma urgência?",
      resposta:
        "Não. Este site e o WhatsApp não são canais de urgência. Em uma emergência, ligue para o SAMU (192) ou busque um pronto atendimento.",
    },
  ] as Pergunta[],

  secoes: {
    atuacao: true,
    locais: true,
    sobre: true,
    comoFunciona: true,
    faq: true,
    contato: true,
    agendar: true,
    ctaFinal: true,
  },
};

export const MENSAGENS = {
  geral: "Olá! Vi o seu site e gostaria de agendar um atendimento.",
  area: (trecho: string) =>
    `Olá! Vi o seu site e gostaria de informações sobre fisioterapia ${trecho}.`,
  domicilio: "Olá! Vi o seu site e gostaria de saber sobre o atendimento a domicílio.",
};

export function whatsappUrl(mensagem: string = MENSAGENS.geral) {
  return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}

export const temTexto = (v: unknown) =>
  typeof v === "string" ? v.trim().length > 0 : Array.isArray(v) ? v.length > 0 : v != null;
