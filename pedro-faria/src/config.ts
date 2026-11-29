/**
 * Todos os dados do site ficam aqui.
 * Regra: campo vazio ("" ou lista vazia) = o bloco correspondente NÃO aparece.
 */

export type DiaSemana = 0 | 1 | 2 | 3 | 4 | 5 | 6 // 0 = domingo

export interface Horario {
  dias: DiaSemana[]
  rotulo: string
  abre: string // "07:00"
  fecha: string // "18:00"
}

export interface Area {
  id: string
  titulo: string
  descricao: string
  /** complemento da mensagem do WhatsApp: "fisioterapia ortopédica" */
  mensagem: string
}

export const CONFIG = {
  /** Faixa "Rascunho para avaliação" + noindex. */
  rascunho: true,

  /** URL pública absoluta (canonical, og:url, og:image). Nunca localhost. */
  siteUrl: 'https://pedrofaria-rascunho.vercel.app',

  nome: 'Dr. Pedro Faria',
  nomeCurto: 'Pedro Faria',
  titulo: 'Fisioterapeuta',
  registro: 'CREFITO 396958-F',
  assinatura: 'Reabilitação, desempenho e qualidade de vida.',
  cidade: 'Poços de Caldas',
  uf: 'MG',

  whatsapp: '5535999049989',
  whatsappExibicao: '(35) 99904-9989',
  instagram: 'https://www.instagram.com/fisiopedrofaria/',
  instagramUsuario: '@fisiopedrofaria',
  email: '',

  /** Endereço do consultório. Vazio = sem mapa, sem "Como chegar". */
  endereco: '',
  mapsUrl: '',

  horarios: [
    { dias: [1, 2, 3, 4, 5], rotulo: 'Segunda a sexta', abre: '07:00', fecha: '18:00' },
    { dias: [6], rotulo: 'Sábado', abre: '07:00', fecha: '12:00' },
  ] as Horario[],
  avisoHorarios: 'Horários podem variar em feriados.',

  profissional: {
    nome: 'Dr. Pedro Faria',
    titulo: 'Fisioterapeuta',
    registro: 'CREFITO 396958-F',
    /** Foto principal (hero). Vazio = só tipografia. */
    foto: '/fotos/pedro-perfil.webp',
    /** versão leve para o celular (opcional) */
    fotoPequena: '/fotos/pedro-perfil-288.webp',
    fotoAlt: 'Retrato do Dr. Pedro Faria, fisioterapeuta, sorrindo',
    /** Foto da seção "Sobre". Vazio = só tipografia e a silhueta da articulação. */
    fotoSobre: '/fotos/pedro-jaleco.webp',
    fotoSobreAlt: 'Dr. Pedro Faria de jaleco branco',
  },

  sobre: {
    frase: 'Mineiro, ciclista e apaixonado pela ortopedia.',
    complemento:
      'Fisioterapeuta em Poços de Caldas, com atuação em ortopedia, fisioterapia desportiva e traumato-ortopedia.',
  },

  areas: [
    {
      id: 'ortopedia',
      titulo: 'Ortopedia',
      descricao:
        'Fisioterapia voltada ao sistema musculoesquelético, como articulações, músculos e tendões, conforme avaliação individual.',
      mensagem: 'fisioterapia ortopédica',
    },
    {
      id: 'desportiva',
      titulo: 'Desportiva',
      descricao:
        'Fisioterapia voltada a quem pratica atividade física ou esporte, do treino amador ao regular, conforme avaliação individual.',
      mensagem: 'fisioterapia desportiva',
    },
    {
      id: 'traumatologia',
      titulo: 'Traumatologia',
      descricao:
        'Fisioterapia voltada à reabilitação após lesões ou cirurgias ortopédicas, conforme avaliação individual.',
      mensagem: 'fisioterapia traumato-ortopédica',
    },
  ] as Area[],

  /** Opções do select "Atendimento desejado" (antes das duas opções fixas). */
  atendimentos: [
    'Fisioterapia ortopédica',
    'Fisioterapia desportiva',
    'Fisioterapia traumato-ortopédica',
  ],

  agendamento: {
    exigirAtendimento: false,
    mensagemInicial: 'Olá, Dr. Pedro! Vim pelo site e gostaria de solicitar um agendamento.',
  },

  mensagemGeral: 'Olá, Dr. Pedro! Vi o seu site e gostaria de agendar um atendimento.',

  secoes: {
    atuacao: true,
    sobre: true,
    atendimento: true,
    comoFunciona: true,
    agendar: true,
    duvidas: true,
    contato: true,
    ctaFinal: true,
  },

  faq: [
    {
      p: 'O que é fisioterapia, em termos gerais?',
      r: 'É a área da saúde que avalia e acompanha a função e o movimento do corpo. O que entra em cada atendimento é definido depois da avaliação.',
    },
    {
      p: 'O que é fisioterapia desportiva, em termos gerais?',
      r: 'É a fisioterapia aplicada a quem pratica atividade física ou esporte, considerando a rotina de treino de cada pessoa. A indicação depende de avaliação individual.',
    },
    {
      p: 'E fisioterapia traumato-ortopédica?',
      r: 'É a fisioterapia voltada a músculos, ossos, articulações e tendões, inclusive após lesões ou cirurgias ortopédicas. Cada caso é avaliado individualmente.',
    },
    {
      p: 'Preciso de indicação médica para agendar?',
      r: 'Se você tiver um pedido médico ou exames, leve no dia. Se não tiver, converse pelo WhatsApp: isso é combinado na avaliação.',
    },
    {
      p: 'Como agendar?',
      r: 'Pelo WhatsApp (35) 99904-9989, direto ou pelo formulário desta página, que monta a mensagem para você. O Dr. Pedro confirma a disponibilidade pela conversa.',
    },
    {
      p: 'Quais são os horários de atendimento?',
      r: 'Segunda a sexta, das 07h às 18h, e sábado, das 07h às 12h. Domingo não há atendimento. Os horários podem variar em feriados.',
    },
    {
      p: 'Onde é o atendimento?',
      r: 'Em Poços de Caldas - MG. O local do atendimento é informado ao combinar o horário pelo WhatsApp.',
    },
    {
      p: 'Quanto tempo dura o acompanhamento?',
      r: 'Varia de pessoa para pessoa. A frequência e a duração são combinadas na avaliação e revistas ao longo do acompanhamento.',
    },
    {
      p: 'O que levar na primeira avaliação?',
      r: 'Se tiver, leve exames e pedidos médicos recentes. Roupas confortáveis ajudam. Outros detalhes são combinados pelo WhatsApp.',
    },
    {
      p: 'O formulário do site agenda a consulta?',
      r: 'Não. Ele apenas abre o WhatsApp com a sua solicitação pronta. O horário só fica marcado depois que o Dr. Pedro confirma a disponibilidade.',
    },
  ],
}

export const temTexto = (v: unknown): v is string => typeof v === 'string' && v.trim().length > 0

export function linkWhatsApp(mensagem: string = CONFIG.mensagemGeral) {
  return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(mensagem)}`
}

export function linkWhatsAppArea(area: Area) {
  return linkWhatsApp(`Olá, Dr. Pedro! Vi o seu site e gostaria de informações sobre ${area.mensagem}.`)
}

export const registroCompleto = `${CONFIG.titulo} · ${CONFIG.registro}`
export const local = `${CONFIG.cidade} - ${CONFIG.uf}`
