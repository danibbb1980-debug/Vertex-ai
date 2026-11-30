import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { CONFIG, enderecoCompleto } from './src/config'

const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

function seo(): Plugin {
  const url = CONFIG.siteUrl.replace(/\/$/, '')
  const e = CONFIG.endereco
  const jsonld = {
    '@context': 'https://schema.org',
    '@type': 'MedicalClinic',
    name: CONFIG.marca.nome,
    description: 'Ortopedia, reabilitação e esporte em São João da Boa Vista - SP.',
    url: url + '/',
    image: url + '/og.jpg',
    logo: url + '/logo-atletica.svg',
    telephone: '+55-19-3633-5186',
    email: CONFIG.email || undefined,
    address: {
      '@type': 'PostalAddress',
      streetAddress: e.rua,
      addressLocality: e.cidade,
      addressRegion: e.uf,
      postalCode: e.cep,
      addressCountry: 'BR',
    },
    areaServed: { '@type': 'City', name: 'São João da Boa Vista' },
    hasMap: e.mapsUrl,
    sameAs: [CONFIG.instagram.url],
    medicalSpecialty: ['Orthopedic', 'PhysicalTherapy', 'SportsMedicine'],
    openingHoursSpecification: CONFIG.horarios.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.dias.map((d) => `https://schema.org/${dayNames[d]}`),
      opens: h.abre,
      closes: h.fecha,
    })),
  }
  void enderecoCompleto
  return {
    name: 'seo',
    transformIndexHtml(html) {
      return html
        .replaceAll('%SITE_URL%', url)
        .replace('<!--JSONLD-->', `<script type="application/ld+json">${JSON.stringify(jsonld)}</script>`)
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), seo()],
  build: { target: 'es2020', cssMinify: true },
})
