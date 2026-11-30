/**
 * TODOS os dados do site ficam aqui.
 * Regra: campo vazio ("" / [] / null) = o bloco correspondente não aparece no site.
 * Fonte: WhatsApp Business, Google e Instagram da própria profissional.
 */

export type DiaSemana = 0 | 1 | 2 | 3 | 4 | 5 | 6; // 0 = domingo

export interface Horario {
  dias: DiaSemana[];
  rotulo: string;
  abre: string; // "07:00"
  fecha: string; // "20:00"
  /** Intervalo sem atendimento (ex.: almoço). Deixe null se não houver. */
  intervalo: { inicio: string; fim: string } | null;
}

export interface Recurso {
  nome: string;
  /** Só aparece no site quando a profissional confirmar que oferece. */
  confirmado: boolean;
}

export interface Area {
  slug: "ortopedica" | "traumatologica" | "esportiva";
  nome: string;
  /** Nome usado na mensagem do WhatsApp ("fisioterapia ortopédica"). */
  nomeCompleto: string;
  /** Uma frase educativa neutra: sem condição, técnica ou promessa. */
  descricao: string;
}

// Fotos autorizadas: coloque os arquivos em ./referencias/fotos/.
// "fernanda.*" vira a foto da profissional; os demais aparecem como fotos do espaço.
const fotos = import.meta.glob("../referencias/fotos/*.{jpg,jpeg,png,webp,avif}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;
const fotoEntries = Object.entries(fotos).sort(([a], [b]) => a.localeCompare(b));
const fotoFernanda = fotoEntries.find(([p]) => /\/fernanda[^/]*$/i.test(p))?.[1] ?? "";
const fotosEspaco = fotoEntries.filter(([p]) => !/\/fernanda[^/]*$/i.test(p)).map(([, url]) => url);

export const CONFIG = {
  /** true = faixa de rascunho visível + noindex. */
  rascunho: true,
  /** URL pública definitiva (sem barra no fim). Usada em canonical, og:url, og:image e JSON-LD. */
  siteUrl: "https://arca-rascunho.vercel.app",

  marca: "Arca Fisioterapia Especializada",
  cidade: "São João da Boa Vista",
  uf: "SP",

  profissional: {
    nome: "Fernanda Maltempe",
    cargo: "Fisioterapeuta",
    registro: "CREFITO 3/221720-F",
    /** Foto autorizada (opcional). Vazio = não aparece. */
    foto: fotoFernanda,
    fotoAlt: "Fernanda Maltempe, fisioterapeuta da Arca",
    /** Formação declarada por ela, sem datas. */
    formacao: [
      "Graduação em Fisioterapia",
      "Especialização em Ortopedia, Traumatologia e Desportiva",
      "Formação em Pilates",
      "Cursos de dry needling e liberação miofascial",
    ],
  },

  /** Somente dígitos, com DDI e DDD. */
  whatsapp: "5519995748923",
  whatsappExibicao: "(19) 99574-8923",
  email: "arcafisioterapiaespecializada@gmail.com",
  instagram: {
    url: "https://www.instagram.com/arcafisioterapiaepilates/",
    usuario: "@arcafisioterapiaepilates",
  },

  endereco: {
    logradouro: "Av. Lázaro Pio Magalhães, 348",
    bairro: "Parque dos Jequitibás",
    cidade: "São João da Boa Vista",
    uf: "SP",
    cep: "13874-137",
    /** Link oficial do Google Maps (perfil da clínica). Vazio = usa busca pelo endereço. */
    mapsUrl: "",
  },

  horarios: [
    { dias: [1, 2, 3, 4], rotulo: "Segunda a quinta", abre: "07:00", fecha: "20:00", intervalo: null },
    { dias: [5], rotulo: "Sexta", abre: "07:00", fecha: "18:00", intervalo: null },
  ] as Horario[],
  fechado: { rotulo: "Sábado e domingo", texto: "Fechado" },
  avisoFeriados: "Os horários podem variar em feriados.",

  atendimentoDomicilio: true,

  areas: [
    {
      slug: "ortopedica",
      nome: "Ortopédica",
      nomeCompleto: "fisioterapia ortopédica",
      descricao:
        "Cuida do sistema musculoesquelético: ossos, articulações, músculos, tendões e ligamentos.",
    },
    {
      slug: "traumatologica",
      nome: "Traumatológica",
      nomeCompleto: "fisioterapia traumatológica",
      descricao:
        "Acompanha a reabilitação depois de fraturas, entorses, luxações e cirurgias ortopédicas.",
    },
    {
      slug: "esportiva",
      nome: "Esportiva",
      nomeCompleto: "fisioterapia esportiva",
      descricao:
        "Voltada a quem pratica esporte ou atividade física, considerando as demandas de cada modalidade.",
    },
  ] as Area[],

  /** Recursos e técnicas: só NOMES. Marque confirmado: true quando ela confirmar. */
  recursos: [
    { nome: "Liberação miofascial", confirmado: false },
    { nome: "Terapias manuais", confirmado: false },
    { nome: "Recovery", confirmado: false },
    { nome: "Quiropraxia", confirmado: false },
    { nome: "Dry needling", confirmado: false },
    { nome: "Pilates", confirmado: false },
  ] as Recurso[],

  /** Fotos do espaço (autorizadas). Preenchido automaticamente por ./referencias/fotos/. */
  fotosEspaco,

  agendamento: {
    /** true = o campo "Atendimento desejado" passa a ser obrigatório. */
    exigirAtendimento: false,
    /** Opções extras além das áreas. */
    extras: ["Primeira avaliação", "Ainda não sei, quero conversar"],
    locais: ["Na clínica (São João da Boa Vista)", "Em casa"],
  },

  /** Liga/desliga cada seção. Seções sem conteúdo somem sozinhas mesmo ligadas. */
  secoes: {
    atuacao: true,
    atendimento: true,
    espaco: true,
    sobre: true,
    comoFunciona: true,
    duvidas: true,
    contato: true,
    agendar: true,
    ctaFinal: true,
  },
} as const;

export const recursosConfirmados = CONFIG.recursos.filter((r) => r.confirmado).map((r) => r.nome);

export const enderecoLinha = (() => {
  const e = CONFIG.endereco;
  return `${e.logradouro}, ${e.bairro}, ${e.cidade} - ${e.uf}, ${e.cep}`;
})();

export const mapsUrl =
  CONFIG.endereco.mapsUrl ||
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(enderecoLinha)}`;

export const credencial = `${CONFIG.profissional.nome} · ${CONFIG.profissional.cargo} · ${CONFIG.profissional.registro}`;
