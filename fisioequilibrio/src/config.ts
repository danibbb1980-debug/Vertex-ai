// Todos os dados do site ficam aqui. Campo vazio ("" ou lista vazia) = não aparece na tela.

export type Profissional = {
  nome: string
  titulo: string
  crefito: string
  /** Nome de um arquivo em referencias/fotos (sem extensão). Vazio = sem foto. */
  foto: string
}

export type Contato = { nome: string; whatsapp: string; exibicao: string }

export const CONFIG = {
  rascunho: true,
  siteUrl: 'https://fisioequilibrio-rascunho.vercel.app',

  marca: 'FisioEquilíbrio',
  descritor: 'Fisioterapia & Pilates',
  lema: 'Movimento é vida.',
  cidade: 'São João da Boa Vista',
  uf: 'SP',

  whatsapp: '5519989112139',
  contatos: [
    { nome: 'Erika', whatsapp: '5519989112139', exibicao: '(19) 98911-2139' },
    { nome: 'Ana Carolina', whatsapp: '5519991451072', exibicao: '(19) 99145-1072' },
  ] as Contato[],
  instagram: { url: 'https://www.instagram.com/fisioequilibrio.pilates/', usuario: '@fisioequilibrio.pilates' },
  email: '',

  endereco: {
    rua: 'R. Santa Maria, 46',
    bairro: 'Vila Brasil',
    cidade: 'São João da Boa Vista',
    uf: 'SP',
    cep: '13875-029',
    detalhe: 'Acessibilidade e estacionamento gratuito na rua',
  },
  /** Link oficial do Google Maps; vazio = usa a busca pelo endereço. */
  mapsUrl: '',

  horarios: {
    // 0 = domingo ... 6 = sábado. null = fechado.
    dias: {
      0: null,
      1: { abre: '08:00', fecha: '19:00' },
      2: { abre: '08:00', fecha: '19:00' },
      3: { abre: '08:00', fecha: '19:00' },
      4: { abre: '08:00', fecha: '19:00' },
      5: { abre: '08:00', fecha: '19:00' },
      6: null,
    } as Record<number, { abre: string; fecha: string } | null>,
    almoco: null as { inicio: string; fim: string } | null,
    resumo: [
      { dias: 'Segunda a sexta', horas: '08h às 19h' },
      { dias: 'Sábado e domingo', horas: 'Fechado' },
    ],
    aviso: 'Horários podem variar em feriados.',
  },

  servicos: [
    {
      nome: 'Fisioterapia',
      chave: 'fisioterapia',
      frase: 'Atendimento individual conduzido por fisioterapeuta, sempre a partir de uma avaliação.',
    },
    {
      nome: 'Pilates',
      chave: 'Pilates',
      frase: 'Exercícios nos aparelhos do estúdio e no solo, com orientação de fisioterapeuta durante a aula.',
    },
    {
      nome: 'Pré e pós-operatório',
      chave: 'pré e pós-operatório',
      frase: 'Acompanhamento fisioterapêutico antes e depois de uma cirurgia, alinhado à orientação médica.',
    },
  ],
  primeiroPasso: 'Avaliação fisioterapêutica',
  recursos: ['Liberação miofascial', 'Massagem terapêutica', 'Drenagem linfática', 'Ventosaterapia', 'Bambuterapia'],

  profissionais: [
    { nome: 'Dra. Erika Candido Heto', titulo: 'Fisioterapeuta', crefito: 'CREFITO-3/428542-F', foto: '' },
    { nome: 'Dra. Ana Carolina Domiciano', titulo: 'Fisioterapeuta', crefito: 'CREFITO-3/253716-F', foto: '' },
  ] as Profissional[],
  /** Foto em grupo da equipe (arquivo em referencias/fotos). Vazio = não aparece. */
  fotoEquipe: 'equipe',
  /** Foto da fachada usada na seção "A clínica". */
  fotoFachada: 'fachada',
  /** Foto principal do topo. */
  fotoHero: 'sala-aparelhos',

  /** Texto alternativo das fotos. Foto nova sem legenda aqui recebe um texto genérico. */
  legendas: {
    fachada: 'Fachada da FisioEquilíbrio, com a placa da clínica e a vaga acessível em frente',
    'sala-aparelhos': 'Salão de Pilates com cadillac, ladder barrel, reformer e bolas presas à parede',
    'exercicio-barril-1': 'Exercício de Pilates de quatro apoios sobre o ladder barrel',
    'recepcao-banner': 'Entrada da clínica com o banner de serviços e a chair de Pilates ao fundo',
    equipe: 'As fisioterapeutas da FisioEquilíbrio no estúdio, ao lado do cadillac',
    chair: 'Chair de Pilates em primeiro plano, com cadillac e ladder barrel ao fundo',
    'exercicio-barril-2': 'Exercício de extensão sobre o ladder barrel, com uma bola pequena entre os pés',
  } as Record<string, string>,

  atendimentos: ['Avaliação fisioterapêutica', 'Fisioterapia', 'Pilates', 'Pré e pós-operatório'],
  agendamento: { exigirAtendimento: false },

  secoes: {
    servicos: true,
    espaco: true,
    clinica: true,
    equipe: true,
    comoFunciona: true,
    duvidas: true,
    contato: true,
    agendar: true,
    ctaFinal: true,
  },
}

export const enderecoCompleto = (() => {
  const e = CONFIG.endereco
  return [e.rua, e.bairro, `${e.cidade} - ${e.uf}`, e.cep].filter(Boolean).join(', ')
})()

export const mapsLink =
  CONFIG.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(enderecoCompleto)}`

export const wa = (texto: string, numero: string = CONFIG.whatsapp) =>
  `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`

export const MSG_GERAL = 'Olá! Vi o site da FisioEquilíbrio e gostaria de agendar um atendimento.'
export const msgServico = (s: string) =>
  `Olá! Vi o site da FisioEquilíbrio e gostaria de informações sobre ${s}.`
