import { CONFIG } from "../config";

export const MSG = {
  geral: "Olá! Vi o site da Arca e gostaria de agendar um atendimento.",
  area: (nomeCompleto: string) =>
    `Olá! Vi o site da Arca e gostaria de informações sobre ${nomeCompleto}.`,
  domicilio: "Olá! Vi o site da Arca e gostaria de saber sobre o atendimento a domicílio.",
};

export function waLink(texto: string = MSG.geral): string {
  return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(texto)}`;
}
