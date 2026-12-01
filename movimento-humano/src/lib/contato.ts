import { CONFIG } from "../config";

export const linkWhatsapp = (texto: string = CONFIG.mensagemWhatsapp) =>
  `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(texto)}`;

export const enderecoLinha = () => {
  const e = CONFIG.endereco;
  return [e.rua, e.complemento].filter(Boolean).join(", ");
};

export const enderecoCidade = () => {
  const e = CONFIG.endereco;
  const cidade = [e.cidade, e.uf].filter(Boolean).join(" - ");
  return [e.bairro, cidade, e.cep].filter(Boolean).join(", ");
};
