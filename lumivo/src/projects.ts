/**
 * Projetos da página /projetos/. Único lugar para editar.
 * Para adicionar: inclua um objeto no fim da lista e salve a prévia em public/projetos/<id>.webp
 * (780 x 1114 px, topo da página em 390 px de largura). O contador "01 / N" usa o total real.
 * Textos: só o que o próprio site mostra. Nada de resultado, número ou "clientes".
 */

export interface PaginaProjeto {
  rotulo: string
  url: string
}

export interface Projeto {
  id: string
  nome: string
  descricao: string
  etiquetas: string[]
  paginas: PaginaProjeto[]
  capa: string
  /** false = o site bloqueia iframe (X-Frame-Options/CSP): a folha mostra "Abrir site" desde o início. */
  abreEmIframe: boolean
}

export const CAPA_LARGURA = 780
export const CAPA_ALTURA = 1114

export const projetos: Projeto[] = [
  {
    id: 'tropical-superfoods',
    nome: 'Tropical Superfoods',
    descricao: 'Açaí brasileiro processado em Dubai e vendido no atacado para hotéis, cafés e academias do Oriente Médio.',
    etiquetas: ['Landing page B2B', 'Dubai - EAU'],
    paginas: [{ rotulo: 'Início', url: 'https://tropical-superfoods-nicolasdev.vercel.app' }],
    capa: '/projetos/tropical-superfoods.webp',
    abreEmIframe: true,
  },
  {
    id: 'ecomorada',
    nome: 'Ecomorada',
    descricao: 'Kits de chalés e casas pré-fabricadas de alto padrão, em aço e madeira.',
    etiquetas: ['Site + catálogo', 'São Paulo - SP', '2 páginas'],
    paginas: [
      { rotulo: 'Início', url: 'https://ecomorada-previa.vercel.app' },
      { rotulo: 'Kit Garnet', url: 'https://ecomorada-lancamento.vercel.app/kit-garnet' },
    ],
    capa: '/projetos/ecomorada.webp',
    abreEmIframe: true,
  },
  {
    id: 'madu',
    nome: 'MaDu Agência',
    descricao: 'Agência de marketing para negócios locais.',
    etiquetas: ['Landing page', 'Viseu - Portugal'],
    paginas: [{ rotulo: 'Início', url: 'https://madu-previa.vercel.app' }],
    capa: '/projetos/madu.webp',
    abreEmIframe: true,
  },
  {
    id: 'lauana-heloisa',
    nome: 'Lauana Heloisa',
    descricao: 'Psicóloga clínica com atendimento online.',
    etiquetas: ['Landing page', 'Atendimento online'],
    paginas: [{ rotulo: 'Início', url: 'https://lauana-previa.vercel.app' }],
    capa: '/projetos/lauana-heloisa.webp',
    abreEmIframe: true,
  },
  {
    id: 'dillio-advogados',
    nome: 'Dillio Advogados',
    descricao: 'Site institucional para escritório de advocacia.',
    etiquetas: ['Site institucional', 'Ivaiporã - PR'],
    paginas: [{ rotulo: 'Início', url: 'https://dillioadvogados.com.br' }],
    capa: '/projetos/dillio-advogados.webp',
    abreEmIframe: true,
  },
  {
    id: 'amaze',
    nome: 'Amaze',
    descricao: 'Viagens de formatura para turmas do 5º ano, 9º ano e 3º ano, com destinos no Brasil e no exterior.',
    etiquetas: ['Viagem de formatura'],
    paginas: [{ rotulo: 'Início', url: 'https://amaze-mvp.vercel.app' }],
    capa: '/projetos/amaze.webp',
    abreEmIframe: true,
  },
  {
    id: 'diego-silva-advocacia',
    nome: 'Diego Silva Advocacia',
    descricao: 'Site institucional para escritório de advocacia.',
    etiquetas: ['Site institucional', 'Poços de Caldas - MG'],
    paginas: [{ rotulo: 'Início', url: 'https://diegosilvaadvocacia.adv.br' }],
    capa: '/projetos/diego-silva-advocacia.webp',
    // o site envia X-Frame-Options: DENY (testado em 03/12/2026)
    abreEmIframe: false,
  },
]

export const dominio = (url: string) => url.replace(/^https?:\/\//, '').replace(/\/$/, '')

/**
 * Projeto mostrado na home (seções Tecnologia e "3 telas"). Capturas reais em
 * public/projetos/<id>-desktop.webp (960x600), -tablet.webp (600x800) e -celular.webp (400x866).
 * Não use projetos com foto de pessoa, OAB, telefone ou endereço na dobra inicial.
 */
export const projetoVitrine = projetos[0]

export const CAPTURAS = {
  desktop: { largura: 960, altura: 600 },
  tablet: { largura: 600, altura: 800 },
  celular: { largura: 400, altura: 866 },
} as const
export type Dispositivo = keyof typeof CAPTURAS

export const captura = (id: string, d: Dispositivo) => `/projetos/${id}-${d}.webp`
