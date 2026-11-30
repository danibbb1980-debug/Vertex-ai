import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { CONFIG } from "./src/config";

const DIAS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function jsonLd() {
  const e = CONFIG.endereco;
  const horarios = Object.entries(CONFIG.horarios)
    .filter(([, h]) => h)
    .map(([d, h]) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: `https://schema.org/${DIAS[Number(d)]}`,
      opens: h!.abre,
      closes: h!.fecha,
    }));
  return {
    "@context": "https://schema.org",
    "@type": "Physiotherapy",
    name: `${CONFIG.nome}, ${CONFIG.titulo}`,
    description:
      "Fisioterapia ortopédica, traumato-ortopédica funcional, esportiva e geriátrica, no consultório ou a domicílio.",
    url: CONFIG.siteUrl + "/",
    telephone: CONFIG.telefoneSchema,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${e.logradouro} - ${e.bairro}`,
      addressLocality: e.cidade,
      addressRegion: e.uf,
      postalCode: e.cep,
      addressCountry: "BR",
    },
    hasMap: CONFIG.mapsUrl,
    openingHoursSpecification: horarios,
    areaServed: [
      { "@type": "City", name: "São João da Boa Vista" },
      { "@type": "City", name: "Águas da Prata" },
    ],
    sameAs: [CONFIG.instagram.url],
    employee: {
      "@type": "Person",
      name: CONFIG.nome,
      jobTitle: CONFIG.titulo,
      identifier: CONFIG.registro,
    },
  };
}

function htmlFromConfig(): Plugin {
  return {
    name: "html-from-config",
    transformIndexHtml(html, ctx) {
      // pré-carrega a serifada do título (LCP) para evitar troca tardia de fonte
      const fonte = Object.keys(ctx.bundle ?? {}).find((f) => /young-serif-latin-400-normal.*\.woff2$/.test(f));
      if (fonte) {
        html = html.replace(
          "</title>",
          `</title>\n    <link rel="preload" href="/${fonte}" as="font" type="font/woff2" crossorigin />`,
        );
      }
      const robots = CONFIG.rascunho
        ? `<meta name="robots" content="noindex, nofollow" />\n    <meta name="googlebot" content="noindex, nofollow" />`
        : `<meta name="robots" content="index, follow" />`;
      return html
        .replaceAll("%ROBOTS%", robots)
        .replaceAll("%SITE_URL%", CONFIG.siteUrl)
        .replace("%JSON_LD%", JSON.stringify(jsonLd()));
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), htmlFromConfig()],
});
