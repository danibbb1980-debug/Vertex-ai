import { CONFIG } from "../config";

export const waLink = (mensagem: string = CONFIG.mensagemWhatsapp) =>
  `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(mensagem)}`;
