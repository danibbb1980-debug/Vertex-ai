import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { CONFIG, enderecoLinha } from './src/config';

// Injeta no index.html os metadados vindos de src/config.ts (SEO, OG, JSON-LD, noindex).
function metadados(): Plugin {
  const url = CONFIG.siteUrl.replace(/\/$/, '');
  const titulo = `${CONFIG.marca.nome} | Fisioterapia e Pilates em ${CONFIG.cidade} - ${CONFIG.uf}`;
  const descricao = `Fisioterapia e Pilates terapêutico em ${CONFIG.cidade} - ${CONFIG.uf}, com foco em coluna e atendimento somente com hora marcada. Agendamento pelo WhatsApp.`;
  const e = CONFIG.endereco;
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'MedicalBusiness',
    name: CONFIG.marca.nome,
    url: `${url}/`,
    image: `${url}/og.jpg`,
    logo: `${url}/marca/logo-fisioclinica.png`,
    telephone: `+${CONFIG.whatsapp}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: e.rua,
      addressLocality: e.cidade,
      addressRegion: e.uf,
      postalCode: e.cep,
      addressCountry: 'BR',
    },
    areaServed: { '@type': 'City', name: `${CONFIG.cidade} - ${CONFIG.uf}` },
    sameAs: [CONFIG.instagram.url],
    medicalSpecialty: 'PhysicalTherapy',
  };
  const robots = CONFIG.rascunho ? 'noindex, nofollow' : 'index, follow';
  const head = `
    <title>${titulo}</title>
    <meta name="description" content="${descricao}" />
    <meta name="robots" content="${robots}" />
    <meta name="googlebot" content="${robots}" />
    <link rel="canonical" href="${url}/" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="pt_BR" />
    <meta property="og:site_name" content="${CONFIG.marca.nome}" />
    <meta property="og:title" content="${titulo}" />
    <meta property="og:description" content="${descricao}" />
    <meta property="og:url" content="${url}/" />
    <meta property="og:image" content="${url}/og.jpg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="Marca da ${CONFIG.marca.nome} e retrato de ${CONFIG.profissional.nome}" />
    <meta name="twitter:card" content="summary_large_image" />
    <script type="application/ld+json">${JSON.stringify(ld)}</script>
    <!-- endereço: ${enderecoLinha()} -->`;
  return {
    name: 'metadados-config',
    transformIndexHtml: (html) => html.replace('<!--METADADOS-->', head),
  };
}

export default defineConfig({
  plugins: [react(), metadados()],
  build: { target: 'es2020', cssCodeSplit: false },
});
