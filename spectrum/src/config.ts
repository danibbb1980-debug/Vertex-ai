// Todos os dados do site ficam aqui. Campo vazio ("" ou []) = o elemento não aparece.

export type Dia = 0 | 1 | 2 | 3 | 4 | 5 | 6 // 0 = domingo

export interface Area {
  id: string
  nome: string
  frase: string
}

export interface Profissional {
  nome: string
  titulo: string
  registro: string // ex.: "CREFITO-4 000000-F"
  area: string
}

export interface Foto {
  src: string
  alt: string
  largura: number
  altura: number
}

export const CONFIG = {
  rascunho: true,
  siteUrl: 'https://spectrum-rascunho.vercel.app',

  marca: 'Spectrum Re-habilitar',
  nomePublico: 'Clínica Spectrum',
  instagram: 'https://www.instagram.com/spectrum_rehabilitar/',
  instagramUsuario: '@spectrum_rehabilitar',

  whatsapp: '5531971582674',
  whatsappExibicao: '(31) 9 7158-2674',
  telefone: '(31) 3565-4815',
  telefoneLink: '+553135654815',
  email: '',

  mensagemWhatsapp: 'Olá! Vi o site da Spectrum Re-habilitar e gostaria de agendar um atendimento.',

  endereco: {
    rua: 'R. Manoel Alves, 137',
    bairro: 'Centro',
    cidade: 'Contagem',
    uf: 'MG',
    cep: '32041-400',
    mapsUrl: 'https://maps.app.goo.gl/7HHxqj4p4oaf4BCw6',
  },

  horarios: [
    { dias: 'Segunda a sexta', horas: '08h às 18h' },
    { dias: 'Sábado', horas: '08h às 13h' },
    { dias: 'Domingo', horas: 'Fechado' },
  ],
  avisoHorarios: 'Os horários podem variar em feriados.',

  // Blocos de 1 hora oferecidos no formulário (início do último bloco incluído).
  agenda: {
    0: null,
    1: { inicio: 8, fim: 17 },
    2: { inicio: 8, fim: 17 },
    3: { inicio: 8, fim: 17 },
    4: { inicio: 8, fim: 17 },
    5: { inicio: 8, fim: 17 },
    6: { inicio: 8, fim: 12 },
  } as Record<Dia, { inicio: number; fim: number; almoco?: [number, number] } | null>,

  agendamento: {
    exigirAtendimento: false,
  },

  // A ordem segue os cinco pontos da órbita, no sentido horário a partir do alto à direita.
  atendimentos: [
    {
      id: 'fono',
      nome: 'Fonoaudiologia',
      frase: 'Área que cuida da comunicação: fala, linguagem, voz e audição, e também da deglutição.',
    },
    {
      id: 'psico',
      nome: 'Psicologia',
      frase: 'Área que estuda as emoções e o comportamento, e acompanha cada pessoa por meio da escuta.',
    },
    {
      id: 'fisio',
      nome: 'Fisioterapia ortopédica e neurológica',
      frase: 'Área que trabalha o movimento do corpo, olhando para músculos, articulações e sistema nervoso.',
    },
    {
      id: 'nutri',
      nome: 'Nutrição',
      frase: 'Área que orienta a alimentação de acordo com a rotina, a fase da vida e as necessidades de cada pessoa.',
    },
    {
      id: 'psicoped',
      nome: 'Psicopedagogia',
      frase: 'Área que acompanha o processo de aprendizagem e a forma como cada pessoa aprende.',
    },
  ] as Area[],

  primeiroPasso: {
    nome: 'Avaliação individual',
    frase: 'Todo atendimento começa por uma conversa e uma avaliação, para entender a necessidade de cada pessoa.',
  },

  convenios: [
    'Postal Saúde',
    'Copass Saúde',
    'Cemig Saúde',
    'Amagis Saúde',
    'AMMP',
    'IPSM',
    'Stellantis',
    'Cassi',
    'Unimed Belo Horizonte',
    'Geap Saúde',
    'Medprev',
    'Saúde Petrobras',
    'Aberta Saúde',
    'UsiSaúde',
    'Aspemg',
  ],
  notaConvenios: 'A cobertura varia por convênio e por área de atendimento. Confirme pelo WhatsApp.',

  // Nomes, títulos e registros não informados: nada aparece enquanto estiver vazio.
  profissionais: [
    { nome: '', titulo: '', registro: '', area: 'Fonoaudiologia' },
    { nome: '', titulo: '', registro: '', area: 'Psicologia' },
    { nome: '', titulo: '', registro: '', area: 'Fisioterapia' },
    { nome: '', titulo: '', registro: '', area: 'Nutrição' },
    { nome: '', titulo: '', registro: '', area: 'Psicopedagogia' },
  ] as Profissional[],

  // Fotos do espaço (perfil da clínica no Google). Lista vazia = a galeria não aparece.
  fotoClinica: [
    { src: '/fotos/recepcao.webp', alt: 'Recepção da clínica: logo Spectrum na parede, balcão branco e três cadeiras verde-água', largura: 924, altura: 1116 },
    { src: '/fotos/sala-atendimento.webp', alt: 'Sala de atendimento com sofá claro, mesa de trabalho e janela', largura: 924, altura: 1065 },
    { src: '/fotos/espaldar.webp', alt: 'Sala com espaldar de madeira, faixas elásticas e bolas de exercício', largura: 924, altura: 1280 },
    { src: '/fotos/sala-fisioterapia.webp', alt: 'Sala com maca baixa, bancada e materiais de apoio', largura: 624, altura: 1116 },
    { src: '/fotos/fachada.webp', alt: 'Fachada da clínica na Rua Manoel Alves, com a placa Spectrum Re-habilitar', largura: 924, altura: 1108 },
  ] as Foto[],

  secoes: {
    atendimento: true,
    clinica: true,
    convenios: true,
    profissionais: true,
    comoFunciona: true,
    duvidas: true,
    agendar: true,
    contato: true,
    ctaFinal: true,
  },
}

export const waLink = (texto: string = CONFIG.mensagemWhatsapp) =>
  `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(texto)}`

export const enderecoCompleto = () => {
  const e = CONFIG.endereco
  return `${e.rua}, ${e.bairro}, ${e.cidade} - ${e.uf}, ${e.cep}`
}
