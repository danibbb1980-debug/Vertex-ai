import { areaFinal, normalizarInstagram, soDigitos, type Respostas } from './mensagem'

export type Estagio = 'contato' | 'area' | 'tem_site' | 'enviado'

/** Um id por preenchimento: o mesmo registro é atualizado a cada etapa. */
export function novoIdLead() {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID()
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const n = (Math.random() * 16) | 0
    return (c === 'x' ? n : (n & 0x3) | 0x8).toString(16)
  })
}

/**
 * Grava/atualiza o lead em /api/lead (Worker + D1). Só é chamado depois que a pessoa
 * tocou em Continuar na etapa do WhatsApp. Falha em silêncio: o WhatsApp continua sendo o canal.
 */
export function registrarLead(id: string, estagio: Estagio, r: Respostas, honeypot: string) {
  const corpo = {
    id,
    estagio,
    nome: r.nome.trim(),
    negocio: r.negocio.trim(),
    whatsapp: soDigitos(r.whatsapp),
    instagram: normalizarInstagram(r.instagram) || null,
    cidade: r.cidade.trim() || null,
    maps: r.maps.trim() || null,
    area: r.area ? areaFinal(r) : null,
    temSite: r.temSite || null,
    site: honeypot,
  }
  try {
    fetch('/api/lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(corpo),
      keepalive: true,
    }).catch(() => {})
  } catch {
    /* sem rede: segue o fluxo */
  }
}
