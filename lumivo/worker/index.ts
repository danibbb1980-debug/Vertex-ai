/**
 * Worker do site da Lumivo Web.
 * - /api/lead: grava ou atualiza o lead do formulário no D1.
 * - qualquer outra rota: arquivos estáticos de dist/ (binding ASSETS).
 */

interface Env {
  ASSETS: Fetcher
  DB: D1Database
}

const ORIGENS = new Set([
  'https://lumivoweb.com.br',
  'https://www.lumivoweb.com.br',
  'http://localhost:4173',
  'http://localhost:5173',
  'http://localhost:8787',
])
/** Também aceita a URL *.workers.dev do próprio Worker (preview). */
const ehWorkersDev = (o: string) => /^https:\/\/lumivo\.[a-z0-9-]+\.workers\.dev$/.test(o)

const ESTAGIOS = ['contato', 'area', 'tem_site', 'enviado'] as const
type Estagio = (typeof ESTAGIOS)[number]

const MAX_CORPO = 5120
const LIMITE_NOVOS = 5 // leads novos por IP
const JANELA_MIN = 10 // em minutos

interface Lead {
  id: string
  estagio: Estagio
  nome: string
  negocio: string
  whatsapp: string
  instagram: string | null
  cidade: string | null
  maps: string | null
  area: string | null
  temSite: string | null
  utmSource: string | null
  utmMedium: string | null
  utmCampaign: string | null
  utmContent: string | null
}

function texto(v: unknown, max: number, obrigatorio: boolean): string | null | undefined {
  if (v === undefined || v === null || v === '') return obrigatorio ? undefined : null
  if (typeof v !== 'string') return undefined
  const t = v.trim().replace(/\s+/g, ' ')
  if (!t) return obrigatorio ? undefined : null
  if (t.length > max) return undefined
  return t
}

