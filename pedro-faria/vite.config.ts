import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { CONFIG } from './src/config.ts'

/** Injeta SEO, noindex e JSON-LD no index.html a partir de src/config.ts. */
function seo(): Plugin {
  const url = CONFIG.siteUrl.replace(/\/$/, '')
  const titulo = `${CONFIG.nome} | ${CONFIG.titulo} em ${CONFIG.cidade} - ${CONFIG.uf}`
  const descricao = `Fisioterapia ortopédica, desportiva e traumato-ortopédica em ${CONFIG.cidade} - ${CONFIG.uf}. ${CONFIG.registro}. Agendamento pelo WhatsApp.`
  const dias = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'Physician',
    name: CONFIG.nome,
    description: descricao,
    url: `${url}/`,
    telephone: `+${CONFIG.whatsapp}`,
    image: `${url}/og.jpg`,
    medicalSpecialty: 'PhysicalTherapy',
    identifier: CONFIG.registro,
    address: {
      '@type': 'PostalAddress',
      addressLocality: CONFIG.cidade,
      addressRegion: CONFIG.uf,
      addressCountry: 'BR',
      ...(CONFIG.endereco ? { streetAddress: CONFIG.endereco } : {}),
    },
    areaServed: CONFIG.cidade,
    sameAs: [CONFIG.instagram],
    openingHoursSpecification: CONFIG.horarios.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.dias.map((d) => dias[d]),
      opens: h.abre,
      closes: h.fecha,
    })),
  }
  const robots = CONFIG.rascunho
    ? '<meta name="robots" content="noindex, nofollow" />\n    <meta name="googlebot" content="noindex, nofollow" />'
    : '<meta name="robots" content="index, follow" />'
  return {
    name: 'seo-config',
    transformIndexHtml(html) {
      return html
        .replaceAll('%TITULO%', titulo)
        .replaceAll('%DESCRICAO%', descricao)
        .replaceAll('%URL%', url)
        .replace('%ROBOTS%', robots)
        .replace('%JSONLD%', JSON.stringify(ld))
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), seo()],
})
