import type {
  CostCategory, FollowupCanal, FollowupStatus, FollowupTipo, InstallmentStatus, LeadOrigin, LeadStage, Package, PaymentMethod, Platform,
  Recurrence, SaleStatus, Segment,
} from "./types";

export const SEGMENTS: Record<Segment, string> = {
  advocacia: "Advocacia",
  odontologia: "Odontologia",
  estetica: "Estética",
  clinica_medica: "Clínica médica",
  outro: "Outro",
};

export const ORIGINS: Record<LeadOrigin, string> = {
  instagram: "Instagram",
  whatsapp: "WhatsApp",
  indicacao: "Indicação",
  outro: "Outro",
};

export const PACKAGES: Record<Package, string> = {
  essencial: "Essencial",
  padrao: "Padrão",
  completo: "Completo",
  mensal: "Mensal",
  outro: "Outro",
};

export const METHODS: Record<PaymentMethod, string> = {
  pix: "Pix",
  cartao_avista: "Cartão à vista",
  cartao_parcelado: "Cartão parcelado",
  boleto: "Boleto",
  transferencia: "Transferência",
};

export const PLATFORMS: Record<Platform, string> = {
  asaas: "Asaas",
  mercado_pago: "Mercado Pago",
  direto: "Direto",
};

export const SALE_STATUS: Record<SaleStatus, string> = {
  proposta: "Proposta enviada",
  aceita: "Aceita",
  aguardando: "Aguardando pagamento",
  parcial: "Parcialmente paga",
  paga: "Paga",
  cancelada: "Cancelada",
};

export const INSTALLMENT_STATUS: Record<InstallmentStatus, string> = {
  a_receber: "A receber",
  recebida: "Recebida",
  atrasada: "Atrasada",
  cancelada: "Cancelada",
};

export const COST_CATEGORIES: Record<CostCategory, string> = {
  ferramentas: "Ferramentas",
  dominio: "Domínio",
  hospedagem: "Hospedagem",
  taxas: "Taxas",
  impostos: "Impostos",
  marketing: "Marketing",
  outros: "Outros",
};

export const RECURRENCES: Record<Recurrence, string> = {
  mensal: "Mensal",
  anual: "Anual",
  unica: "Única",
};

export const STAGES: Record<LeadStage, string> = {
  contatado: "Contatado",
  respondeu: "Respondeu",
  rascunho: "Rascunho enviado",
  proposta: "Proposta/valor enviado",
  fechado: "Fechado",
  perdido: "Perdido",
};

export const FOLLOWUP_TIPOS: Record<FollowupTipo, string> = {
  followup_2du: "Follow-up (2 dias úteis)",
  followup_10d: "Follow-up (10 dias sem resposta)",
  retomada: "Retomada (60 a 90 dias)",
  pos_venda: "Pós-venda: oferta de manutenção (30º dia)",
  outro: "Outro",
};

/** Versão curta para listas e calendário. */
export const FOLLOWUP_TIPOS_CURTO: Record<FollowupTipo, string> = {
  followup_2du: "Follow-up",
  followup_10d: "Follow-up 10 dias",
  retomada: "Retomada",
  pos_venda: "Pós-venda",
  outro: "Outro",
};

export const FOLLOWUP_CANAIS: Record<FollowupCanal, string> = {
  whatsapp: "WhatsApp",
  instagram: "Instagram",
  email: "E-mail",
  outro: "Outro",
};

export const FOLLOWUP_STATUS: Record<FollowupStatus, string> = {
  atrasado: "Atrasado",
  hoje: "Hoje",
  pendente: "Pendente",
  enviado: "Enviado",
  dispensado: "Dispensado",
};

export const LOST_REASONS = ["Sem resposta", "Já tem site", "Sem interesse", "Preço", "Outro"] as const;

/** Ordem do funil (sem "perdido", que é uma saída lateral). */
export const STAGE_ORDER: LeadStage[] = ["contatado", "respondeu", "rascunho", "proposta", "fechado"];

export function entries<K extends string>(map: Record<K, string>): [K, string][] {
  return Object.entries(map) as [K, string][];
}
