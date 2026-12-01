import { config } from '../../config'

export interface Respostas {
  nome: string
  negocio: string
  whatsapp: string
  instagram: string
  cidade: string
  maps: string
  area: string
  areaOutra: string
  temSite: string
}

export const respostasVazias: Respostas = {
  nome: '',
  negocio: '',
  whatsapp: '',
  instagram: '',
  cidade: '',
  maps: '',
  area: '',
  areaOutra: '',
  temSite: '',
}

export function soDigitos(v: string) {
  return v.replace(/\D/g, '')
}

/** DDD + número: 10 (fixo) ou 11 dígitos (celular). */
export function whatsappValido(v: string) {
  const d = soDigitos(v)
  return d.length === 10 || d.length === 11
}

export function formatarWhatsapp(v: string) {
  let d = soDigitos(v)
  // quem cola +55 (35) 9... : tira o código do país
  if (d.length > 11 && d.startsWith('55')) d = d.slice(2)
  d = d.slice(0, 11)
  if (d.length <= 2) return d.length ? `(${d}` : ''
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`
}

/** Instagram opcional: sem espaços, @ opcional. */
export function instagramValido(v: string) {
  const t = v.trim()
  return t === '' || /^@?[A-Za-z0-9._]{1,30}$/.test(t)
}

export function normalizarInstagram(v: string) {
  const t = v.trim().replace(/^@/, '')
  return t ? `@${t}` : ''
}

/** Link do Maps opcional: só aceito se começar com http. */
export function mapsValido(v: string) {
  const t = v.trim()
  return t === '' || /^https?:\/\/\S+$/i.test(t)
}

/** Área exatamente como escolhida; em "Outra área", inclui o que a pessoa digitou. */
export function areaFinal(r: Respostas) {
  if (r.area === config.quiz.areaOutra) {
    const qual = r.areaOutra.trim()
    return qual ? `${config.quiz.areaOutra} (${qual})` : config.quiz.areaOutra
  }
  return r.area
}

export function montarMensagem(r: Respostas) {
  const cidade = r.cidade.trim()
  const insta = normalizarInstagram(r.instagram)
  const maps = r.maps.trim()
  return (
    `Olá, sou ${r.nome.trim()}, do ${r.negocio.trim()}${cidade ? ` (${cidade})` : ''}. ` +
    `Área: ${areaFinal(r)}. ` +
    `Site atual: ${r.temSite}. ` +
    (insta ? `Meu Instagram: ${insta}. ` : '') +
    (maps ? `Google Maps: ${maps}. ` : '') +
    'Quero ver o rascunho do meu site.'
  )
}

export function linkWhatsapp(r: Respostas) {
  return `https://wa.me/${config.contato.whatsapp}?text=${encodeURIComponent(montarMensagem(r))}`
}
