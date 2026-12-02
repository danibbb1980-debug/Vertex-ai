/** Guarda os utm_* da URL de chegada na sessão (para o lead). Nunca vai para a mensagem do WhatsApp. */
const CHAVE = 'lumivo_utm'
const CAMPOS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'] as const
export type Utms = Partial<Record<(typeof CAMPOS)[number], string>>

export function guardarUtms() {
  try {
    const q = new URLSearchParams(window.location.search)
    const utms: Utms = {}
    for (const c of CAMPOS) {
      const v = q.get(c)?.trim()
      if (v) utms[c] = v.slice(0, 100)
    }
    if (Object.keys(utms).length) sessionStorage.setItem(CHAVE, JSON.stringify(utms))
  } catch {
    /* sessionStorage indisponível: segue sem UTMs */
  }
}

export function lerUtms(): Utms {
  try {
    const bruto = sessionStorage.getItem(CHAVE)
    return bruto ? (JSON.parse(bruto) as Utms) : {}
  } catch {
    return {}
  }
}
