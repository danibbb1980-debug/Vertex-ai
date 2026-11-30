import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { existsSync } from 'node:fs'
import { CONFIG, enderecoCompleto } from './src/config'

const DIAS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

function seo(): Plugin {
  const url = CONFIG.siteUrl.replace(/\/$/, '') + '/'
  const title = `${CONFIG.marca} | Fisioterapia e Pilates em ${CONFIG.cidade} - ${CONFIG.uf}`
  const desc = `Fisioterapia, Pilates e pré e pós-operatório em ${CONFIG.cidade} - ${CONFIG.uf}. Peça o seu horário pelo WhatsApp.`
  const temOg = existsSync('public/og.jpg')
  const e = CONFIG.endereco
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'MedicalBusiness',
    name: CONFIG.marca,
    description: desc,
    url,
    telephone: '+' + CONFIG.whatsapp,
    ...(temOg ? { image: url + 'og.jpg' } : {}),
    address: {
      '@type': 'PostalAddress',
      streetAddress: e.rua,
      addressLocality: e.cidade,
      addressRegion: e.uf,
      postalCode: e.cep,
      addressCountry: 'BR',
    },
    areaServed: { '@type': 'City', name: `${CONFIG.cidade} - ${CONFIG.uf}` },
    openingHoursSpecification: Object.entries(CONFIG.horarios.dias)
      .filter(([, h]) => h)
      .map(([d, h]) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: DIAS[+d], opens: h!.abre, closes: h!.fecha })),
    sameAs: [CONFIG.instagram.url],
  }
  const robots = CONFIG.rascunho ? 'noindex, nofollow' : 'index, follow'
  const head = `
    <title>${title}</title>
    <meta name="description" content="${desc}" />
    <meta name="robots" content="${robots}" />
    <meta name="googlebot" content="${robots}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="pt_BR" />
    <meta property="og:site_name" content="${CONFIG.marca}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${desc}" />
    <meta property="og:url" content="${url}" />
    ${temOg ? `<meta property="og:image" content="${url}og.jpg" />\n    <meta property="og:image:width" content="1200" />\n    <meta property="og:image:height" content="630" />\n    <meta property="og:image:alt" content="Fachada da ${CONFIG.marca} em ${CONFIG.cidade}" />` : ''}
    ${existsSync(`public/fotos/${CONFIG.fotoHero}-640.webp`) ? `<link rel="preload" as="image" type="image/webp" fetchpriority="high" href="/fotos/${CONFIG.fotoHero}-640.webp" imagesrcset="/fotos/${CONFIG.fotoHero}-640.webp 640w, /fotos/${CONFIG.fotoHero}-1200.webp 1200w" imagesizes="(min-width: 1024px) 14rem, 45vw" />` : ''}
    <meta name="twitter:card" content="${temOg ? 'summary_large_image' : 'summary'}" />
    <script type="application/ld+json">${JSON.stringify(ld)}</script>`
  void enderecoCompleto
  return {
    name: 'seo',
    transformIndexHtml: (html, ctx) => {
      const fontes = Object.keys(ctx.bundle ?? {})
        .filter((f) => /(young-serif-latin-400|hanken-grotesk-latin-(400|600))-normal-.*\.woff2$/.test(f))
        .map((f) => `<link rel="preload" as="font" type="font/woff2" href="/${f}" crossorigin />`)
        .join('\n    ')
      return html.replace('<!--SEO-->', head + (fontes ? '\n    ' + fontes : ''))
    },
  }
}

export default defineConfig({ plugins: [react(), tailwindcss(), seo()] })
