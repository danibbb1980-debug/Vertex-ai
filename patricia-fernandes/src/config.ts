// Todos os dados do site ficam aqui.
// Regra: campo vazio ("" ou lista vazia) = o item não aparece na tela.

export type Periodo = 'Manhã' | 'Tarde' | 'Sem preferência';

export interface Horario {
  /** 0 = domingo ... 6 = sábado */
  dia: number;
  abre: string; // "08:00"
  fecha: string; // "18:00"
}

export const CONFIG = {
  /** Faixa "Rascunho para avaliação" + noindex. Ao publicar de verdade, mude para false
   *  e remova também o Disallow do robots.txt e o X-Robots-Tag de _headers e vercel.json. */
  rascunho: true,

  /** URL pública, sem barra no final. Usada em canonical, og:url e og:image. */
  siteUrl: 'https://patricia-rascunho.vercel.app',

  marca: {
    nome: 'Fisioclínica Patrícia Fernandes',
    nomeCurto: 'Patrícia Fernandes',
  },

  cidade: 'São João da Boa Vista',
  uf: 'SP',

  endereco: {
    rua: 'R. Campos Sales, 155',
    bairro: 'Centro',
    cidade: 'São João da Boa Vista',
    uf: 'SP',
    cep: '13870-231',
  },

  /** Somente números, com DDI e DDD. */
  whatsapp: '5519992936076',
  whatsappExibicao: '(19) 99293-6076',

  instagram: {
    url: 'https://www.instagram.com/fisioclinicapatriciafernandes/',
    usuario: '@fisioclinicapatriciafernandes',
  },

  /** Ainda não informado. Preencha para exibir. */
  email: '',

  profissional: {
    nome: 'Patrícia Fernandes',
    /** Ex.: "Dra." — só preencha com confirmação. */
    titulo: '',
    /** Ex.: "CREFITO-3/000000-F" — deve aparecer junto do nome quando preenchido. */
    crefito: '',
  },

  /** Foto da profissional (prefixo dos arquivos em public/fotos, com -480/-760 .avif/.webp).
   *  Vazio = a foto não aparece. */
  fotoProfissional: '/fotos/patricia',

  /** Dias e horários. Vazio = só aparece "Atendimento somente com hora marcada". */
  horarios: [] as Horario[],
  avisoHorario: 'Atendimento somente com hora marcada',

  /** Nomes que a própria clínica usa. */
  atendimentos: [
    {
      nome: 'Fisioterapia',
      texto:
        'Área da saúde dedicada ao movimento e à função do corpo. O que fazer em cada sessão é definido a partir da avaliação.',
    },
    {
      nome: 'Pilates terapêutico',
      texto:
        'Exercícios do método Pilates dentro do acompanhamento de fisioterapia, ajustados ao momento de cada pessoa.',
    },
  ],

  avaliacao: {
    nome: 'Avaliação individual',
    apelido: 'mapeamento corporal',
    texto:
      'É o primeiro encontro. Na clínica ele se chama mapeamento corporal: um tempo para conhecer sua história, sua rotina e o modo como você se movimenta hoje.',
  },

  agendamento: {
    exigirAtendimento: false,
    opcoes: [
      'Avaliação individual (mapeamento corporal)',
      'Fisioterapia',
      'Pilates terapêutico',
      'Ainda não sei, quero conversar',
    ],
    periodos: ['Manhã', 'Tarde', 'Sem preferência'] as Periodo[],
  },

  mensagens: {
    geral:
      'Olá! Vi o site da Fisioclínica Patrícia Fernandes e gostaria de agendar um atendimento.',
    agendamento: 'Olá! Vim pelo site e gostaria de solicitar um agendamento.',
  },

  /** Liga/desliga cada seção. Seções sem conteúdo também somem sozinhas. */
  secoes: {
    atendimento: true,
    clinica: true,
    comoFunciona: true,
    duvidas: true,
    contato: true,
    agendar: true,
    ctaFinal: true,
  },

  etapas: [
    {
      titulo: 'Contato pelo WhatsApp',
      texto: 'Você manda uma mensagem e combina com a clínica o dia da avaliação.',
    },
    {
      titulo: 'Avaliação individual',
      texto: 'O mapeamento corporal: conversa sobre sua história e observação de como você se movimenta.',
    },
    {
      titulo: 'Plano explicado com clareza',
      texto: 'Antes de começar, você entende o que será feito, com que frequência e por quê.',
    },
    {
      titulo: 'Acompanhamento',
      texto: 'As sessões são revistas ao longo do caminho, e o plano muda quando for preciso.',
    },
  ],

  duvidas: [
    {
      p: 'O que é fisioterapia, em termos gerais?',
      r: 'É a área da saúde que cuida do movimento e da função do corpo. O fisioterapeuta avalia, planeja e acompanha exercícios e outros recursos de acordo com a necessidade de cada pessoa.',
    },
    {
      p: 'O que é Pilates terapêutico?',
      r: 'É o uso dos exercícios do método Pilates dentro de um acompanhamento de fisioterapia. Os exercícios são escolhidos e ajustados para o momento de cada pessoa.',
    },
    {
      p: 'O que quer dizer “foco em coluna”?',
      r: 'Que boa parte dos atendimentos da clínica envolve a coluna. Mesmo assim, todo atendimento começa pela avaliação individual.',
    },
    {
      p: 'Preciso de indicação médica?',
      r: 'Isso é conversado no contato e na avaliação. Se você já tiver pedido médico, exames ou laudos, leve no primeiro encontro.',
    },
    {
      p: 'Como é a primeira avaliação?',
      r: 'É o mapeamento corporal: um encontro individual para conhecer sua história, sua rotina e o modo como você se movimenta. Depois dele, a Patrícia explica o que propõe.',
    },
    {
      p: 'O que levar no primeiro dia?',
      r: 'Roupa confortável, que permita se movimentar, e exames ou documentos de saúde que você já tenha.',
    },
    {
      p: 'Quantas sessões vou precisar?',
      r: 'Depende de cada caso. Isso é combinado na avaliação.',
    },
    {
      p: 'Como agendar?',
      r: 'Pelo WhatsApp (19) 99293-6076 ou pelo formulário desta página, que monta a mensagem para você. A clínica confirma o dia e o horário pela conversa.',
    },
    {
      p: 'Quais são os horários?',
      r: 'O atendimento é somente com hora marcada. Dias e horários são combinados pelo WhatsApp.',
    },
    {
      p: 'Onde fica a clínica?',
      r: 'Na R. Campos Sales, 155, Centro, São João da Boa Vista - SP, CEP 13870-231.',
    },
  ],
};

export type Config = typeof CONFIG;

// ---------- utilidades derivadas ----------

export const enderecoLinha = () => {
  const e = CONFIG.endereco;
  return [e.rua, e.bairro, `${e.cidade} - ${e.uf}`, e.cep].filter(Boolean).join(', ');
};

export const mapsUrl = () =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(enderecoLinha())}`;

export const waUrl = (mensagem: string = CONFIG.mensagens.geral) =>
  `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(mensagem)}`;

/** Nome + título + CREFITO, só com o que estiver preenchido. */
export const profissionalLinha = () => {
  const p = CONFIG.profissional;
  const nome = [p.titulo, p.nome].filter(Boolean).join(' ');
  return p.crefito ? `${nome} · ${p.crefito}` : nome;
};
