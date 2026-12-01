// Todos os dados do site ficam aqui.
// Regra: campo vazio ("" ou lista vazia) = o elemento não aparece na tela.

export type Foto = { src: string; alt: string; legenda: string; largura: number; altura: number }
export type Profissional = { nome: string; titulo: string; crefito: string; foto: string }
export type Periodo = { inicio: string; fim: string } // "07:00", "11:00"

export const CONFIG = {
  rascunho: true,
  siteUrl: 'https://fisiocorporis-rascunho.vercel.app',

  marca: 'Fisiocorporis',
  cidade: 'Contagem',
  uf: 'MG',
  bairro: 'Glória',

  whatsapp: '553133523231',
  whatsappExibicao: '(31) 3352-3231',
  telefone: '(31) 3351-9428',
  telefoneLink: '+553133519428',
  email: '',

  instagram: 'https://www.instagram.com/fisiocorporis_clinica/',
  instagramUsuario: '@fisiocorporis_clinica',

  endereco: {
    logradouro: 'Rua da França, 333',
    bairro: 'Bairro Glória',
    cidadeUf: 'Contagem - MG',
    cep: '',
    complemento: '',
    mapsUrl: 'https://maps.app.goo.gl/BaAwkKVNtZo9hyC66',
  },

  // 0 = domingo ... 6 = sábado
  agenda: {
    dias: [1, 2, 3, 4, 5],
    periodos: [
      { inicio: '07:00', fim: '11:00' },
      { inicio: '14:00', fim: '18:00' },
    ] as Periodo[],
    textoDias: 'Segunda a sexta',
    textoHorarios: ['7h às 11h', '14h às 18h'],
  },

  atendimentos: [
    {
      nome: 'Fisioterapia em ortopedia',
      curto: 'Ortopedia',
      frase: 'Voltada a ossos, músculos, articulações e tendões, com exercícios e recursos escolhidos a partir da avaliação.',
    },
    {
      nome: 'Fisioterapia em neurologia',
      curto: 'Neurologia',
      frase: 'Voltada a pessoas com alterações do sistema nervoso que afetam o movimento, o equilíbrio ou a coordenação.',
    },
    {
      nome: 'Fisioterapia em geriatria',
      curto: 'Geriatria',
      frase: 'Voltada à pessoa idosa, com atenção à mobilidade, ao equilíbrio e à autonomia nas atividades do dia a dia.',
    },
    {
      nome: 'Fisioterapia facial',
      curto: 'Facial',
      frase: 'Voltada aos músculos da face e às funções que dependem deles, como a expressão e a mímica facial.',
    },
  ],

  profissionais: [{ nome: '', titulo: '', crefito: '', foto: '' }] as Profissional[],

  // Foto do topo (null = o topo fica só com tipografia e o arco)
  fotoHero: {
    src: '/fotos/sala-principal',
    alt: 'Salão de atendimento com quatro macas cinza, piso de madeira clara e barras paralelas ao fundo',
    legenda: 'Salão de atendimento',
    largura: 1159,
    altura: 1547,
  } as Foto | null,

  // Foto de destaque da seção "A clínica" (null = não aparece)
  fotoClinica: {
    src: '/fotos/fachada',
    alt: 'Fachada da clínica com a placa Fisiocorporis, grades brancas e dois vasos de palmeira',
    legenda: 'Fachada, na Rua da França',
    largura: 965,
    altura: 1719,
  } as Foto | null,

  // Galeria (lista vazia = não aparece). src sem extensão: existem -480.webp e -960.webp
  fotosClinica: [
    { src: '/fotos/recepcao', alt: 'Recepção com balcão branco e cadeiras de madeira escura', legenda: 'Recepção', largura: 952, altura: 1694 },
    { src: '/fotos/sala-espera', alt: 'Canto com longarina de duas cadeiras cinza, carrinho com aparelho e prateleira com bolas de exercício', legenda: 'Sala de espera', largura: 1000, altura: 1722 },
    { src: '/fotos/ginasio-bolas', alt: 'Espaldar de madeira com bolas coloridas, faixas elásticas e macas alinhadas', legenda: 'Espaço de exercícios', largura: 882, altura: 1380 },
    { src: '/fotos/sala-janela', alt: 'Sala com três macas, janela ampla e bicicleta ergométrica', legenda: 'Sala com janela', largura: 973, altura: 1729 },
  ] as Foto[],

  secoes: {
    atendimento: true,
    clinica: true,
    profissionais: true,
    comoFunciona: true,
    duvidas: true,
    contato: true,
    agendar: true,
    ctaFinal: true,
  },

  mensagens: {
    geral: 'Olá! Vi o site da Fisiocorporis e gostaria de agendar um atendimento.',
    inicialAgendamento: 'Olá! Vim pelo site da Fisiocorporis e gostaria de solicitar um agendamento.',
  },

  agendamento: {
    exigirAtendimento: false,
    opcoes: [
      'Avaliação individual',
      'Fisioterapia em ortopedia',
      'Fisioterapia em neurologia',
      'Fisioterapia em geriatria',
      'Fisioterapia facial',
      'Ainda não sei, quero conversar',
    ],
  },

  passos: [
    { titulo: 'Contato pelo WhatsApp', texto: 'Você chama a clínica, conta o que precisa e combina o dia e o horário.' },
    { titulo: 'Avaliação individual', texto: 'Uma conversa sobre seu histórico e sua rotina, seguida de uma avaliação física.' },
    { titulo: 'Plano explicado com clareza', texto: 'O fisioterapeuta explica o que propõe, com que frequência e por quê.' },
    { titulo: 'Acompanhamento', texto: 'A cada encontro, o fisioterapeuta observa a resposta aos exercícios e ajusta o plano quando necessário.' },
  ],

  faq: [
    {
      p: 'O que é fisioterapia, em termos gerais?',
      r: 'É a área da saúde que estuda o movimento do corpo e as funções ligadas a ele. O fisioterapeuta avalia cada pessoa e propõe exercícios e recursos de acordo com o que encontra.',
    },
    {
      p: 'Preciso de indicação médica para agendar?',
      r: 'Você pode chamar a clínica diretamente pelo WhatsApp. Se tiver pedido médico ou exames, leve no dia da avaliação. Se algum documento for necessário no seu caso, isso é combinado no contato.',
    },
    {
      p: 'Como é a primeira avaliação?',
      r: 'Começa com uma conversa sobre seu histórico, sua rotina e o que motivou o contato. Depois vem a avaliação física. Ao final, o fisioterapeuta explica o que propõe para os próximos encontros.',
    },
    {
      p: 'Vocês atendem pessoas idosas?',
      r: 'Sim. A geriatria é uma das frentes de atendimento da clínica. Um familiar pode fazer o contato pelo WhatsApp e acompanhar a avaliação.',
    },
    {
      p: 'Quantas sessões vou precisar?',
      r: 'Isso é combinado na avaliação, porque depende de cada caso e pode mudar ao longo do acompanhamento.',
    },
    {
      p: 'O que levar na primeira visita?',
      r: 'Roupa confortável, um documento com foto e, se tiver, exames e pedidos médicos recentes.',
    },
    {
      p: 'Quais são os horários?',
      r: 'De segunda a sexta, das 7h às 11h e das 14h às 18h.',
    },
    {
      p: 'Onde fica a clínica?',
      r: 'Na Rua da França, 333, Bairro Glória, em Contagem - MG. O botão “Como chegar” abre a localização no Google Maps.',
    },
    {
      p: 'Como agendar?',
      r: 'Pelo WhatsApp (31) 3352-3231 ou pelo formulário desta página, que monta a mensagem para você. A clínica confirma o dia e o horário na conversa.',
    },
    {
      p: 'A clínica faz atendimento de urgência?',
      r: 'Não. O atendimento é com horário marcado. Em caso de urgência, procure um serviço de emergência.',
    },
  ],
}

export const waLink = (mensagem: string = CONFIG.mensagens.geral) =>
  `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(mensagem)}`

export const temTexto = (v?: string | null) => typeof v === 'string' && v.trim().length > 0
