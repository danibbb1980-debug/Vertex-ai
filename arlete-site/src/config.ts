/**
 * Todos os dados do site ficam aqui.
 * Campo vazio ("" ou lista vazia) = o bloco correspondente não aparece no site.
 */

export type Foto = { src480: string; src800: string; alt: string; largura: number; altura: number };

export const CONFIG = {
  /** Faixa "Rascunho para avaliação". Mude para false quando o texto for aprovado. */
  rascunho: true,

  /** URL pública do site (sem barra no final). Usada em canonical, og:url e og:image. */
  siteUrl: "https://arlete-rascunho.vercel.app",

  marca: "Arlete Costa Barbosa · Advogada",

  profissional: {
    nome: "Arlete Costa Barbosa",
    titulo: "Advogada",
    oab: "OAB/MG 50.587",
  },

  /** Fotos da Dra. Arlete (recortadas das publicações do Instagram). Deixe "" para ocultar. */
  fotos: {
    hero: {
      src480: "/fotos/arlete-escritorio-480.webp",
      src800: "/fotos/arlete-escritorio-800.webp",
      alt: "Dra. Arlete Costa Barbosa sentada em seu escritório, de blusa preta, sorrindo",
      largura: 800,
      altura: 1000,
    } as Foto | null,
    sobre: {
      src480: "/fotos/arlete-retrato-480.webp",
      src800: "/fotos/arlete-retrato-800.webp",
      alt: "Retrato da Dra. Arlete Costa Barbosa diante de uma galeria de retratos em uma sala institucional",
      largura: 800,
      altura: 998,
    } as Foto | null,
    ondeQuando: {
      src480: "/fotos/arlete-trt-480.webp",
      src800: "/fotos/arlete-trt-800.webp",
      alt: "Dra. Arlete Costa Barbosa no corredor das Varas do Trabalho, segurando uma pasta",
      largura: 800,
      altura: 998,
    } as Foto | null,
  },

  /** Somente números, com DDI e DDD. */
  whatsapp: "5531992703940",
  whatsappExibicao: "(31) 99270-3940",
  mensagemWhatsapp: "Olá, Dra. Arlete! Vi o seu site e gostaria de agendar uma conversa.",

  instagram: { url: "https://www.instagram.com/draarletecosta", usuario: "@draarletecosta" },
  email: "",

  endereco: {
    linha1: "Av. João César de Oliveira, 1007, sala 211",
    bairro: "Eldorado",
    cidade: "Contagem",
    uf: "MG",
    cep: "32315-000",
    referencia: "Unidade João César, 1001",
    mapsUrl: "https://maps.app.goo.gl/fPuVkSLjbJonqSgf6",
  },

  /** 0 = domingo ... 6 = sábado. Lista vazia = fechado. */
  horarios: {
    resumo: [
      { dias: "Segunda a sexta", horas: "09h às 17h" },
      { dias: "Sábado e domingo", horas: "Fechado" },
    ],
    aviso: "Horários podem variar em feriados.",
    agenda: {
      0: [],
      1: ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00"],
      2: ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00"],
      3: ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00"],
      4: ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00"],
      5: ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00"],
      6: [],
    } as Record<number, string[]>,
  },

  areas: [
    {
      nome: "Direito Cível",
      frase:
        "Questões entre pessoas no dia a dia: contratos, obrigações, cobranças e responsabilidade por danos, em termos gerais.",
    },
    {
      nome: "Direito de Família",
      frase: "Divórcio, pensão alimentícia, guarda dos filhos e partilha de bens.",
    },
    {
      nome: "Direito Trabalhista",
      frase:
        "Relações de trabalho e os direitos previstos na legislação, como verbas rescisórias e registro, em termos gerais.",
    },
  ],

  /** Opções do formulário "Solicitar conversa". */
  temas: ["Direito Cível", "Direito de Família", "Direito Trabalhista", "Ainda não sei, quero conversar"],
  agendamento: { exigirTema: false },

  etapas: [
    {
      titulo: "Contato pelo WhatsApp",
      texto: "Você envia uma mensagem e combinamos o dia e o horário da conversa.",
    },
    {
      titulo: "Conversa inicial",
      texto: "No escritório, você explica a situação com calma e tira as primeiras dúvidas.",
    },
    {
      titulo: "Análise do caso",
      texto: "Os documentos e as informações são analisados para indicar os caminhos possíveis.",
    },
    {
      titulo: "Acompanhamento",
      texto: "Se houver atuação, você é informado sobre cada etapa do andamento.",
    },
  ],

  faq: [
    {
      p: "O que é divórcio consensual e o que é divórcio litigioso?",
      r: "Em termos gerais, o divórcio é consensual quando o casal está de acordo sobre o fim do casamento e sobre questões como guarda, pensão e partilha. É litigioso quando há discordância em algum desses pontos e a decisão cabe ao Judiciário.",
    },
    {
      p: "O que é pensão alimentícia?",
      r: "É o valor destinado a cobrir necessidades como alimentação, moradia, saúde e educação de quem não consegue se manter sozinho, como filhos menores. O valor costuma considerar a necessidade de quem recebe e a possibilidade de quem paga.",
    },
    {
      p: "O que é guarda compartilhada?",
      r: "É o modelo em que pai e mãe dividem as decisões e as responsabilidades sobre a vida dos filhos, mesmo que a criança more principalmente com um deles.",
    },
    {
      p: "O que é partilha de bens?",
      r: "É a divisão do patrimônio do casal quando a união termina. A forma da divisão depende, em geral, do regime de bens adotado e da data em que cada bem foi adquirido.",
    },
    {
      p: "O que são verbas rescisórias?",
      r: "São os valores devidos ao trabalhador quando o contrato de trabalho termina, como saldo de salário, férias e décimo terceiro proporcionais. Quais verbas se aplicam depende da forma de encerramento do contrato.",
    },
    {
      p: "Que documentos costumam ser úteis na conversa inicial?",
      r: "Em geral, um documento de identificação e os papéis ligados ao assunto, como contratos, certidões, carteira de trabalho ou comunicações recebidas. Se tiver dúvida sobre o que levar, pergunte pelo WhatsApp ao agendar.",
    },
    {
      p: "Como é a conversa inicial?",
      r: "É um encontro no escritório para você explicar a situação e entender, de forma geral, quais caminhos existem. Não é preciso chegar com tudo organizado.",
    },
    {
      p: "Onde fica o escritório?",
      r: "Na Av. João César de Oliveira, 1007, sala 211, no Eldorado, em Contagem. O botão Como chegar abre a localização no Google Maps.",
    },
    {
      p: "Como agendar?",
      r: "Pelo WhatsApp (31) 99270-3940 ou pelo formulário desta página, que monta a mensagem para você. O escritório confirma o dia e o horário pelo WhatsApp.",
    },
  ],

  /** Liga/desliga cada seção. */
  secoes: {
    atuacao: true,
    sobre: true,
    ondeQuando: true,
    comoFunciona: true,
    duvidas: true,
    contato: true,
    agendar: true,
    ctaFinal: true,
  },
};

export const waLink = (texto: string = CONFIG.mensagemWhatsapp) =>
  `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(texto)}`;

export const nomeComOab = () =>
  [CONFIG.profissional.nome, CONFIG.profissional.titulo, CONFIG.profissional.oab].filter(Boolean).join(", ");
