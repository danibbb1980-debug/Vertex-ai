/**
 * Todos os dados do site ficam aqui.
 * Regra: campo vazio ('' / null / lista vazia) = o bloco correspondente NÃO aparece.
 */

export type Dia = 0 | 1 | 2 | 3 | 4 | 5 | 6; // 0 = domingo

export interface Horario {
  dias: Dia[];
  rotulo: string;
  abre: string | null; // "08:00"
  fecha: string | null; // "17:00"
}

export const CONFIG = {
  rascunho: true,
  siteUrl: 'https://giovana-rascunho.vercel.app',

  marca: 'Giovana Jeronimo',
  profissional: {
    nomeCompleto: 'Dra. Giovana Dominigueti Jeronimo',
    nomeCurto: 'Dra. Giovana',
    titulo: 'Fisioterapeuta',
    registro: 'CREFITO 3/341507-F',
    // Fotos enviadas pela profissional. Deixe '' para ocultar.
    fotoHero: '/img/giovana-jaleco',
    fotoSobre: '/img/giovana-blazer',
    fotoHeroAlt: 'Dra. Giovana Jeronimo, de jaleco branco, sorrindo',
    fotoSobreAlt: 'Retrato da Dra. Giovana Jeronimo, de blazer azul-marinho',
  },

  whatsapp: '5519991511571',
  whatsappExibicao: '(19) 99151-1571',
  instagram: { url: 'https://www.instagram.com/giovanadominigueti/', usuario: '@giovanadominigueti' },
  email: '',
  endereco: '', // atendimento somente a domicílio
  maps: { ligado: false, url: 'https://maps.app.goo.gl/gpi9BXffyo6JcDj99' },

  cidades: ['São João da Boa Vista', 'Águas da Prata'],
  uf: 'SP',

  horarios: [
    { dias: [1, 2, 3, 4], rotulo: 'Segunda a quinta', abre: '08:00', fecha: '17:00' },
    { dias: [5], rotulo: 'Sexta', abre: '08:00', fecha: '15:00' },
    { dias: [6, 0], rotulo: 'Sábado e domingo', abre: null, fecha: null },
  ] as Horario[],
  avisosHorario: ['O horário de cada visita é combinado pelo WhatsApp.', 'Horários podem variar em feriados.'],

  formacao: ['Graduação em Fisioterapia pela UNIFAE', 'Pós-graduação em Fisioterapia Domiciliar'],

  atendimentos: [
    {
      id: 'geriatrica',
      numero: '01',
      nome: 'Geriátrica',
      rotuloForm: 'Fisioterapia geriátrica',
      texto:
        'Fisioterapia voltada à pessoa idosa, com atenção à mobilidade, ao equilíbrio e à rotina dentro de casa, conforme avaliação individual.',
      mensagem: 'Olá! Vi o seu site e gostaria de informações sobre fisioterapia geriátrica em casa.',
    },
    {
      id: 'ortopedica',
      numero: '02',
      nome: 'Ortopédica',
      rotuloForm: 'Fisioterapia ortopédica',
      texto:
        'Fisioterapia voltada a músculos, ossos e articulações, com exercícios orientados no ambiente da própria casa, conforme avaliação individual.',
      mensagem: 'Olá! Vi o seu site e gostaria de informações sobre fisioterapia ortopédica em casa.',
    },
  ],

  mensagemGeral: 'Olá! Vi o seu site e gostaria de agendar uma avaliação.',

  agendamento: {
    exigirAtendimento: false,
    mensagemInicial: 'Olá! Vim pelo site e gostaria de solicitar uma avaliação.',
    // blocos de 1 h que terminam até o fechamento
    ultimoInicio: { 1: '16:00', 2: '16:00', 3: '16:00', 4: '16:00', 5: '14:00' } as Partial<Record<Dia, string>>,
    almoco: null as null | { inicio: string; fim: string },
  },

  secoes: {
    hero: true,
    atendimento: true,
    ondeAtendo: true,
    comoFunciona: true,
    sobre: true,
    duvidas: true,
    contato: true,
    agendar: true,
    ctaFinal: true,
  },
} as const;

export const waLink = (mensagem: string = CONFIG.mensagemGeral) =>
  `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(mensagem)}`;

export const cidadesTexto = CONFIG.cidades.join(' e ');
