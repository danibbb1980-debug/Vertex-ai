// Pré-renderiza o HTML (SEO, LCP, funciona sem JS) e gera /privacidade e /404.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const dist = path.resolve(process.env.DIST || "dist");
const ssrDir = path.resolve(".ssr");
const entry = fs.readdirSync(ssrDir).find((f) => /^entry-server\.(m?js)$/.test(f));
const mod = await import(pathToFileURL(path.join(ssrDir, entry)).href);

const tpl = fs.readFileSync(path.join(dist, "index.html"), "utf8");
const hasOg = fs.existsSync(path.join(dist, "og.png"));
const head = mod.buildHead({ ogImage: hasOg ? "/og.png" : undefined });

if (/localhost/.test(mod.CONFIG.siteUrl)) throw new Error("CONFIG.siteUrl não pode ser localhost");

const html = tpl.replace("<!--head-->", head).replace("<!--app-->", mod.renderApp());
fs.writeFileSync(path.join(dist, "index.html"), html);

// Páginas estáticas, sem JS, com o mesmo CSS.
const css = [...tpl.matchAll(/<link rel="stylesheet"[^>]*>/g)].map((m) => m[0]).join("\n    ");
const pagina = (titulo, corpo, canonical) => `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="theme-color" content="#0b0b0c" />
    <title>${titulo}</title>
    ${mod.robotsMetas()}
    ${canonical ? `<link rel="canonical" href="${mod.CONFIG.siteUrl}${canonical}" />` : ""}
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    <link rel="preload" href="/fonts/gloock-400.woff2" as="font" type="font/woff2" crossorigin />
    ${css}
  </head>
  <body>
${corpo}
  </body>
</html>
`;
fs.writeFileSync(
  path.join(dist, "privacidade.html"),
  pagina(`Privacidade | ${mod.CONFIG.marca}`, mod.renderPrivacidade(), "/privacidade"),
);
fs.writeFileSync(path.join(dist, "404.html"), pagina(`Página não encontrada | ${mod.CONFIG.marca}`, mod.render404()));

// robots.txt e sitemap seguem CONFIG.rascunho (public/robots.txt é só o padrão de segurança).
const site = mod.CONFIG.siteUrl;
if (mod.CONFIG.rascunho) {
  fs.writeFileSync(path.join(dist, "robots.txt"), "User-agent: *\nDisallow: /\n");
  fs.rmSync(path.join(dist, "sitemap.xml"), { force: true });
} else {
  fs.writeFileSync(path.join(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`);
  fs.writeFileSync(
    path.join(dist, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${site}/</loc></url>\n  <url><loc>${site}/privacidade</loc></url>\n</urlset>\n`,
  );
}

fs.rmSync(ssrDir, { recursive: true, force: true });
console.log("prerender ok", { og: hasOg, bytes: html.length });
