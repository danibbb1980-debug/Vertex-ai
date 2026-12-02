// Todos os dados do site. Campo vazio ("" ou []) = o bloco correspondente não aparece.

export type Dia = 0 | 1 | 2 | 3 | 4 | 5 | 6; // 0 = domingo

export const CONFIG = {
  rascunho: true,
  siteUrl: "https://renata-rascunho.vercel.app",

  marca: "Renata Mendes | Fisioterapia",

  profissional: {
    nome: "Renata Mendes",
    titulo: "Fisioterapeuta",
    crefito: "CREFITO-4 339809-F",
  },

  // Fotos enviadas pela profissional (pedir originais sem marca d'água). Vazio = não aparece.
  foto: {
    hero: "/img/renata-consultorio.webp",
    heroAlt: "Renata Mendes, fisioterapeuta, em pé no consultório, sorrindo levemente",
    sobre: "/img/renata-retrato.webp",
    sobreAlt: "Retrato de Renata Mendes, fisioterapeuta, com estetoscópio apoiado nos ombros",
  },

  whatsapp: "5531994024590",
  whatsappExibicao: "(31) 99402-4590",
  mensagemWhatsapp: "Olá, Renata! Vi o seu site e gostaria de agendar um atendimento.",
  mensagemAgendamento: "Olá, Renata! Vim pelo site e gostaria de solicitar um agendamento.",

  instagram: { url: "https://www.instagram.com/renatamfisio/", usuario: "@renatamfisio" },
  email: "",

  endereco: {
    rua: "R. Rio Indaiá, 84",
    bairro: "Riacho das Pedras",
    cidade: "Contagem",
    uf: "MG",
    cep: "32280-080",
    maps: "https://maps.app.goo.gl/246ewtRyby3vQ1kJ8",
  },

  horarios: [
    { rotulo: "Segunda a sexta", texto: "07h às 20h" },
    { rotulo: "Sábado", texto: "07h às 12h" },
    { rotulo: "Domingo", texto: "Fechado" },
  ],
  avisoHorarios: "Os horários podem variar em feriados.",

  // Agenda do formulário: horários de início possíveis por dia da semana (sem agenda real).
  agenda: {
    0: [],
    1: ["07:00", "08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00"],
    2: ["07:00", "08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00"],
    3: ["07:00", "08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00"],
    4: ["07:00", "08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00"],
    5: ["07:00", "08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00"],
    6: ["07:00", "08:00", "09:00", "10:00", "11:00"],
  } as Record<Dia, string[]>,

  agendamento: {
    exigirAtendimento: false,
    opcoes: [
      "Avaliação individual",
      "Fisioterapia (idoso, mulher, ortopedia, cardiopulmonar, neurológica ou desportiva)",
      "Pós-operatório e drenagem linfática",
      "Terapias manuais",
      "Ainda não sei, quero conversar",
    ],
  },

  avaliacao: {
    nome: "Avaliação individual",
    texto:
      "Uma conversa sobre o seu histórico e o que você busca, seguida de uma avaliação física, para definir o que faz sentido no seu caso.",
  },

  atendimentos: [
    {
      grupo: "Fisioterapia",
      itens: [
        { nome: "Saúde do idoso", texto: "Fisioterapia voltada ao envelhecimento, com atenção ao equilíbrio, à mobilidade e à autonomia no dia a dia." },
        { nome: "Saúde da mulher", texto: "Área da fisioterapia dedicada às diferentes fases da vida da mulher, como a gestação e o pós-parto." },
        { nome: "Ortopedia", texto: "Cuida de músculos, articulações, ossos e tendões, inclusive após lesões e cirurgias." },
        { nome: "Cardiopulmonar", texto: "Fisioterapia ligada ao coração e à respiração, com exercícios e orientações respiratórias." },
        { nome: "Neurológica", texto: "Fisioterapia para pessoas com condições do sistema nervoso, com foco em movimento e funcionalidade." },
        { nome: "Desportiva", texto: "Atendimento para quem pratica esporte, no intervalo entre treinos e competições, o chamado recovery esportivo." },
      ],
    },
    {
      grupo: "Pós-operatório e drenagem linfática",
      itens: [
        { nome: "Reabilitação pós-cirúrgica", texto: "Fisioterapia no período depois de uma cirurgia, conforme a liberação e as orientações da equipe médica." },
        { nome: "Drenagem linfática no pós-operatório", texto: "Técnica manual de movimentos suaves e ritmados que acompanha o caminho do sistema linfático, feita após cirurgias quando indicada." },
        { nome: "Drenagem linfática em gestantes", texto: "Drenagem adaptada à gestação, com posições e cuidados próprios desse período." },
        { nome: "Drenagem linfática em oncologia", texto: "Drenagem para pessoas em acompanhamento oncológico, sempre em conjunto com a equipe que acompanha o caso." },
      ],
    },
    {
      grupo: "Terapias manuais",
      itens: [
        { nome: "Liberação miofascial manual e instrumental", texto: "Trabalha a fáscia, o tecido que envolve os músculos, com as mãos ou com instrumentos próprios." },
        { nome: "Ventosaterapia", texto: "Uso de ventosas que fazem uma leve sucção sobre a pele, em regiões e por tempo definidos na avaliação." },
        { nome: "Massagem terapêutica", texto: "Massagem com finalidade terapêutica, planejada a partir da avaliação." },
        { nome: "Massagem modeladora", texto: "Massagem manual de movimentos firmes. A indicação é combinada na avaliação." },
        { nome: "Massagem relaxante", texto: "Massagem de ritmo lento, pensada para um momento de descanso." },
      ],
    },
  ],

  sobre:
    "Atende no bairro Riacho das Pedras, em Contagem, e divulga o seu trabalho em três frentes: reabilitação pós-cirúrgica, reabilitação fisioterapêutica e recovery esportivo.",

  etapas: [
    { titulo: "Contato pelo WhatsApp", texto: "Você manda uma mensagem, conta o que busca e combina o melhor dia e horário com a Renata." },
    { titulo: "Avaliação individual", texto: "Uma conversa sobre o seu histórico e uma avaliação física, sem pressa." },
    { titulo: "Plano explicado com clareza", texto: "A Renata explica o que propõe, por quê, e como serão os atendimentos." },
    { titulo: "Acompanhamento", texto: "Os atendimentos seguem o plano combinado, com reavaliações ao longo do caminho." },
  ],

  faq: [
    { p: "O que é fisioterapia, em termos gerais?", r: "É a área da saúde que estuda o movimento do corpo e usa exercícios, técnicas manuais e orientações para cuidar da função de músculos, articulações, respiração e sistema nervoso." },
    { p: "O que é drenagem linfática?", r: "É uma técnica manual com movimentos suaves e ritmados, que seguem o trajeto do sistema linfático. A indicação depende de avaliação individual." },
    { p: "Preciso de indicação médica?", r: "Depende do caso. No pós-operatório, a fisioterapia segue a liberação da equipe que fez a cirurgia. Em outras situações, isso é conversado na avaliação. Se tiver pedido médico ou exames, leve no dia." },
    { p: "Como é a primeira avaliação?", r: "Começa com uma conversa sobre o seu histórico e o que você busca. Depois vem uma avaliação física. Ao final, a Renata explica o que propõe para o seu caso." },
    { p: "A Renata atende no pós-operatório?", r: "Sim. Reabilitação pós-cirúrgica e drenagem linfática no pós-operatório fazem parte do atendimento. O início e o ritmo são combinados na avaliação, conforme as orientações da equipe médica." },
    { p: "Que roupa devo usar?", r: "Uma roupa confortável, que permita se movimentar. Se houver alguma orientação específica para o seu caso, ela é passada no agendamento." },
    { p: "Quantas sessões vou precisar?", r: "Isso é combinado na avaliação. Cada caso tem um plano próprio." },
    { p: "Onde fica o atendimento?", r: "Na R. Rio Indaiá, 84, bairro Riacho das Pedras, em Contagem - MG, CEP 32280-080." },
    { p: "Como agendar?", r: "Pelo WhatsApp (31) 99402-4590 ou pelo formulário deste site, que monta a mensagem e abre o WhatsApp. A Renata confirma o dia e o horário pela conversa." },
    { p: "É um serviço de urgência?", r: "Não. O atendimento é feito com horário combinado. Em situação de urgência, procure um serviço de emergência." },
  ],

  secoes: {
    atendimento: true,
    sobre: true,
    ondeQuando: true,
    comoFunciona: true,
    duvidas: true,
    agendar: true,
    ctaFinal: true,
  },
};

export const enderecoCompleto = () => {
  const e = CONFIG.endereco;
  return [e.rua, e.bairro, `${e.cidade} - ${e.uf}`, e.cep].filter(Boolean).join(", ");
};

export const waLink = (msg = CONFIG.mensagemWhatsapp) =>
  CONFIG.whatsapp ? `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}` : "";
