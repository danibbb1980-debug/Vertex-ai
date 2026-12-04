/**
 * Todos os dados do site ficam aqui.
 * Regra: campo vazio ("" ou lista vazia) = o elemento NÃO aparece na tela.
 */

export type DiaSemana = 0 | 1 | 2 | 3 | 4 | 5 | 6 // 0 = domingo

export const CONFIG = {
  /** Faixa "Rascunho para avaliação" (e textos de rascunho). */
  rascunho: true,
  /** URL pública absoluta (canonical, og:url, og:image). Nunca localhost. */
  siteUrl: 'https://clayton-rascunho.vercel.app',

  marca: {
    nome: 'Família e Sucessões Advocacia',
    logoClaro: '/brand/logo-clayton-dourado.svg', // para fundo escuro
    logoEscuro: '/brand/logo-clayton-azul.svg', // para fundo claro
  },

  profissional: {
    nome: 'Clayton Cardoso',
    titulo: 'Advogado',
    oab: 'OAB/MG 152.820',
    /** Só preencha depois que ele confirmar (ex.: "Pós-graduação em Direito Civil e Processual Civil"). */
    posGraduacao: '',
    fotos: {
      hero: { base: '/img/apresentacao', larguras: [560, 880], w: 880, h: 872, alt: 'Clayton Cardoso, advogado, no escritório Família e Sucessões Advocacia' },
      sobre: { base: '/img/terno', larguras: [520, 800], w: 800, h: 1050, alt: 'Clayton Cardoso, advogado, de terno cinza e gravata' },
      escritorio: { base: '/img/escritorio', larguras: [560, 880], w: 880, h: 1166, alt: 'Clayton Cardoso, advogado, na sala de atendimento do escritório' },
      mesa: { base: '/img/mesa', larguras: [560, 880], w: 880, h: 1161, alt: 'Clayton Cardoso, advogado, sentado à mesa de trabalho' },
    },
  },

  /** Número no formato internacional, só dígitos. */
  whatsapp: '5531975088900',
  whatsappExibicao: '(31) 97508-8900',
  mensagemWhatsapp: 'Olá, Dr. Clayton! Vi o seu site e gostaria de agendar uma conversa.',
  mensagemFormulario: 'Olá, Dr. Clayton! Vim pelo site e gostaria de solicitar uma conversa.',

  instagram: { url: 'https://www.instagram.com/adv.clayton.cardoso', usuario: '@adv.clayton.cardoso' },
  email: '',

  endereco: {
    rua: 'R. José Olinto Fontes, 1086',
    bairro: 'Eldorado',
    cidade: 'Contagem',
    uf: 'MG',
    cep: '32315-170',
    mapsUrl: 'https://maps.app.goo.gl/ngYYuRXJLSoTbkYN9',
  },

  /** Horários de funcionamento exibidos no site. */
  horarios: [
    { dias: 'Segunda a quinta', horas: '08h30 às 17h' },
    { dias: 'Sexta', horas: '08h às 14h' },
    { dias: 'Sábado e domingo', horas: 'Fechado' },
  ],
  avisoHorarios: 'Horários podem variar em feriados.',

  /** Horários de início sugeridos no formulário (blocos de 1 hora, sem almoço). */
  agenda: {
    1: ['08:30', '09:30', '10:30', '11:30', '13:30', '14:30', '15:30'],
    2: ['08:30', '09:30', '10:30', '11:30', '13:30', '14:30', '15:30'],
    3: ['08:30', '09:30', '10:30', '11:30', '13:30', '14:30', '15:30'],
    4: ['08:30', '09:30', '10:30', '11:30', '13:30', '14:30', '15:30'],
    5: ['08:00', '09:00', '10:00', '11:00', '12:00'],
  } as Partial<Record<DiaSemana, string[]>>,

  agendamento: {
    exigirAtendimento: false,
  },

  /** Áreas de atuação (nomes usados pelo próprio escritório). */
  areas: [
    {
      titulo: 'Direito de Família',
      temas: 'Divórcio, pensão alimentícia, guarda e partilha de bens',
      frase: 'Questões que surgem quando a organização da família muda, conduzidas por acordo ou pela via judicial.',
    },
    {
      titulo: 'Direito das Sucessões',
      temas: 'Inventário e herança',
      frase: 'A transmissão do patrimônio de quem faleceu aos herdeiros, pelo caminho judicial ou extrajudicial, conforme o caso.',
    },
    {
      titulo: 'Planejamento patrimonial e sucessório',
      temas: '',
      frase: 'A organização, ainda em vida, de como o patrimônio será administrado e transmitido, com os instrumentos previstos em lei.',
    },
  ],
  conversaInicial: 'Antes de qualquer decisão, uma conversa para entender a situação e explicar, em linhas gerais, os caminhos possíveis.',

  /** Opções do campo "Tema da conversa". Vazio = mostra só "Ainda não sei". */
  atendimentos: ['Direito de Família', 'Sucessões (inventário e herança)', 'Planejamento patrimonial'],

  etapas: [
    { titulo: 'Contato pelo WhatsApp', texto: 'Você envia uma mensagem e combina um dia e um horário para conversar.' },
    { titulo: 'Conversa inicial', texto: 'Um primeiro encontro para ouvir a situação e esclarecer as dúvidas gerais.' },
    { titulo: 'Análise do caso', texto: 'Com os documentos necessários, o caso é estudado individualmente e os caminhos possíveis são apresentados.' },
    { titulo: 'Acompanhamento', texto: 'Se você decidir seguir, o escritório acompanha as etapas e mantém você informado sobre o andamento.' },
  ],

  duvidas: [
    {
      p: 'O que é inventário?',
      r: 'É o procedimento que reúne os bens, os direitos e as dívidas deixados por uma pessoa que faleceu e organiza a divisão entre os herdeiros.',
    },
    {
      p: 'Inventário judicial e extrajudicial: qual a diferença em termos gerais?',
      r: 'O judicial tramita no Poder Judiciário. O extrajudicial é feito em cartório, por escritura pública, nas hipóteses que a lei permite e sempre com a participação de advogado. Qual caminho é possível depende da situação de cada família.',
    },
    {
      p: 'O que é partilha de bens?',
      r: 'É a divisão do patrimônio entre as pessoas que têm direito a ele, como acontece no divórcio, no fim de uma união estável ou no inventário. A forma de dividir depende, entre outros pontos, do regime de bens e da origem de cada bem.',
    },
    {
      p: 'O que é guarda compartilhada?',
      r: 'É o modelo em que pai e mãe dividem as responsabilidades e as decisões sobre a vida dos filhos, mesmo morando em casas diferentes. Não significa, necessariamente, a divisão igual do tempo de convivência.',
    },
    {
      p: 'Como a pensão alimentícia é definida, em termos gerais?',
      r: 'Em geral, considera-se a necessidade de quem recebe e a possibilidade de quem paga. O valor e a forma de pagamento são definidos por acordo ou por decisão judicial.',
    },
    {
      p: 'O que é planejamento patrimonial e sucessório?',
      r: 'É a organização, feita em vida, de como o patrimônio será administrado e transmitido, com instrumentos previstos em lei, como o testamento e a doação. Cada instrumento tem regras e efeitos próprios.',
    },
    {
      p: 'Como é a conversa inicial?',
      r: 'É um primeiro contato para ouvir a situação, entender o que você procura e explicar, em linhas gerais, os caminhos e os próximos passos. O dia e o horário são combinados pelo WhatsApp.',
    },
    {
      p: 'Onde fica o escritório?',
      r: 'Na R. José Olinto Fontes, 1086, bairro Eldorado, em Contagem - MG. O atendimento é de segunda a quinta, das 08h30 às 17h, e na sexta, das 08h às 14h.',
    },
    {
      p: 'Como agendar?',
      r: 'Pelo WhatsApp (31) 97508-8900 ou pelo formulário desta página, que abre o WhatsApp com a sua solicitação. O escritório confirma o dia e o horário pela própria conversa.',
    },
  ],
  fechoResposta: 'Cada caso exige análise individual.',

  /** Liga e desliga seções inteiras. */
  secoes: {
    atuacao: true,
    sobre: true,
    comoFunciona: true,
    ondeQuando: true,
    duvidas: true,
    agendar: true,
    contato: true,
    ctaFinal: true,
  },
}

export const enderecoLinha = () => {
  const e = CONFIG.endereco
  return [e.rua, e.bairro, `${e.cidade} - ${e.uf}`, e.cep].filter(Boolean).join(', ')
}

export const linkWhatsapp = (mensagem: string = CONFIG.mensagemWhatsapp) =>
  CONFIG.whatsapp ? `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(mensagem)}` : ''

export const nomeComOab = () =>
  [CONFIG.profissional.nome, CONFIG.profissional.oab].filter(Boolean).join(', ')
