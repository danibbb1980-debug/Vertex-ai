// Links de contato do lead: WhatsApp (wa.me) e Google Maps.

/** wa.me/<número> a partir de texto livre. Sem DDI, assume Brasil (55). Null se não houver número. */
export function whatsappLink(raw: string | null | undefined): string | null {
  const digits = (raw ?? "").replace(/\D/g, "");
  if (digits.length < 8) return null;
  const full = digits.length <= 11 ? `55${digits.replace(/^0+/, "")}` : digits;
  return `https://wa.me/${full}`;
}

/** Aceita só links http(s); qualquer outra coisa (ex.: "javascript:") vira null. */
export function safeMapsUrl(raw: string | null | undefined): string | null {
  const v = (raw ?? "").trim();
  if (!v) return null;
  try {
    const u = new URL(v);
    return u.protocol === "https:" || u.protocol === "http:" ? u.toString() : null;
  } catch {
    return null;
  }
}
