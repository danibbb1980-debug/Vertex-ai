// Todos os dados do site ficam aqui. Campo vazio ("" ou []) = o item não aparece na tela.

export type Foto = {
  src: string; // caminho sem extensão nem largura: "/fotos/recepcao" -> usa -640.webp e -1170.webp
  alt: string;
  legenda?: string;
};

export type Profissional = {
  nome: string;
  titulo: string;
  crefito: string;
  foto?: string;
};

export type Faixa = { abre: string; fecha: string };

export const CONFIG = {
  // URL pública do rascunho (canonical, og:url, og:image). Atualize ao trocar de domínio.
  siteUrl: "https://movimento-rascunho.vercel.app",

  // true = faixa de rascunho + noindex. Para publicar de verdade, mude para false
  // e remova os bloqueios de robots em public/robots.txt, public/_headers e vercel.json.
  rascunho: true,

  marca: {
    nome: "Movimento Humano",
    linha1: "Movimento",
    linha2: "Humano",
    descritor: "Pilates e Fisioterapia",
  },

  whatsapp: "5531993563300",
  whatsappExibicao: "(31) 99356-3300",
  mensagemWhatsapp:
    "Olá! Vi o site da Movimento Humano e gostaria de agendar um atendimento.",

  instagram: {
    url: "https://www.instagram.com/clinicamovimentohumano/",
    usuario: "@clinicamovimentohumano",
  },

  email: "",

  endereco: {
    rua: "R. Manoel Teixeira de Camargos, 639",
    complemento: "3º andar",
    bairro: "Bairro Glória",
    cidade: "Contagem",
    uf: "MG",
    cep: "32340-040",
    maps: "https://maps.app.goo.gl/yUrYmVwU16WaQTmcA",
  },

  // 0 = domingo ... 6 = sábado. Dia ausente = fechado.
  horarios: {
    1: { abre: "06:00", fecha: "20:00" },
    2: { abre: "06:00", fecha: "20:00" },
    3: { abre: "06:00", fecha: "20:00" },
    4: { abre: "06:00", fecha: "20:00" },
    5: { abre: "06:00", fecha: "20:00" },
  } as Record<number, Faixa>,
  // Intervalo sem atendimento (ex.: almoço). Vazio = sem intervalo.
  intervalo: null as Faixa | null,
  avisoFeriados: "Horários podem variar em feriados.",

  atendimentos: ["Avaliação individual", "Fisioterapia", "Pilates"],

  agendamento: {
    exigirAtendimento: false,
    opcaoConversar: "Ainda não sei, quero conversar",
    aviso: "A clínica confirma o dia e o horário pelo WhatsApp.",
  },

  // Nomes e CREFITO não informados: ficam vazios e nada aparece.
  profissionais: [] as Profissional[],

  // Fotos do ambiente (Google Meu Negócio). Confirme a autorização de uso antes de publicar.
  // Deixe src vazio ("") para esconder uma foto; o layout se reorganiza.
  fotos: {
    hero: {
      src: "/fotos/estudio-aparelhos",
      alt: "Estúdio de Pilates com cadillac, chair e ladder barrel diante de janelas amplas",
    },
    pilates: {
      src: "/fotos/parede-pilates",
      alt: "Parede lilás do estúdio com a frase: cresce coluna, encaixa ombro, umbigo pra dentro, inspira e expira",
      legenda: "Na parede do estúdio",
    },
    fisioterapia: {
      src: "/fotos/sala-fisioterapia",
      alt: "Sala de fisioterapia com tatame, maca, esteira e bola suíça",
      legenda: "Sala de fisioterapia",
    },
    clinica: {
      src: "/fotos/recepcao",
      alt: "Recepção com balcão de madeira, poltronas claras e o corredor que leva às salas",
      legenda: "Recepção, 3º andar",
    },
    clinica2: {
      src: "/fotos/estudio-janelas",
      alt: "Estúdio com reformer, espaldar e vista da cidade pelas janelas",
      legenda: "Estúdio, lado das janelas",
    },
  } as Record<"hero" | "pilates" | "fisioterapia" | "clinica" | "clinica2", Foto>,

  secoes: {
    atendimento: true,
    clinica: true,
    comoFunciona: true,
    duvidas: true,
    agendar: true,
    contato: true,
    ctaFinal: true,
  },
};

export type Config = typeof CONFIG;
