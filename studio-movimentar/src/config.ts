/**
 * Todos os dados do site ficam aqui.
 * Campo vazio ("" ou []) = o bloco correspondente NÃO aparece no site.
 */

export type Atendimento = { nome: string; descricao: string };
export type GrupoAtendimento = { titulo: string; itens: Atendimento[] };
export type Profissional = { nome: string; registro: string; formacao?: string };

export const CONFIG = {
  /** Faixa "Rascunho para avaliação" no topo */
  rascunho: true,

  /** URL pública (sem barra no fim). Usada em canonical, og:url e JSON-LD. */
  siteUrl: "https://movimentar-rascunho.vercel.app",

  marca: {
    nome: "Studio Movimentar",
    complemento: "Saúde e Bem Estar",
  },

  /** Somente números, com DDI e DDD */
  whatsapp: "5531991458700",
  whatsappExibicao: "(31) 99145-8700",
  mensagemWhatsapp:
    "Olá! Vi o site do Studio Movimentar e gostaria de agendar um atendimento.",

  instagram: {
    url: "https://www.instagram.com/studiomovimentarmg/",
    usuario: "@studiomovimentarmg",
  },

  email: "",

  endereco: {
    rua: "R. Antônio Barbosa de Oliveira Filho, 162",
    bairro: "Europa",
    cidade: "Contagem",
    uf: "MG",
    cep: "32043-015",
    maps: "https://maps.app.goo.gl/cxWbgdjgM3T1S5nD8",
  },

  /** 0 = domingo ... 6 = sábado. abre/fecha em "HH:MM"; null = fechado */
  horarios: [
    { dia: 1, rotulo: "Segunda", abre: "06:00", fecha: "20:00" },
    { dia: 2, rotulo: "Terça", abre: "06:00", fecha: "20:00" },
    { dia: 3, rotulo: "Quarta", abre: "06:00", fecha: "20:00" },
    { dia: 4, rotulo: "Quinta", abre: "06:00", fecha: "20:00" },
    { dia: 5, rotulo: "Sexta", abre: "06:00", fecha: "20:00" },
    { dia: 6, rotulo: "Sábado", abre: null, fecha: null },
    { dia: 0, rotulo: "Domingo", abre: null, fecha: null },
  ] as { dia: number; rotulo: string; abre: string | null; fecha: string | null }[],
  avisoHorarios: "Horários podem variar em feriados.",

  /** Agenda do formulário: blocos de 1 hora (início do último bloco = 19:00) */
  agenda: {
    inicio: "06:00",
    ultimoInicio: "19:00",
    /** Intervalo de almoço, se houver. Ex.: { de: "12:00", ate: "13:00" } */
    almoco: null as null | { de: string; ate: string },
  },

  agendamento: {
    exigirAtendimento: false,
    opcoes: [
      "Avaliação de fisioterapia",
      "Pilates",
      "Treinamento funcional",
      "Fisioterapia pélvica",
      "Massagem e bem-estar",
      "Ainda não sei, quero conversar",
    ],
  },

  atendimentoInicial: {
    nome: "Avaliação individual",
    descricao:
      "O primeiro encontro: uma conversa sobre o que você procura e uma avaliação para entender o que faz sentido no seu caso.",
  },

  atendimentos: [
    {
      titulo: "Pilates e movimento",
      itens: [
        {
          nome: "Pilates",
          descricao:
            "Método de exercícios que trabalha controle, respiração e atenção ao movimento.",
        },
        {
          nome: "Treinamento funcional",
          descricao:
            "Exercícios baseados em movimentos do dia a dia, como agachar, empurrar e carregar.",
        },
      ],
    },
    {
      titulo: "Fisioterapia",
      itens: [
        {
          nome: "Fisioterapia",
          descricao:
            "Área da saúde que estuda o movimento do corpo e trabalha com avaliação, exercícios e recursos manuais.",
        },
        {
          nome: "Fisioterapia pélvica",
          descricao:
            "Ramo da fisioterapia dedicado à musculatura do assoalho pélvico.",
        },
        {
          nome: "Auriculoterapia",
          descricao:
            "Prática que estimula pontos específicos da orelha.",
        },
        {
          nome: "Ventosaterapia",
          descricao:
            "Uso de ventosas que criam sucção sobre a pele, aplicadas em pontos definidos na avaliação.",
        },
      ],
    },
    {
      titulo: "Massagens e bem-estar",
      itens: [
        {
          nome: "Massagem terapêutica",
          descricao:
            "Massagem com manobras escolhidas a partir do que foi conversado no início da sessão.",
        },
        {
          nome: "Massagem relaxante",
          descricao: "Massagem de ritmo lento e pressão suave, pensada para um momento de pausa.",
        },
        {
          nome: "Massagem com pedras quentes",
          descricao: "Massagem que combina as mãos com pedras aquecidas apoiadas sobre o corpo.",
        },
        {
          nome: "Bambuterapia",
          descricao: "Massagem feita com bastões de bambu de tamanhos diferentes.",
        },
        {
          nome: "Massagem de pés e pernas",
          descricao: "Massagem dedicada aos pés, tornozelos e pernas.",
        },
        {
          nome: "Spa dos pés",
          descricao: "Um momento de cuidado dedicado aos pés.",
        },
        {
          nome: "Esfoliação dos pés",
          descricao: "Remoção suave das células superficiais da pele dos pés.",
        },
      ],
    },
  ] as GrupoAtendimento[],

  espaco: {
    titulo: "Uma casa de portas abertas",
    texto:
      "O Studio Movimentar funciona em uma casa no bairro Europa, em Contagem. Nossa casa está de portas abertas para receber você, em um ambiente acolhedor.",
  },

  /** Caminho da foto em /public (ex.: "/foto-espaco.webp") e texto alternativo. Vazio = não aparece. */
  foto: { src: "", alt: "" },

  /** Ex.: [{ nome: "Nome Sobrenome", registro: "CREFITO-4 000000-F" }]. Vazio = não aparece. */
  profissionais: [] as Profissional[],

  etapas: [
    {
      titulo: "Contato pelo WhatsApp",
      texto: "Você chama a equipe, conta o que procura e combina um horário.",
    },
    {
      titulo: "Avaliação individual",
      texto: "Uma conversa e uma avaliação para entender o seu momento.",
    },
    {
      titulo: "Plano explicado com clareza",
      texto: "Você sabe o que será feito, com que frequência e por quê.",
    },
    {
      titulo: "Acompanhamento",
      texto: "O plano é revisto ao longo do caminho, sempre conversado com você.",
    },
  ],

  faq: [
    {
      p: "O que é Pilates, em termos gerais?",
      r: "É um método de exercícios que trabalha força, controle e respiração. Os exercícios e a frequência e os exercícios são combinados na avaliação.",
    },
    {
      p: "O que é fisioterapia pélvica?",
      r: "É uma área da fisioterapia que se dedica à musculatura do assoalho pélvico. Se ela é indicada para você, isso é conversado na avaliação individual.",
    },
    {
      p: "O que é auriculoterapia?",
      r: "É uma prática que estimula pontos específicos da orelha. Se ela faz sentido para você, isso é combinado na avaliação.",
    },
    {
      p: "O que é ventosaterapia?",
      r: "É o uso de ventosas que criam uma leve sucção sobre a pele, em pontos definidos pelo profissional depois da avaliação.",
    },
    {
      p: "Preciso de indicação médica?",
      r: "Depende do atendimento e do seu caso. Se você já tem um pedido ou exames, leve no dia. Se não tiver, converse com a equipe pelo WhatsApp antes de agendar.",
    },
    {
      p: "Como é a primeira avaliação?",
      r: "É um encontro para conversar sobre o que você procura, entender seu histórico e observar como você se movimenta. A partir dela, o profissional explica o que faz sentido no seu caso.",
    },
    {
      p: "Onde fica o Studio Movimentar?",
      r: "Na R. Antônio Barbosa de Oliveira Filho, 162, bairro Europa, em Contagem - MG, CEP 32043-015.",
    },
    {
      p: "Como agendar?",
      r: "Pelo WhatsApp (31) 99145-8700 ou pelo formulário desta página, que monta a mensagem para você. A equipe confirma o dia e o horário pela conversa.",
    },
  ],

  /** Liga/desliga seções */
  secoes: {
    atendimento: true,
    espaco: true,
    ondeQuando: true,
    comoFunciona: true,
    duvidas: true,
    contato: true,
    agendar: true,
    ctaFinal: true,
  },
};

export const enderecoCompleto = () => {
  const e = CONFIG.endereco;
  return `${e.rua}, ${e.bairro}, ${e.cidade} - ${e.uf}, ${e.cep}`;
};
