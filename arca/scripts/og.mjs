// Gera public/og.png (1200x630) e ícones PNG a partir da marca vetorial. Uso: node scripts/og.mjs
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const root = path.resolve(".");
const { aPath, arcaPath } = JSON.parse(fs.readFileSync("scripts/.mark.json", "utf8"));
const mark = (fill) => `<svg viewBox="60 225 880 785" style="width:100%;height:auto;display:block"><defs><mask id="b" maskUnits="userSpaceOnUse" x="-200" y="0" width="1400" height="1200"><rect x="-200" y="0" width="1400" height="1200" fill="#fff"/><rect x="-200" y="540" width="1400" height="235" fill="#000"/></mask></defs><path d="${aPath}" fill="${fill}" mask="url(#b)"/><path d="${arcaPath}" fill="${fill}"/></svg>`;
const og = `<!doctype html><html><head><style>
@font-face{font-family:G;src:url(file://${root}/public/fonts/gloock-400.woff2)}
@font-face{font-family:H;src:url(file://${root}/public/fonts/hanken-500.woff2)}
body{margin:0;width:1200px;height:630px;background:#0b0b0c;color:#f6f5f2;position:relative;overflow:hidden}
.ring{position:absolute;right:70px;top:65px;width:500px;height:500px;border-radius:50%;box-shadow:inset 0 0 0 1.6px #1f8fd0}
.big{position:absolute;right:-150px;top:-170px;width:970px;height:970px;border-radius:50%;box-shadow:inset 0 0 0 1px #1b1b1e}
.m{position:absolute;right:155px;top:165px;width:330px}
.t{position:absolute;left:80px;top:150px;font-family:G;font-size:84px;line-height:.92;letter-spacing:-1.5px}
.l{position:absolute;left:82px;top:92px;font-family:H;font-size:17px;letter-spacing:3.4px;text-transform:uppercase;color:#a4a39e}
.c{position:absolute;left:82px;bottom:86px;font-family:H;font-size:21px;color:#a4a39e}
</style></head><body><div class="big"></div><div class="ring"></div><div class="m">${mark("#f6f5f2")}</div>
<div class="l">São João da Boa Vista - SP</div><div class="t">Arca<br>Fisioterapia<br>Especializada</div>
<div class="c">Fernanda Maltempe · Fisioterapeuta · CREFITO 3/221720-F</div></body></html>`;
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
const tmp = path.join(root, "scripts/.og.html");
fs.writeFileSync(tmp, og);
await p.goto(`file://${tmp}`, { waitUntil: "load" });
await p.evaluate(() => document.fonts.ready);
await p.screenshot({ path: "public/og.png" });
const fav = fs.readFileSync("public/favicon.svg", "utf8");
for (const [name, size] of [["apple-touch-icon.png", 180], ["favicon-32.png", 32], ["icon-512.png", 512]]) {
  const q = await b.newPage({ viewport: { width: size, height: size } });
  const bg = name.startsWith("apple") ? "#0b0b0c" : "transparent";
  await q.setContent(`<body style="margin:0;background:${bg}">${fav.replace("<svg ", `<svg width="${size}" height="${size}" `)}</body>`);
  await q.screenshot({ path: `public/${name}`, omitBackground: bg === "transparent" });
}
await b.close();
fs.rmSync(tmp);
console.log("ok");
