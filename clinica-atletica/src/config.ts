/**
 * Todos os dados do site ficam aqui.
 * Regra: campo vazio, ausente ou não confirmado = o bloco não aparece no site.
 */

export type DiaSemana = 0 | 1 | 2 | 3 | 4 | 5 | 6 // 0 = domingo

export interface Horario {
  dias: DiaSemana[]
  rotulo: string
  abre: string // "07:00"
  fecha: string // "22:00"
  /** intervalo sem atendimento, ex.: { de: "12:00", ate: "13:00" } */
  almoco?: { de: string; ate: string }
}

export interface Foto {
  src640: string
  src: string
  largura: number
  altura: number
  alt: string
  /** recorte: object-position */
  posicao?: string
}

export const CONFIG = {
  rascunho: true,
  siteUrl: 'https://atletica-rascunho.vercel.app',

  marca: {
    nome: 'Clínica Atlética',
    descritor: 'Ortopedia · Reabilitação · Esporte',
    cidade: 'São João da Boa Vista - SP',
  },

  whatsapp: '5519999775577',
  whatsappExibicao: '(19) 99977-5577',
  telefone: '(19) 3633-5186',
  telefoneLink: '+551936335186',
  email: 'atleticlin@icloud.com',
  instagram: { url: 'https://www.instagram.com/clinicaatletica/', usuario: '@clinicaatletica' },

  endereco: {
    rua: 'R. Cláudio Ciaco, 197',
    bairro: 'Jardim Santarém',
    cidade: 'São João da Boa Vista',
    uf: 'SP',
    cep: '13874-340',
    mapsUrl: 'https://maps.app.goo.gl/tAiAhv9YypMdohnh8',
  },

  horarios: [
    { dias: [1, 2, 3, 4, 5], rotulo: 'Segunda a sexta', abre: '07:00', fecha: '22:00' },
    { dias: [6], rotulo: 'Sábado', abre: '07:00', fecha: '12:00' },
    { dias: [0], rotulo: 'Domingo', abre: '09:00', fecha: '17:00' },
  ] as Horario[],

  profissional: {
    nome: 'Dr. Tiago Matiello Zogbi',
    titulo: 'Médico',
    crm: 'CRM 167.126',
    rqe: 'RQE 77.642',
    areaDeAtuacao: 'Trauma do Esporte e Cirurgia do Joelho',
    foto: '' as string, // só preencher com foto autorizada
  },

  areas: [
    {
      chave: 'ortopedia',
      nome: 'Ortopedia',
      texto: 'Cuida do sistema que sustenta e move o corpo: ossos, articulações, músculos, ligamentos e tendões.',
    },
    {
      chave: 'reabilitação',
      nome: 'Reabilitação',
      texto: 'Acompanha a retomada de movimento e de função depois de uma lesão ou de uma cirurgia, em etapas definidas por profissionais.',
    },
    {
      chave: 'esporte',
      nome: 'Esporte',
      texto: 'Olha para quem treina e compete, do amador ao atleta, com atenção à prática e ao retorno ao esporte.',
    },
  ],

  /** Só aparecem no site os itens com confirmado: true */
  areasDaEstrutura: [
    { nome: 'Fisioterapia', confirmado: false },
    { nome: 'Terapia ocupacional', confirmado: false },
    { nome: 'Psicologia', confirmado: false },
    { nome: 'Nutrição', confirmado: false },
    { nome: 'Fonoaudiologia', confirmado: false },
    { nome: 'Quiropraxia', confirmado: false },
    { nome: 'Terapias integrativas', confirmado: false },
    { nome: 'Pilates e Yoga', confirmado: false },
    { nome: 'Consultoria esportiva', confirmado: false },
    { nome: 'Preparação física', confirmado: false },
  ],

  /** Fotos do espaço, recortadas sem o texto do Instagram. Pedir originais e autorização. */
  fotos: {
    fachada: {
      src640: '/img/fachada-640.webp', src: '/img/fachada-1170.webp', largura: 1170, altura: 1315,
      alt: 'Fachada da Clínica Atlética ao anoitecer, com o painel de cobogó geométrico e o número 197',
      posicao: '60% 30%',
    },
    galeria: [
      {
        src640: '/img/sala-yoga-640.webp', src: '/img/sala-yoga-976.webp', largura: 976, altura: 1740,
        alt: 'Sala de atividades com piso de madeira, espelho e tapetes de yoga enfileirados', posicao: '50% 60%',
      },
      {
        src640: '/img/recepcao-640.webp', src: '/img/recepcao-1170.webp', largura: 1170, altura: 862,
        alt: 'Recepção com balcão branco e preto cortado em diagonal e quadro abstrato na parede',
      },
      {
        src640: '/img/sala-jardim-640.webp', src: '/img/sala-jardim-1170.webp', largura: 1170, altura: 862,
        alt: 'Consultório com mesa e janela de vidro voltada para um jardim interno',
      },
      {
        src640: '/img/sala-reabilitacao-640.webp', src: '/img/sala-reabilitacao-1170.webp', largura: 1170, altura: 862,
        alt: 'Sala de reabilitação com janelas amplas para o jardim, bicicleta ergométrica e bola suíça',
      },
    ] as Foto[],
  },

  atendimentos: ['Consulta de ortopedia', 'Reabilitação', 'Esporte'],
  agendamento: { exigirAtendimento: false },

  mensagens: {
    geral: 'Olá! Vi o site da Clínica Atlética e gostaria de agendar um atendimento.',
    area: (a: string) => `Olá! Vi o site da Clínica Atlética e gostaria de informações sobre ${a}.`,
    profissionais: 'Olá! Tenho interesse em conhecer o espaço da clínica para atendimentos.',
  },

  secoes: {
    atuacao: true,
    medico: true,
    clinica: true,
    comoFunciona: true,
    duvidas: true,
    profissionais: true,
    agendar: true,
    contato: true,
    ctaFinal: true,
  },
}

export const waLink = (msg: string = CONFIG.mensagens.geral) =>
  `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`

export const enderecoCompleto = () => {
  const e = CONFIG.endereco
  return `${e.rua}, ${e.bairro}, ${e.cidade} - ${e.uf}, ${e.cep}`
}

export const horaCurta = (h: string) => h.replace(':00', 'h').replace(':', 'h')
