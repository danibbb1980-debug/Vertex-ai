// Fonte única de dados do site. Campo vazio ("" ou []) = o bloco correspondente NÃO aparece.

export type Grupo = { titulo: string; itens: { nome: string; texto: string }[] }
export type Dia = 0 | 1 | 2 | 3 | 4 | 5 | 6 // 0 = domingo

export const CONFIG = {
  rascunho: true,
  siteUrl: 'https://anapaula-rascunho.vercel.app',

  marca: {
    nome: 'Ana Paula',
    descritor: 'Fisioterapeuta',
  },

  profissional: {
    nome: 'Ana Paula S. Araujo',
    titulo: 'Fisioterapeuta',
    formacao: 'Bacharelado em Fisioterapia, PUC Minas',
    crefito: '', // ex.: "CREFITO-4 000000-F". Vazio = não aparece.
  },

  // Fotos enviadas pela cliente. Deixe "" para ocultar.
  fotos: {
    hero: '/img/ana-paula-retrato',
    sobre: '/img/ana-paula-poltrona',
    local: '/img/ana-paula-consultorio',
  },

  whatsapp: '5531971576465',
  whatsappExibicao: '(31) 97157-6465',
  mensagemWhatsApp: 'Olá, Ana Paula! Vi o seu site e gostaria de agendar um atendimento.',
  mensagemAgendamento: 'Olá, Ana Paula! Vim pelo site e gostaria de solicitar um agendamento.',

  instagram: { url: 'https://www.instagram.com/anapaula_tratamento_dor/', usuario: '@anapaula_tratamento_dor' },
  email: '',

  endereco: {
    rua: 'R. Rio Cuiabá, 615',
    bairro: 'Riacho',
    cidade: 'Contagem',
    uf: 'MG',
    cep: '32265-280',
    mapsUrl: 'https://maps.app.goo.gl/RuLMEfTNjHwp3WTu5',
  },

  horarios: [
    { dias: 'Segunda a sexta', faixa: '09h às 18h' },
    { dias: 'Sábado e domingo', faixa: 'Fechado' },
  ],
  avisoHorarios: 'Os horários podem variar em feriados.',

  // Agenda do formulário: blocos de 1 hora (início de cada bloco). Sem bloqueio de horários ocupados.
  agenda: {
    diasAtendimento: [1, 2, 3, 4, 5] as Dia[],
    blocos: ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'],
    almoco: [] as string[], // horários a excluir, ex.: ['12:00']
  },

  agendamento: {
    exigirAtendimento: false,
    opcoes: [
      'Avaliação de fisioterapia',
      'Fisioterapia ortopédica e desportiva',
      'Quiropraxia',
      'Pilates',
      'Atendimento domiciliar (combinado pelo WhatsApp)',
      'Ainda não sei, quero conversar',
    ],
  },

  atendimentos: [
    {
      titulo: 'Fisioterapia',
      itens: [
        { nome: 'Avaliação individual', texto: 'Uma conversa e um exame do movimento para entender a sua rotina, o seu histórico e o que você precisa.' },
        { nome: 'Fisioterapia ortopédica e desportiva', texto: 'Cuida de músculos, articulações e tendões, no dia a dia e na prática de esportes.' },
        { nome: 'Fisioterapia integrativa', texto: 'Olha para a pessoa como um todo: movimento, rotina, sono e hábitos entram na conversa.' },
        { nome: 'Reabilitação funcional', texto: 'Trabalha os movimentos que você usa no cotidiano, como levantar, caminhar e carregar peso.' },
      ],
    },
    {
      titulo: 'Atendimento a pessoas com dor',
      itens: [
        { nome: 'Avaliação funcional e plano individual', texto: 'Cada caso é avaliado em detalhe, e o plano é montado conforme o que a avaliação mostrar.' },
      ],
    },
    {
      titulo: 'Quiropraxia',
      itens: [{ nome: 'Quiropraxia', texto: 'Abordagem manual voltada às articulações e à coluna, indicada ou não a partir da avaliação.' }],
    },
    {
      titulo: 'Pilates',
      itens: [{ nome: 'Pilates', texto: 'Método de exercícios com foco em controle do movimento e respiração.' }],
    },
    {
      titulo: 'Atendimento domiciliar',
      itens: [{ nome: 'Na sua casa', texto: 'Para quem prefere ou precisa ser atendido em casa. Dia, horário e região são combinados pelo WhatsApp.' }],
    },
  ] as Grupo[],

  sobre: [
    'Ana Paula S. Araujo é fisioterapeuta formada pela PUC Minas. Atua em fisioterapia integrativa, reabilitação funcional, Pilates e no atendimento a pessoas com dor, em sessões individuais e em grupo.',
    'Tem experiência com grupos operacionais no SUS. No consultório do bairro Riacho, cada atendimento começa por uma avaliação cuidadosa, e o acompanhamento é pensado para a pessoa que está ali.',
  ],

  etapas: [
    { titulo: 'Contato pelo WhatsApp', texto: 'Você manda uma mensagem, conta brevemente o que busca e combina o melhor dia.' },
    { titulo: 'Avaliação individual', texto: 'Conversa sobre o seu histórico e avaliação do movimento, com tempo para as suas perguntas.' },
    { titulo: 'Plano explicado com clareza', texto: 'Você entende o que será feito, com que frequência e por quê.' },
    { titulo: 'Acompanhamento', texto: 'O plano é revisto ao longo das sessões, conforme a sua resposta.' },
  ],

  faq: [
    { p: 'O que é fisioterapia?', r: 'É a área da saúde que avalia e trabalha o movimento do corpo, com exercícios, recursos manuais e orientações para o dia a dia.' },
    { p: 'O que é a avaliação funcional?', r: 'É a observação de como você se movimenta em tarefas do cotidiano, como sentar, levantar, abaixar e caminhar. Ela orienta o que será proposto.' },
    { p: 'Preciso de indicação médica?', r: 'Você pode procurar a fisioterapia diretamente. Se tiver exames, laudos ou um encaminhamento, leve na primeira avaliação, porque ajudam a entender o seu caso.' },
    { p: 'Como é a primeira avaliação?', r: 'Começa com uma conversa sobre o seu histórico e a sua rotina, seguida da avaliação do movimento. No fim, a Ana Paula explica o que observou e os próximos passos.' },
    { p: 'O que devo levar?', r: 'Roupa confortável, que permita movimentar braços e pernas, e exames ou laudos recentes, se você tiver.' },
    { p: 'Quantas sessões vou precisar?', r: 'Isso é combinado na avaliação, porque depende de cada caso e é revisto ao longo do acompanhamento.' },
    { p: 'Atende em domicílio?', r: 'Sim. O atendimento domiciliar é combinado pelo WhatsApp, conforme dia, horário e região.' },
    { p: 'Onde fica o consultório?', r: 'Na R. Rio Cuiabá, 615, no bairro Riacho, em Contagem - MG. O botão "Como chegar" abre o endereço no Google Maps.' },
    { p: 'Como agendar?', r: 'Pelo WhatsApp (31) 97157-6465 ou pelo formulário desta página, que monta a mensagem para você. A Ana Paula confirma o dia e o horário pelo WhatsApp.' },
    { p: 'É um serviço de urgência?', r: 'Não. Em caso de urgência, procure um serviço de saúde de emergência ou ligue 192.' },
  ],

  secoes: {
    atendimento: true,
    sobre: true,
    onde: true,
    comoFunciona: true,
    duvidas: true,
    contato: true,
    agendar: true,
    ctaFinal: true,
  },
}

export const enderecoLinha = () => {
  const e = CONFIG.endereco
  return [e.rua, e.bairro, `${e.cidade} - ${e.uf}`, e.cep].filter(Boolean).join(', ')
}

export const waLink = (texto: string = CONFIG.mensagemWhatsApp) =>
  `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(texto)}`

export const profissionalLinha = () => {
  const p = CONFIG.profissional
  return [p.nome, p.titulo, p.crefito].filter(Boolean).join(' · ')
}
