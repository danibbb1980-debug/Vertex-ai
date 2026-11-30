// Screenshots de verificação: node scripts/shots.cjs <saida> [reduce]
const { chromium } = require("playwright");
const out = process.argv[2];
const reduce = process.argv[3] === "reduce";
(async () => {
  const b = await chromium.launch();
  const errors = [];
  for (const [w, h] of [[390, 844], [1280, 800]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, reducedMotion: reduce ? "reduce" : "no-preference" });
    const p = await ctx.newPage();
    p.on("console", (m) => m.type() === "error" && errors.push(`${w}: ${m.text()}`));
    p.on("pageerror", (e) => errors.push(`${w}: ${e.message}`));
    await p.goto("http://localhost:4173/", { waitUntil: "networkidle" });
    await p.waitForTimeout(3800);
    await p.screenshot({ path: `${out}/hero-${w}.png` });
    const sw = await p.evaluate(() => document.documentElement.scrollWidth);
    console.log(w, "scrollWidth", sw);
    for (const id of ["atuacao", "atendimento", "sobre", "como-funciona", "duvidas", "contato", "agendar"]) {
      await p.evaluate((id) => document.getElementById(id).scrollIntoView({ behavior: "instant" }), id);
      await p.waitForTimeout(1400);
      await p.screenshot({ path: `${out}/${id}-${w}.png` });
    }
    await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await p.waitForTimeout(1400);
    await p.screenshot({ path: `${out}/fim-${w}.png` });
    await ctx.close();
  }
  console.log("errors:", errors);
  await b.close();
})();
