import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { CONFIG, enderecoLinha } from "./src/config";

const diasSchema = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function jsonLd() {
  const e = CONFIG.endereco;
  const horas = Object.entries(CONFIG.horarios).flatMap(([d, turnos]) =>
    turnos.map((t) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: `https://schema.org/${diasSchema[Number(d)]}`,
      opens: t.abre,
      closes: t.fecha,
    })),
  );
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "SportsActivityLocation",
    name: CONFIG.marca,
    description: `Pilates em ${e.cidade} - ${e.uf}.`,
    url: CONFIG.siteUrl,
    logo: `${CONFIG.siteUrl}/logo-harmonica.svg`,
    image: `${CONFIG.siteUrl}/og.png`,
    telephone: `+${CONFIG.telefone}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: e.rua,
      addressLocality: e.cidade,
      addressRegion: e.uf,
      postalCode: e.cep,
      addressCountry: "BR",
    },
    areaServed: { "@type": "City", name: e.cidade },
    hasMap: e.maps,
    sameAs: [CONFIG.instagram.url],
    openingHoursSpecification: horas,
  };
  return JSON.stringify(data);
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "html-config",
      transformIndexHtml(html) {
        return html
          .replaceAll("%SITE_URL%", CONFIG.siteUrl)
          .replace("%JSON_LD%", jsonLd())
          .replaceAll("%ENDERECO%", enderecoLinha);
      },
    },
  ],
});
