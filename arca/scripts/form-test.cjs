// Testa o fluxo do formulário: node scripts/form-test.cjs <largura>
const { chromium } = require("playwright");
const w = Number(process.argv[2] || 375);
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: w, height: 800 }, locale: "pt-BR" });
  const p = await ctx.newPage();
  const reqs = [];
  await p.goto("http://localhost:4173/#agendar", { waitUntil: "networkidle" });
  p.on("request", (r) => reqs.push(r.url()));
  const f = (l) => p.getByLabel(l, { exact: false });
  // 1) envio vazio
  await p.getByRole("button", { name: "Enviar solicitação pelo WhatsApp" }).click();
  console.log("erros vazios:", await p.locator('[id$="-erro"]').allTextContents());
  console.log("foco:", await p.evaluate(() => document.activeElement.id));
  // 2) fim de semana
  const ds = await p.evaluate(() => { const d = new Date(); d.setDate(d.getDate() + ((6 - d.getDay() + 7) % 7 || 7)); return d.toISOString().slice(0, 10); });
  await f("Nome completo").fill("Maria José da Conceição");
  await f("Local do atendimento").selectOption({ index: 1 });
  await f("Data preferida").fill(ds);
  console.log("sábado", ds, "->", await p.locator('[id$="data-erro"]').textContent(), "| hora disabled:", await f("Horário preferido").isDisabled());
  // 3) sexta e segunda: blocos
  const dia = (wd) => p.evaluate((wd) => { const d = new Date(); d.setDate(d.getDate() + 1); while (d.getDay() !== wd) d.setDate(d.getDate() + 1); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`; }, wd);
  const sex = await dia(5);
  await f("Data preferida").fill(sex);
  console.log("sexta", sex, await p.locator('select[name="hora"] option').allTextContents());
  const seg = await dia(1);
  await f("Data preferida").fill(seg);
  console.log("segunda", seg, await p.locator('select[name="hora"] option').allTextContents());
  // 4) clínica sem horário -> erro
  await p.getByRole("button", { name: "Enviar solicitação pelo WhatsApp" }).click();
  console.log("sem horário:", await p.locator('[id$="-erro"]').allTextContents());
  await f("Horário preferido").selectOption("08:00");
  await f("Atendimento desejado").selectOption("Fisioterapia esportiva");
  await p.locator('textarea[name="obs"]').fill("Dor no joelho? Não precisa. Teste: ação, coração & ç.");
  const [popup] = await Promise.all([ctx.waitForEvent("page"), p.getByRole("button", { name: "Enviar solicitação pelo WhatsApp" }).click()]);
  const url = await p.getByRole("link", { name: "Abrir WhatsApp" }).getAttribute("href");
  console.log("URL:", url.slice(0, 48), "| popup aberto:", !!popup);
  const text = new URL(url).searchParams.get("text");
  console.log("MENSAGEM:\n" + text);
  console.log("confirmação:", (await p.locator('[role="status"]').innerText()).replace(/\n+/g, " | "));
  // 5) Em casa: horário opcional
  await p.getByRole("button", { name: "Fazer outra solicitação" }).click();
  await f("Nome completo").fill("João");
  await f("Local do atendimento").selectOption("Em casa");
  console.log("ajuda em casa:", await p.locator('[id$="hora-ajuda"]').textContent());
  const [pop2] = await Promise.all([ctx.waitForEvent("page"), p.getByRole("button", { name: "Enviar solicitação pelo WhatsApp" }).click()]);
  console.log("MENSAGEM casa:\n" + new URL(await p.getByRole("link", { name: "Abrir WhatsApp" }).getAttribute("href")).searchParams.get("text"), !!pop2);
  const own = reqs.filter((u) => !u.includes("wa.me"));
  console.log("requisições ao próprio site após carregar:", own);
  console.log("localStorage:", await p.evaluate(() => localStorage.length), "cookies:", (await ctx.cookies()).length);
  await b.close();
})();
