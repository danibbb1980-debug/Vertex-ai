// Todos os dados do site ficam aqui. Campo vazio ou ausente = o bloco não aparece.

export type Foto = { src: string; largura: number; altura: number; alt: string; legenda?: string }
type Profissional = { nome: string; registro: string; formacao?: string }

const foto = (nome: string, larguras: [number, number], alturas: [number, number], alt: string, legenda?: string): Foto & { srcSet: string } => ({
  src: `/fotos/${nome}-${larguras[0]}.webp`,
  srcSet: `/fotos/${nome}-${larguras[0]}.webp ${larguras[0]}w, /fotos/${nome}-${larguras[1]}.webp ${larguras[1]}w`,
  largura: larguras[1],
  altura: alturas[1],
  alt,
  legenda,
})

export const CONFIG = {
  /** Faixa "Rascunho para avaliação" no topo. Desligue quando o conteúdo for aprovado. */
  rascunho: true,
  siteUrl: 'https://fluir-rascunho.vercel.app',

  marca: 'Fluir Pilates e Fisioterapia',
  whatsapp: '553199580389',
  whatsappExibicao: '(31) 9958-0389',
  mensagemWhatsapp: 'Olá! Vi o site da Fluir e gostaria de agendar um atendimento.',
  instagram: { url: 'https://www.instagram.com/fluir_fisio_/', usuario: '@fluir_fisio_' },
  email: '',

  endereco: {
    rua: 'R. Antônio Bernardino Muniz, 173',
    complemento: 'Loja 105',
    edificio: 'Ed. Garden Center Business',
    bairro: 'Arcádia',
    cidade: 'Contagem',
    uf: 'MG',
    cep: '32040-630',
    maps: 'https://maps.app.goo.gl/ptcL1NvPHKsJRR9B8',
  },

  /** Exibição dos horários. */
  horarios: [
    { dias: 'Segunda a quinta', faixas: ['06h às 12h', '14h às 20h'] },
    { dias: 'Sexta', faixas: ['06h às 12h'] },
    { dias: 'Sábado e domingo', faixas: [] as string[] },
  ],
  avisoHorarios: 'Horários podem variar em feriados.',

  /** Horários de início sugeridos no formulário, por dia da semana (0 = domingo). Sem bloqueio de horários ocupados. */
  agenda: {
    0: [],
    1: [6, 7, 8, 9, 10, 11, 14, 15, 16, 17, 18, 19],
    2: [6, 7, 8, 9, 10, 11, 14, 15, 16, 17, 18, 19],
    3: [6, 7, 8, 9, 10, 11, 14, 15, 16, 17, 18, 19],
    4: [6, 7, 8, 9, 10, 11, 14, 15, 16, 17, 18, 19],
    5: [6, 7, 8, 9, 10, 11],
    6: [],
  } as Record<number, number[]>,

  atendimentos: [
    { nome: 'Pilates', texto: 'Método de exercícios com foco em controle do movimento, respiração e postura.' },
    { nome: 'Fisioterapia', texto: 'Avaliação individual e acompanhamento de reabilitação, conforme cada caso.' },
  ],
  primeiroPasso: {
    nome: 'Avaliação individual',
    texto: 'Uma conversa e uma avaliação do movimento, para entender o que faz sentido no seu caso.',
  },

  agendamento: {
    exigirAtendimento: false,
    opcoes: ['Avaliação de fisioterapia', 'Pilates', 'Ainda não sei, quero conversar'],
    mensagemInicial: 'Olá! Vim pelo site da Fluir e gostaria de solicitar um agendamento.',
  },

  /** Profissionais: preencha nome e registro no CREFITO para exibir. Vazio = nada aparece. */
  profissionais: [] as Profissional[],
  /** Foto da profissional (autorizada). Vazio = nada aparece. */
  foto: '',

  fotos: {
    studio: foto('studio', [720, 1160], [480, 774], 'Estúdio de Pilates da Fluir, com reformer, cadillac, barril e bolas, em piso claro sob uma escada.', 'Estúdio de Pilates'),
    sala: foto('sala', [720, 1115], [962, 1489], 'Sala de atendimento com maca cinza, armários em padrão mármore e mesa de trabalho.', 'Sala de atendimento'),
    recepcao: foto('recepcao', [720, 1160], [958, 1543], 'Recepção com balcão de madeira, banquetas e banco com nichos para calçados.', 'Recepção'),
    fachada: foto('fachada', [720, 1159], [659, 1061], 'Fachada da Fluir: letreiro preto com o nome em dourado acima das portas de vidro, no número 173.', 'Fachada no número 173'),
  },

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
}

export const enderecoLinha = () => {
  const e = CONFIG.endereco
  return `${e.rua}, ${e.complemento}, ${e.bairro}, ${e.cidade} - ${e.uf}, ${e.cep}`
}
