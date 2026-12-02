import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { CONFIG, enderecoCompleto } from "./src/config.ts";

const e = CONFIG.endereco;
const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["Physiotherapist", "MedicalBusiness"],
  name: CONFIG.marca,
  description: "Fisioterapia, pós-operatório e drenagem linfática no bairro Riacho das Pedras, em Contagem - MG.",
  url: CONFIG.siteUrl,
  image: `${CONFIG.siteUrl}/og.jpg`,
  telephone: "+55-31-99402-4590",
  employee: {
    "@type": "Person",
    name: CONFIG.profissional.nome,
    jobTitle: CONFIG.profissional.titulo,
    identifier: CONFIG.profissional.crefito,
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: e.rua,
    addressLocality: e.cidade,
    addressRegion: e.uf,
    postalCode: e.cep,
    addressCountry: "BR",
  },
  hasMap: e.maps,
  areaServed: [
    { "@type": "City", name: "Contagem" },
    { "@type": "AdministrativeArea", name: "Região Metropolitana de Belo Horizonte" },
  ],
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "07:00", closes: "20:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "07:00", closes: "12:00" },
  ],
  sameAs: [CONFIG.instagram.url],
};

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "inject-config",
      transformIndexHtml(html) {
        return html
          .replaceAll("%SITE_URL%", CONFIG.siteUrl)
          .replace("%ADDRESS%", enderecoCompleto())
          .replace("%JSONLD%", JSON.stringify(jsonLd));
      },
    },
  ],
});
