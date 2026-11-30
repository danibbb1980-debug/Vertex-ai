import { CONFIG, enderecoLinha } from "./config";
import { FAQ } from "./components/Duvidas";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const TITLE = `${CONFIG.marca} | Fisioterapia em ${CONFIG.cidade} - ${CONFIG.uf}`;
export const DESCRIPTION = `Fisioterapia ortopédica, traumatológica e esportiva em ${CONFIG.cidade} - ${CONFIG.uf}, na clínica ou a domicílio. Agendamento pelo WhatsApp.`;

const DIAS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export function robotsMetas(): string {
  return CONFIG.rascunho
    ? `<meta name="robots" content="noindex, nofollow" />\n    <meta name="googlebot" content="noindex, nofollow" />`
    : `<meta name="robots" content="index, follow" />`;
}

export function buildHead(opts: { ogImage?: string } = {}): string {
  const url = `${CONFIG.siteUrl}/`;
  const e = CONFIG.endereco;
  const jsonld = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: CONFIG.marca,
    description: DESCRIPTION,
    url,
    telephone: `+${CONFIG.whatsapp}`,
    email: CONFIG.email || undefined,
    address: {
      "@type": "PostalAddress",
      streetAddress: e.logradouro,
      addressLocality: e.cidade,
      addressRegion: e.uf,
      postalCode: e.cep,
      addressCountry: "BR",
    },
    areaServed: { "@type": "City", name: `${CONFIG.cidade} - ${CONFIG.uf}` },
    openingHoursSpecification: CONFIG.horarios.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.dias.map((d) => DIAS[d]),
      opens: h.abre,
      closes: h.fecha,
    })),
    medicalSpecialty: "Physiotherapy",
    sameAs: CONFIG.instagram.url ? [CONFIG.instagram.url] : undefined,
    image: opts.ogImage ? `${CONFIG.siteUrl}${opts.ogImage}` : undefined,
    employee: {
      "@type": "Person",
      name: CONFIG.profissional.nome,
      jobTitle: CONFIG.profissional.cargo,
      identifier: CONFIG.profissional.registro,
    },
  };
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  const og = opts.ogImage
    ? `
    <meta property="og:image" content="${CONFIG.siteUrl}${opts.ogImage}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${esc(CONFIG.marca)}" />
    <meta name="twitter:card" content="summary_large_image" />`
    : `\n    <meta name="twitter:card" content="summary" />`;
  return `<title>${esc(TITLE)}</title>
    <meta name="description" content="${esc(DESCRIPTION)}" />
    ${robotsMetas()}
    <link rel="canonical" href="${url}" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="pt_BR" />
    <meta property="og:site_name" content="${esc(CONFIG.marca)}" />
    <meta property="og:title" content="${esc(TITLE)}" />
    <meta property="og:description" content="${esc(DESCRIPTION)}" />
    <meta property="og:url" content="${url}" />${og}
    <meta name="geo.placename" content="${esc(`${CONFIG.cidade} - ${CONFIG.uf}`)}" />
    <script type="application/ld+json">${JSON.stringify(jsonld).replace(/</g, "\\u003c")}</script>
    <script type="application/ld+json">${JSON.stringify(faq).replace(/</g, "\\u003c")}</script>`;
}

export { enderecoLinha };
