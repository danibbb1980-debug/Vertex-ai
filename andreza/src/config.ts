/**
 * Todos os dados do site ficam aqui.
 * Regra: campo vazio ("" ou lista vazia) = o componente não aparece na tela.
 */

export type DiaSemana = 0 | 1 | 2 | 3 | 4 | 5 | 6 // 0 = domingo

export const CONFIG = {
  /** Faixa "Rascunho para avaliação" no topo. Coloque false para desligar. */
  rascunho: true,

  /** URL pública definitiva (sem barra no final). Usada no canonical e no Open Graph. */
  siteUrl: 'https://andreza-rascunho.vercel.app',

  marca: {
    linhaLeve: 'Fisioclínica',
    linhaForte: 'Andreza Poveda',
    descritor: ['Fisioterapia', 'Saúde', 'Bem-estar'],
    cidade: 'São João da Boa Vista - SP',
  },

  profissional: {
    nome: 'Andreza Poveda',
    /** Ex.: "Dra." — só aparece quando preenchido. */
    titulo: '',
    /** Ex.: "CREFITO-3/000000-F" — só aparece quando preenchido. */
    crefito: '',
    foto: {
      src480: '/img/andreza-480',
      src800: '/img/andreza-800',
      alt: 'Andreza Poveda no espaço de atendimento da clínica, em São João da Boa Vista.',
    },
  },

  whatsapp: '5519997251578',
  whatsappExibicao: '(19) 99725-1578',
  mensagemWhatsapp:
    'Olá! Vi o site da Fisioclínica Andreza Poveda e gostaria de agendar um atendimento.',

  email: 'andrezapoveda@gmail.com',

  instagram: {
    url: 'https://www.instagram.com/andrezaaugustapennacchipove/',
    usuario: '@andrezaaugustapennacchipove',
  },

  endereco: {
    rua: 'R. Carlos Gomes, 80',
    bairro: 'Vila Conrado',
    cidade: 'São João da Boa Vista',
    uf: 'SP',
    cep: '13870-239',
    mapsUrl: 'https://maps.app.goo.gl/7CZPSj2dai61EFuM9',
  },

  horarios: {
    dias: [1, 2, 3, 4, 5] as DiaSemana[],
    abre: '07:30',
    fecha: '19:30',
    /** Ex.: { inicio: '12:00', fim: '13:00' }. null = sem pausa informada. */
    almoco: null as null | { inicio: string; fim: string },
    resumo: [
      { dias: 'Segunda a sexta', horas: '07h30 às 19h30' },
      { dias: 'Sábado', horas: 'Fechado' },
      { dias: 'Domingo', horas: 'Fechado' },
    ],
    aviso: 'Horários podem variar em feriados.',
  },

  /** Áreas de atendimento (aparecem no select do formulário). */
  atendimentos: ['Fisioterapia'],

  /** Serviços a divulgar, só pelo nome. Vazio até a clínica confirmar. */
  servicosAdicionais: [] as string[],

  agendamento: {
    exigirAtendimento: false,
    opcoesFixas: ['Primeira avaliação de fisioterapia', 'Fisioterapia', 'Ainda não sei, quero conversar'],
    mensagemInicial: 'Olá! Vim pelo site e gostaria de solicitar um agendamento.',
    limiteObservacoes: 300,
  },

  /** Liga/desliga cada seção. */
  secoes: {
    atendimento: true,
    quemAtende: true,
    clinica: true,
    comoFunciona: true,
    duvidas: true,
    agendar: true,
    contato: true,
    ctaFinal: true,
  },
}

export function linkWhatsapp(mensagem: string = CONFIG.mensagemWhatsapp) {
  return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(mensagem)}`
}

export function nomeProfissional() {
  const p = CONFIG.profissional
  return [p.titulo, p.nome].filter(Boolean).join(' ')
}

export const enderecoLinha = `${CONFIG.endereco.rua}, ${CONFIG.endereco.bairro}, ${CONFIG.endereco.cidade} - ${CONFIG.endereco.uf}, ${CONFIG.endereco.cep.replace('-', '\u2011')}`