/** Valida o corpo. Retorna o lead ou uma mensagem de erro. */
function validar(b: Record<string, unknown>): Lead | string {
  const id = typeof b.id === 'string' && /^[0-9a-f-]{36}$/i.test(b.id) ? b.id : null
  if (!id) return 'id'
  const estagio = ESTAGIOS.includes(b.estagio as Estagio) ? (b.estagio as Estagio) : null
  if (!estagio) return 'estagio'
  const nome = texto(b.nome, 80, true)
  const negocio = texto(b.negocio, 120, true)
  if (!nome) return 'nome'
  if (!negocio) return 'negocio'
  const whats = typeof b.whatsapp === 'string' ? b.whatsapp.replace(/\D/g, '') : ''
  if (whats.length !== 10 && whats.length !== 11) return 'whatsapp'
  const instagram = texto(b.instagram, 31, false)
  if (instagram === undefined || (instagram && !/^@?[A-Za-z0-9._]{1,30}$/.test(instagram))) return 'instagram'
  const cidade = texto(b.cidade, 80, false)
  if (cidade === undefined) return 'cidade'
  const maps = texto(b.maps, 500, false)
  if (maps === undefined || (maps && !/^https?:\/\//i.test(maps))) return 'maps'
  const area = texto(b.area, 120, false)
  if (area === undefined) return 'area'
  const temSite = texto(b.temSite, 60, false)
  if (temSite === undefined) return 'temSite'
  const utm = (k: string) => texto(b[k], 100, false)
  const [utmSource, utmMedium, utmCampaign, utmContent] = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'].map(utm)
  if ([utmSource, utmMedium, utmCampaign, utmContent].includes(undefined)) return 'utm'
  return {
    id,
    estagio,
    nome,
    negocio,
    whatsapp: whats,
    instagram: instagram ? '@' + instagram.replace(/^@/, '') : null,
    cidade,
    maps,
    area,
    temSite,
    utmSource: utmSource ?? null,
    utmMedium: utmMedium ?? null,
    utmCampaign: utmCampaign ?? null,
    utmContent: utmContent ?? null,
  }
}

async function hashIp(ip: string) {
  // sal diário: dá para contar pedidos do mesmo IP no dia sem guardar o IP
  const dia = new Date().toISOString().slice(0, 10)
  const dados = new TextEncoder().encode(`${dia}:${ip}`)
  const h = await crypto.subtle.digest('SHA-256', dados)
  return [...new Uint8Array(h)].slice(0, 16).map((x) => x.toString(16).padStart(2, '0')).join('')
}

function resposta(status: number, origem: string | null, corpo?: unknown) {
  const h = new Headers({ 'Cache-Control': 'no-store', Vary: 'Origin' })
  if (origem) h.set('Access-Control-Allow-Origin', origem)
  if (corpo !== undefined) h.set('Content-Type', 'application/json; charset=utf-8')
  return new Response(corpo === undefined ? null : JSON.stringify(corpo), { status, headers: h })
}

async function lead(req: Request, env: Env): Promise<Response> {
  const origem = req.headers.get('Origin')
  const permitida = origem && (ORIGENS.has(origem) || ehWorkersDev(origem)) ? origem : null

  if (req.method === 'OPTIONS') {
    if (!permitida) return resposta(403, null)
    const r = resposta(204, permitida)
    r.headers.set('Access-Control-Allow-Methods', 'POST')
    r.headers.set('Access-Control-Allow-Headers', 'Content-Type')
    r.headers.set('Access-Control-Max-Age', '86400')
    return r
  }
  if (req.method !== 'POST') return resposta(405, permitida)
  if (!permitida) return resposta(403, null)
  if (!(req.headers.get('Content-Type') ?? '').includes('application/json')) return resposta(415, permitida)

  const bruto = await req.text()
  if (bruto.length > MAX_CORPO) return resposta(413, permitida)
  let corpo: Record<string, unknown>
  try {
    corpo = JSON.parse(bruto)
  } catch {
    return resposta(400, permitida, { erro: 'json' })
  }
  if (!corpo || typeof corpo !== 'object') return resposta(400, permitida, { erro: 'json' })

  // honeypot: campo invisível para pessoas; robô que preenche recebe 204 e nada é gravado
  if (typeof corpo.site === 'string' && corpo.site.trim() !== '') return resposta(204, permitida)

  const l = validar(corpo)
  if (typeof l === 'string') return resposta(400, permitida, { erro: l })

  const ip = req.headers.get('CF-Connecting-IP') ?? 'desconhecido'
  const ipHash = await hashIp(ip)
  const agora = new Date().toISOString()

  const existe = await env.DB.prepare('SELECT estagio FROM leads WHERE id = ?').bind(l.id).first<{ estagio: Estagio }>()
  if (!existe) {
    const desde = new Date(Date.now() - JANELA_MIN * 60_000).toISOString()
    const r = await env.DB.prepare('SELECT COUNT(*) AS n FROM leads WHERE ip_hash = ? AND criado_em > ?').bind(ipHash, desde).first<{ n: number }>()
    if ((r?.n ?? 0) >= LIMITE_NOVOS) return resposta(429, permitida, { erro: 'limite' })
    await env.DB.prepare(
      `INSERT INTO leads (id, nome, negocio, whatsapp, instagram, cidade, maps, area, tem_site, estagio, ip_hash, criado_em, atualizado_em,
         utm_source, utm_medium, utm_campaign, utm_content)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
      .bind(l.id, l.nome, l.negocio, l.whatsapp, l.instagram, l.cidade, l.maps, l.area, l.temSite, l.estagio, ipHash, agora, agora,
        l.utmSource, l.utmMedium, l.utmCampaign, l.utmContent)
      .run()
    return resposta(201, permitida, { ok: true })
  }

  // o estágio só avança: um "voltar" no formulário não apaga o progresso
  const estagio = ESTAGIOS.indexOf(l.estagio) > ESTAGIOS.indexOf(existe.estagio) ? l.estagio : existe.estagio
  await env.DB.prepare(
    `UPDATE leads SET nome = ?, negocio = ?, whatsapp = ?, instagram = ?, cidade = ?, maps = ?,
       area = COALESCE(?, area), tem_site = COALESCE(?, tem_site), estagio = ?, atualizado_em = ?,
       utm_source = COALESCE(utm_source, ?), utm_medium = COALESCE(utm_medium, ?),
       utm_campaign = COALESCE(utm_campaign, ?), utm_content = COALESCE(utm_content, ?) WHERE id = ?`,
  )
    .bind(l.nome, l.negocio, l.whatsapp, l.instagram, l.cidade, l.maps, l.area, l.temSite, estagio, agora,
      l.utmSource, l.utmMedium, l.utmCampaign, l.utmContent, l.id)
    .run()
  return resposta(200, permitida, { ok: true })
}

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url)
    if (url.pathname === '/api/lead') {
      try {
        return await lead(req, env)
      } catch {
        return resposta(500, null, { erro: 'interno' })
      }
    }
    return env.ASSETS.fetch(req)
  },
} satisfies ExportedHandler<Env>
