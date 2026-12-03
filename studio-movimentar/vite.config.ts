import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { CONFIG } from "./src/config.ts";

/** Injeta URL absoluta, JSON-LD e metas a partir de src/config.ts */
function seoFromConfig(): Plugin {
  const e = CONFIG.endereco;
  const dias = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const abertos = CONFIG.horarios.filter((h) => h.abre && h.fecha);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HealthAndBeautyBusiness",
    name: CONFIG.marca.nome,
    url: CONFIG.siteUrl + "/",
    logo: CONFIG.siteUrl + "/logo-movimentar.png",
    image: CONFIG.siteUrl + "/og-movimentar.png",
    telephone: "+" + CONFIG.whatsapp,
    address: {
      "@type": "PostalAddress",
      streetAddress: e.rua,
      addressLocality: e.cidade,
      addressRegion: e.uf,
      postalCode: e.cep,
      addressCountry: "BR",
    },
    areaServed: [
      { "@type": "City", name: "Contagem" },
      { "@type": "AdministrativeArea", name: "Região Metropolitana de Belo Horizonte" },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: abertos.map((h) => dias[h.dia]),
        opens: abertos[0]?.abre,
        closes: abertos[0]?.fecha,
      },
    ],
    sameAs: [CONFIG.instagram.url],
    hasMap: e.maps,
  };
  return {
    name: "seo-from-config",
    transformIndexHtml(html) {
      return html
        .replaceAll("%SITE_URL%", CONFIG.siteUrl)
        .replace(
          "<!--JSONLD-->",
          `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`,
        );
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), seoFromConfig()],
  build: { target: "es2020", cssMinify: true },
});
