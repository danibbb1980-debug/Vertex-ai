// Todos os dados do site ficam aqui. Campo vazio ("" ou []) = o bloco não aparece.
export type Dia = 0 | 1 | 2 | 3 | 4 | 5 | 6; // 0 = domingo

export const CONFIG = {
  rascunho: true,
  siteUrl: 'https://vanderson-rascunho.vercel.app',
  marca: 'Vanderson Lopes · Nutricionista',

  profissional: {
    nome: 'Vanderson Lopes',
    titulo: 'Nutricionista',
    registro: 'CRN-9 23008',
    formacao: 'Centro Universitário UNA, 2019',
    // Foto vertical com fundo transparente (recortada do story enviado). Vazio = layout sem foto.
    foto: '/img/vanderson.webp',
    fotoPequena: '/img/vanderson-sm.webp',
    fotoLargura: 760,
    fotoAltura: 976,
  },

  whatsapp: '5531999186286',
  whatsappExibicao: '(31) 99918-6286',
  instagram: { url: 'https://www.instagram.com/nutrivanderson', usuario: '@nutrivanderson' },
  email: '',

  endereco: {
    rua: 'R. Tamarindos, 54',
    bairro: 'Eldorado',
    cidade: 'Contagem',
    uf: 'MG',
    cep: '32310-210',
    mapa: 'https://maps.app.goo.gl/1uMkpjw6cboH9Fi58',
  },

  horarios: [
    { dias: 'Segunda a sexta', abre: '08h', fecha: '20h' },
    { dias: 'Sábado', abre: '08h', fecha: '15h' },
    { dias: 'Domingo', abre: '', fecha: '' },
  ],
  horariosNota: 'Horários podem variar em feriados.',

  // Blocos de 1 hora oferecidos no formulário (preferência, não agenda real)
  agenda: {
    1: { inicio: 8, fim: 19 }, 2: { inicio: 8, fim: 19 }, 3: { inicio: 8, fim: 19 },
    4: { inicio: 8, fim: 19 }, 5: { inicio: 8, fim: 19 }, 6: { inicio: 8, fim: 14 },
  } as Partial<Record<Dia, { inicio: number; fim: number }>>,
  almoco: null as null | { inicio: number; fim: number },

  areas: ['Nutrição clínica', 'Nutrição esportiva', 'Nutrição aplicada à estética', 'Emagrecimento', 'Hipertrofia', 'Nutrição aplicada ao exercício'],

  atendimentos: [
    { nome: 'Consulta nutricional esportiva', modo: 'Presencial ou online', texto: 'Plano alimentar montado a partir da sua rotina de treino, dos seus horários e do que você come hoje.' },
    { nome: 'Consulta clínica com exames', modo: 'Presencial ou online', texto: 'Solicitação e leitura de exames de sangue de check-up, com orientação sobre reposição de nutrientes.' },
    { nome: 'Prescrição de suplementos', modo: 'Quando indicada', texto: 'A suplementação entra no plano somente se a avaliação mostrar necessidade.' },
  ],

  avaliacoes: [
    { nome: 'Calorimetria indireta', texto: 'Mede o gasto de energia do corpo em repouso a partir do oxigênio consumido e do gás carbônico expirado. O número ajuda a calcular as calorias do plano com base no seu corpo, e não só em fórmulas.' },
    { nome: 'Bioimpedância', texto: 'Estima a composição corporal (massa de gordura, massa magra e água) com uma corrente elétrica de baixa intensidade, que não se sente.' },
    { nome: 'Dobras cutâneas', texto: 'Com um adipômetro, mede a espessura da gordura sob a pele em pontos definidos do corpo. Repetida ao longo do acompanhamento, mostra como a composição muda.' },
  ],

  // Experiência profissional: aguardando confirmação do Vanderson para exibir.
  exibirExperiencia: false,
  experiencia: [
    { ano: '2019', local: 'Hospital da Polícia Militar de MG' },
    { ano: '2018', local: 'Postos de saúde da região da Pampulha' },
    { ano: '2018', local: 'Consultórios de nutrição clínica esportiva' },
  ],

  etapas: [
    { titulo: 'Contato pelo WhatsApp', texto: 'Você escolhe consulta presencial ou online e combina o dia com o consultório.' },
    { titulo: 'Avaliação', texto: 'Conversa sobre rotina, treino e histórico, mais as medidas indicadas para o seu caso.' },
    { titulo: 'Plano alimentar', texto: 'Um plano com os alimentos que fazem sentido para você e os horários que você consegue cumprir.' },
    { titulo: 'Acompanhamento', texto: 'Retornos para medir de novo, ver o que funcionou e ajustar o plano.' },
  ],

  modalidades: ['Consulta presencial', 'Consulta online', 'Avaliação (calorimetria ou bioimpedância)', 'Ainda não sei, quero conversar'],

  mensagens: {
    geral: 'Olá, Vanderson! Vi o seu site e gostaria de agendar uma consulta.',
    presencial: 'Olá, Vanderson! Vi o seu site e gostaria de agendar uma consulta presencial.',
    online: 'Olá, Vanderson! Vi o seu site e gostaria de agendar uma consulta online.',
    formulario: 'Olá, Vanderson! Vim pelo site e gostaria de solicitar uma consulta.',
  },

  secoes: {
    atendimento: true, avaliacoes: true, sobre: true, comoFunciona: true,
    contato: true, duvidas: true, agendar: true, ctaFinal: true,
  },
};

export const wa = (texto: string = CONFIG.mensagens.geral) =>
  `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(texto)}`;

export const enderecoLinha = () => {
  const e = CONFIG.endereco;
  return [e.rua, e.bairro, `${e.cidade} - ${e.uf}`].filter(Boolean).join(', ');
};
