import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { CONFIG } from './src/config'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function head(): Plugin {
  const url = CONFIG.siteUrl.replace(/\/$/, '')
  const title = 'Spectrum Re-habilitar | Clínica de Fonoaudiologia, Psicologia e Fisioterapia em Contagem - MG'
  const desc =
    'Fonoaudiologia, psicologia, fisioterapia, nutrição e psicopedagogia no Centro de Contagem - MG. Agendamento pelo WhatsApp.'
  const e = CONFIG.endereco
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'MedicalBusiness',
    name: CONFIG.marca,
    alternateName: CONFIG.nomePublico,
    url: url + '/',
    logo: url + '/logo-spectrum.svg',
    image: url + '/og-image.png',
    telephone: CONFIG.telefoneLink,
    address: {
      '@type': 'PostalAddress',
      streetAddress: e.rua,
      addressLocality: e.cidade,
      addressRegion: e.uf,
      postalCode: e.cep,
      addressCountry: 'BR',
    },
    areaServed: ['Contagem', 'Região Metropolitana de Belo Horizonte'],
    medicalSpecialty: ['SpeechPathology', 'Psychology', 'PhysicalTherapy', 'DietNutrition'],
    sameAs: [CONFIG.instagram],
    hasMap: e.mapsUrl,
    openingHoursSpecification: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '18:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '08:00', closes: '13:00' },
    ],
  }
  const tags = `
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(desc)}" />
    ${CONFIG.rascunho ? '<meta name="robots" content="noindex, nofollow" />\n    <meta name="googlebot" content="noindex, nofollow" />' : ''}
    <link rel="canonical" href="${url}/" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="pt_BR" />
    <meta property="og:site_name" content="${esc(CONFIG.marca)}" />
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(desc)}" />
    <meta property="og:url" content="${url}/" />
    <meta property="og:image" content="${url}/og-image.png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="Logo da Spectrum Re-habilitar" />
    <meta name="twitter:card" content="summary_large_image" />
    <script type="application/ld+json">${JSON.stringify(ld)}</script>`
  return { name: 'spectrum-head', transformIndexHtml: (html) => html.replace('<!--HEAD-->', tags) }
}

export default defineConfig({ plugins: [react(), tailwindcss(), head()] })
