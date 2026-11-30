// Todos os dados do site ficam aqui. Campo vazio ("" ou []) = o bloco não aparece.

export type Turno = { abre: string; fecha: string };
// 0 = domingo … 6 = sábado
export type Horarios = Record<number, Turno[]>;

export const CONFIG = {
  rascunho: true,
  siteUrl: "https://harmonica-rascunho.vercel.app",

  marca: "Harmônica Pilates",
  assinatura: "Pilates para quem busca saúde, cuidado e qualidade de vida.",
  desde: "2006", // confirmar com o estúdio (ver README)
  metodo: "Método Harmônica",

  telefone: "551936315172", // fixo: (19) 3631-5172
  telefoneExibicao: "(19) 3631-5172",
  whatsapp: "", // preencher só com número confirmado de WhatsApp (ex.: "5519999999999")
  mensagemWhatsapp: "Olá! Vi o site da Harmônica Pilates e gostaria de agendar uma aula.",
  email: "",

  instagram: { url: "https://www.instagram.com/pilatesharmonica/", usuario: "@pilatesharmonica" },

  endereco: {
    rua: "R. São João, 281",
    bairro: "Centro",
    cidade: "São João da Boa Vista",
    uf: "SP",
    cep: "13870-222",
    maps: "https://maps.app.goo.gl/c7qYXqj6DjKin8Ft6",
  },

  horarios: {
    1: [{ abre: "07:00", fecha: "12:00" }, { abre: "14:00", fecha: "20:00" }],
    2: [{ abre: "07:00", fecha: "12:00" }, { abre: "14:00", fecha: "20:00" }],
    3: [{ abre: "07:00", fecha: "12:00" }, { abre: "14:00", fecha: "20:00" }],
    4: [{ abre: "07:00", fecha: "12:00" }, { abre: "14:00", fecha: "20:00" }],
    5: [{ abre: "07:00", fecha: "12:00" }],
    6: [{ abre: "07:00", fecha: "11:00" }],
    0: [],
  } as Horarios,

  aulaExperimental: false,
  equipe: [] as { nome: string; formacao: string; registro?: string }[],

  // Fotos recortadas das imagens enviadas (Google / Instagram). Ver README sobre autorização.
  mostrarFotosComPessoas: true,

  agendamento: {
    interesses: ["Aula de Pilates", "Conhecer o estúdio", "Ainda não sei, quero conversar"],
    mensagemInicial: "Olá! Vim pelo site e gostaria de pedir um horário para uma aula.",
  },

  secoes: {
    estudio: true,
    galeria: true,
    comoFunciona: true,
    espaco: true,
    equipe: true, // só aparece se CONFIG.equipe tiver pessoas
    duvidas: true,
    contato: true,
    agendar: true, // só aparece se CONFIG.whatsapp estiver preenchido
    ctaFinal: true,
  },
};

export const temWhatsapp = CONFIG.whatsapp.trim().length > 0;
export const linkWhatsapp = (texto = CONFIG.mensagemWhatsapp) =>
  `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(texto)}`;
export const linkTelefone = `tel:+${CONFIG.telefone}`;
export const linkAgendar = temWhatsapp ? linkWhatsapp() : linkTelefone;
export const rotuloAgendar = temWhatsapp ? "Agendar pelo WhatsApp" : "Ligar para agendar";
export const enderecoLinha = `${CONFIG.endereco.rua}, ${CONFIG.endereco.bairro}, ${CONFIG.endereco.cidade} - ${CONFIG.endereco.uf}, ${CONFIG.endereco.cep}`;

export const DIAS = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];

// Agrupa dias com o mesmo horário: "Segunda a quinta", "Sexta"...
export function horariosAgrupados() {
  const ordem = [1, 2, 3, 4, 5, 6, 0];
  const grupos: { dias: number[]; turnos: Turno[] }[] = [];
  for (const d of ordem) {
    const t = CONFIG.horarios[d] ?? [];
    const ult = grupos[grupos.length - 1];
    if (ult && JSON.stringify(ult.turnos) === JSON.stringify(t)) ult.dias.push(d);
    else grupos.push({ dias: [d], turnos: t });
  }
  return grupos.map((g) => ({
    rotulo:
      g.dias.length > 1
        ? `${DIAS[g.dias[0]]} a ${DIAS[g.dias[g.dias.length - 1]].toLowerCase()}`
        : DIAS[g.dias[0]],
    texto: g.turnos.length
      ? g.turnos.map((t) => `${t.abre.replace(":", "h")} às ${t.fecha.replace(":", "h")}`).join(" e ")
      : "Fechado",
    fechado: g.turnos.length === 0,
  }));
}
