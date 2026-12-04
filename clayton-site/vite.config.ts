import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { CONFIG, enderecoLinha } from './src/config.ts'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/** Injeta metas de SEO, Open Graph, noindex de rascunho e JSON-LD a partir do CONFIG. */
function seo(): Plugin {
  const url = CONFIG.siteUrl.replace(/\/$/, '') + '/'
  const title = 'Clayton Cardoso | Advogado de Família e Sucessões em Contagem - MG'
  const description =
    'Direito de Família e Sucessões, inventário, divórcio e planejamento patrimonial em Contagem (Eldorado). Agendamento de conversa pelo WhatsApp.'
  const ogImage = url + 'brand/og-image.jpg'
  const e = CONFIG.endereco
  const p = CONFIG.profissional
  const jsonld = {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    name: `${CONFIG.marca.nome} | ${p.nome}`,
    url,
    image: ogImage,
    logo: url + 'brand/logo-clayton-azul.svg',
    telephone: '+55 31 97508-8900',
    address: {
      '@type': 'PostalAddress',
      streetAddress: e.rua,
      addressLocality: e.cidade,
      addressRegion: e.uf,
      postalCode: e.cep,
      addressCountry: 'BR',
      ...(e.bairro ? { name: `${e.rua}, ${e.bairro}` } : {}),
    },
    areaServed: [
      { '@type': 'City', name: 'Contagem' },
      { '@type': 'AdministrativeArea', name: 'Região Metropolitana de Belo Horizonte' },
    ],
    knowsAbout: CONFIG.areas.map((a) => a.titulo),
    openingHoursSpecification: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], opens: '08:30', closes: '17:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Friday', opens: '08:00', closes: '14:00' },
    ],
    hasMap: e.mapsUrl,
    sameAs: [CONFIG.instagram.url],
    employee: {
      '@type': 'Person',
      name: p.nome,
      jobTitle: p.titulo,
      identifier: { '@type': 'PropertyValue', propertyID: 'OAB/MG', value: '152.820' },
      description: `${p.nome}, ${p.titulo.toLowerCase()}, ${p.oab}`,
    },
  }
  const robots = CONFIG.rascunho ? 'noindex, nofollow' : 'index, follow'
  const head = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<meta name="robots" content="${robots}" />`,
    `<meta name="googlebot" content="${robots}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="pt_BR" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${ogImage}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Logo Família e Sucessões Advocacia" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<script type="application/ld+json">${JSON.stringify(jsonld)}</script>`,
  ].join('\n    ')
  return {
    name: 'seo-head',
    transformIndexHtml(html, ctx) {
      if (/localhost/.test(url)) throw new Error('CONFIG.siteUrl não pode ser localhost')
      // pré-carrega as duas fontes do primeiro quadro (evita troca de fonte e salto de layout)
      const fontes = Object.keys(ctx.bundle ?? {}).filter((f) =>
        /(newsreader-latin-wght-normal|hanken-grotesk-latin-wght-normal)-.*\.woff2$/.test(f),
      )
      const preload = fontes.map((f) => `<link rel="preload" href="/${f}" as="font" type="font/woff2" crossorigin />`).join('\n    ')
      return html.replace('<!--SEO-->', `${preload}\n    ${head}`).replace('%ENDERECO%', esc(enderecoLinha()))
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), seo()],
  build: { target: 'es2020', cssCodeSplit: false },
})
