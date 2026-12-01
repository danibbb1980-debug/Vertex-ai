import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { CONFIG } from "./src/config.ts";

const DIAS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function seo(): Plugin {
  const url = CONFIG.siteUrl.replace(/\/$/, "");
  const e = CONFIG.endereco;
  const jsonld = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: CONFIG.marca.nome,
    description: "Pilates e Fisioterapia em Contagem - MG, no Bairro Glória.",
    url: url + "/",
    image: url + "/og-movimento-humano.jpg",
    logo: url + "/logo-movimento-humano.svg",
    telephone: "+" + CONFIG.whatsapp,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${e.rua}, ${e.complemento}`,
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
    openingHoursSpecification: Object.entries(CONFIG.horarios).map(([d, h]) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "https://schema.org/" + DIAS[Number(d)],
      opens: h.abre,
      closes: h.fecha,
    })),
    sameAs: [CONFIG.instagram.url].filter(Boolean),
  };
  return {
    name: "movimento-seo",
    transformIndexHtml: {
      order: "post",
      handler(html, ctx) {
        const robots = CONFIG.rascunho
          ? '<meta name="robots" content="noindex, nofollow" />\n    <meta name="googlebot" content="noindex, nofollow" />'
          : '<meta name="robots" content="index, follow" />';
        const heroi = CONFIG.fotos.hero.src;
        let preload = heroi
          ? `\n    <link rel="preload" as="image" href="${heroi}-828.webp" imagesrcset="${heroi}-480.webp 480w, ${heroi}-828.webp 828w, ${heroi}-1170.webp 1170w" imagesizes="(min-width: 768px) 45vw, 100vw" fetchpriority="high" />`
          : "";
        let estilo = "";
        if (ctx.bundle) {
          // CSS embutido no HTML: evita uma requisição que bloqueia a renderização.
          for (const [nome, item] of Object.entries(ctx.bundle)) {
            if (nome.endsWith(".css") && item.type === "asset") {
              estilo = String(item.source);
              html = html.replace(new RegExp(`<link rel="stylesheet"[^>]*${nome.replace(/[.]/g, "\\.")}[^>]*>`), "");
            }
          }
          for (const f of Object.keys(ctx.bundle)) {
            if (/(lexend-exa-latin-300-normal|hanken-grotesk-latin-400-normal).*\.woff2$/.test(f))
              preload += `\n    <link rel="preload" href="/${f}" as="font" type="font/woff2" crossorigin />`;
          }
        }
        return html
          .replace('<html lang="pt-BR">', `<html lang="pt-BR" data-rascunho="${CONFIG.rascunho}">`)
          .replaceAll("%SITE_URL%", url)
          .replace("<!--ROBOTS-->", robots)
          .replace("<!--PRELOAD-->", preload + (estilo ? `\n    <style>${estilo}</style>` : ""))
          .replace(
            "<!--JSONLD-->",
            `<script type="application/ld+json">${JSON.stringify(jsonld)}</script>`
          );
      },
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), seo()],
  // Preact com camada de compatibilidade: o mesmo código React, com bem menos JavaScript.
  resolve: {
    alias: {
      "react-dom/server": "preact-render-to-string",
      "react-dom/client": "preact/compat/client",
      "react-dom": "preact/compat",
      "react/jsx-runtime": "preact/jsx-runtime",
      react: "preact/compat",
    },
  },
  ssr: { noExternal: ["preact", "preact-render-to-string"] },
  build: { target: "es2020", cssCodeSplit: false },
});
