// Auditoria do HTML renderizado: links, termos proibidos, noindex.
const { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
  const res = await p.goto("http://localhost:4173/", { waitUntil: "networkidle" });
  const links = await p.$$eval("a[href]", (as) => as.map((a) => a.getAttribute("href")));
  const wa = {}; for (const l of links.filter((l) => l.includes("wa.me"))) { const t = new URL(l).searchParams.get("text"); wa[t] = (wa[t] || 0) + 1; }
  console.log("WhatsApp links por mensagem:", wa);
  console.log("Outros externos:", [...new Set(links.filter((l) => /^https?:/.test(l) && !l.includes("wa.me")))]);
  const ids = await p.$$eval("[id]", (e) => e.map((x) => x.id));
  console.log("Âncoras quebradas:", links.filter((l) => l.startsWith("#") && !ids.includes(l.slice(1))));
  const text = (await p.evaluate(() => document.body.innerText)).toLowerCase();
  const html = (await p.content()).toLowerCase();
  const termos = ["confirmar", "substituir", "[", "lorem", "garant", "100%", "padrão ouro", "elimin", "solução", "2017", "especialista", "dor", "cura", "alívio", "trata", "alta performance", "tecnologia de ponta", "melhor", "referência", "excelência", "único", "pioneiro", "localhost", "em breve", "humanizado", "carinho", "agendado", "confirmad", "em instantes", "minutos"];
  for (const t of termos) {
    const re = new RegExp(t.replace(/[[\]]/g, "\\$&"), "g");
    const hits = [...text.matchAll(re)].map((m) => text.slice(Math.max(0, m.index - 40), m.index + 40).replace(/\s+/g, " "));
    if (hits.length) console.log(`"${t}" (${hits.length}):`, hits.slice(0, 6));
  }
  console.log("robots meta:", await p.$$eval('meta[name="robots"],meta[name="googlebot"]', (m) => m.map((x) => x.content)));
  console.log("canonical/og:", await p.$$eval('link[rel=canonical],meta[property="og:url"],meta[property="og:image"]', (m) => m.map((x) => x.href || x.content)));
  console.log("h1:", await p.$$eval("h1", (h) => h.map((x) => x.textContent)));
  console.log("h2:", await p.$$eval("h2", (h) => h.map((x) => x.textContent)));
  console.log("title:", await p.title());
  console.log("imgs sem alt:", await p.$$eval("img:not([alt])", (i) => i.length), "| localhost no html:", html.includes("localhost"));
  const small = await p.$$eval("a,button,select,input,textarea", (els) => els.filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && r.height < 44 && !e.closest("p"); }).map((e) => `${e.tagName}:${(e.textContent||e.name).trim().slice(0,30)}:${Math.round(e.getBoundingClientRect().height)}`));
  console.log("alvos < 44px (fora de texto corrido):", small);
  await b.close();
})();
