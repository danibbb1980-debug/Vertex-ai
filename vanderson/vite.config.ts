import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { CONFIG, enderecoLinha } from './src/config';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function seo(): Plugin {
  const p = CONFIG.profissional;
  const url = CONFIG.siteUrl.replace(/\/$/, '');
  const title = `${p.nome} | Nutricionista Esportivo em Contagem - MG`;
  const desc = 'Nutrição esportiva, clínica e aplicada à estética no Eldorado, em Contagem - MG. Consulta presencial e online, com agendamento pelo WhatsApp.';
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'HealthAndBeautyBusiness',
    name: `${p.nome} · ${p.titulo} · ${p.registro}`,
    description: desc,
    url: url + '/',
    image: url + '/og-image.png',
    telephone: '+' + CONFIG.whatsapp,
    sameAs: [CONFIG.instagram.url],
    address: { '@type': 'PostalAddress', streetAddress: CONFIG.endereco.rua, addressLocality: CONFIG.endereco.cidade, addressRegion: CONFIG.endereco.uf, postalCode: CONFIG.endereco.cep, addressCountry: 'BR' },
    areaServed: ['Contagem', 'Região Metropolitana de Belo Horizonte'],
    openingHoursSpecification: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '20:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '08:00', closes: '15:00' },
    ],
    founder: { '@type': 'Person', name: p.nome, jobTitle: `${p.titulo} (${p.registro})`, alumniOf: 'Centro Universitário UNA' },
    knowsAbout: CONFIG.areas,
  };
  const head = `
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(desc)}" />
    ${CONFIG.rascunho ? '<meta name="robots" content="noindex, nofollow" />\n    <meta name="googlebot" content="noindex, nofollow" />' : ''}
    <link rel="canonical" href="${url}/" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="pt_BR" />
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(desc)}" />
    <meta property="og:url" content="${url}/" />
    <meta property="og:image" content="${url}/og-image.png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="Logo de ${esc(p.nome)}, nutricionista clínico e esportivo" />
    <meta name="twitter:card" content="summary_large_image" />
    <script type="application/ld+json">${JSON.stringify(ld)}</script>
    ${p.foto ? `<link rel="preload" as="image" href="${p.foto}" type="image/webp" fetchpriority="high" />` : ''}`;
  return { name: 'seo', transformIndexHtml: (html) => html.replace('<!--SEO-->', head) };
}

export default defineConfig({ plugins: [react(), tailwindcss(), seo()] });
