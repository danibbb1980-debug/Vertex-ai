import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { CONFIG, enderecoLinha } from './src/config'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function seo(): Plugin {
  const url = CONFIG.siteUrl.replace(/\/$/, '')
  const title = 'Ana Paula Araujo | Fisioterapeuta em Contagem - MG'
  const desc = 'Fisioterapia individual no bairro Riacho, em Contagem - MG. Avaliação, reabilitação e acompanhamento, com agendamento pelo WhatsApp.'
  const ogImage = CONFIG.fotos.sobre ? `${url}/img/og-anapaula.jpg` : ''
  const e = CONFIG.endereco
  const ld: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': ['Physiotherapist', 'MedicalBusiness'],
    name: 'Ana Paula | Fisioterapeuta',
    url,
    telephone: '+' + CONFIG.whatsapp,
    address: {
      '@type': 'PostalAddress',
      streetAddress: e.rua,
      addressLocality: e.cidade,
      addressRegion: e.uf,
      postalCode: e.cep,
      addressCountry: 'BR',
    },
    areaServed: [
      { '@type': 'City', name: 'Contagem' },
      { '@type': 'AdministrativeArea', name: 'Região Metropolitana de Belo Horizonte' },
    ],
    openingHoursSpecification: [{
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00', closes: '18:00',
    }],
    sameAs: [CONFIG.instagram.url],
    hasMap: e.mapsUrl,
  }
  if (ogImage) ld.image = ogImage
  const tags = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(desc)}" />`,
    CONFIG.rascunho ? `<meta name="robots" content="noindex, nofollow" />\n    <meta name="googlebot" content="noindex, nofollow" />` : '',
    `<link rel="canonical" href="${url}/" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="pt_BR" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(desc)}" />`,
    `<meta property="og:url" content="${url}/" />`,
    ogImage ? `<meta property="og:image" content="${ogImage}" />\n    <meta property="og:image:width" content="1200" />\n    <meta property="og:image:height" content="630" />\n    <meta property="og:image:alt" content="Ana Paula S. Araujo, fisioterapeuta, sentada ao lado de uma poltrona" />` : '',
    `<meta name="twitter:card" content="${ogImage ? 'summary_large_image' : 'summary'}" />`,
    `<script type="application/ld+json">${JSON.stringify(ld)}</script>`,
  ].filter(Boolean).join('\n    ')
  return {
    name: 'seo-from-config',
    transformIndexHtml: (html) => html.replace('<!--SEO-->', tags).replace('<!--ENDERECO-->', esc(enderecoLinha())),
  }
}

export default defineConfig({ plugins: [react(), seo()] })
