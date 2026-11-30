// Gera public/og.jpg (1200x630) com a foto e a tipografia da marca.
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const path = require('path');
const pub = 'file://' + path.join(__dirname, '../public');
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1200, height: 630 } });
  const html = `<html><head><style>
  @font-face{font-family:N;src:url(${pub}/fonts/newsreader.woff2)}
  @font-face{font-family:H;src:url(${pub}/fonts/hanken-600.woff2)}
  body{margin:0;width:1200px;height:630px;background:#F6F1EA;position:relative;overflow:hidden;color:#4A362E}
  .t{position:absolute;left:72px;top:92px}
  .r{font:600 15px H;letter-spacing:.2em;text-transform:uppercase;color:#9c5a80}
  h1{font:400 112px/0.92 N;letter-spacing:-.035em;margin:28px 0 0}
  .s{font:600 19px H;color:#6B6A66;margin-top:30px}
  .f{font:italic 380 36px N;margin-top:26px}
  .p{position:absolute;right:80px;top:56px;width:380px;height:574px}
  .p .in{position:absolute;left:9%;right:9%;top:6.4%;bottom:0;overflow:hidden;border-radius:50% 50% 0 0/31.4% 31.4% 0 0;background:#f2d7ae}
  .p img{width:100%;height:100%;object-fit:cover;object-position:50% 30%}
  .p svg{position:absolute;inset:0}
  .chao{position:absolute;left:0;right:0;bottom:0;height:1.5px;background:#C98FB0}
  .g{position:absolute;right:-60px;top:-40px;width:640px;height:720px;background:radial-gradient(closest-side,rgba(242,215,174,.6),rgba(242,215,174,0))}
  </style></head><body><div class="g"></div>
  <div class="t"><div class="r">Fisioterapia domiciliar</div><h1>Giovana<br>&nbsp;&nbsp;Jeronimo</h1>
  <div class="s">Fisioterapeuta · CREFITO 3/341507-F</div><div class="f">Vamos cuidar de quem você ama?</div>
  <div class="s" style="margin-top:14px;font-weight:600">São João da Boa Vista e Águas da Prata - SP</div></div>
  <div class="p"><div class="in"><img src="${pub}/img/giovana-jaleco-900.jpg"></div>
  <svg viewBox="0 0 400 560" preserveAspectRatio="none"><path d="M 12 560 L 12 200 A 188 188 0 0 1 388 200 L 388 560" fill="none" stroke="#4A362E" stroke-width="1.6"/></svg></div>
  <div class="chao"></div></body></html>`;
  const tmp = path.join(require('os').tmpdir(), 'og-giovana.html'); require('fs').writeFileSync(tmp, html);
  await pg.goto('file://' + tmp, { waitUntil: 'load' });
  await pg.evaluate(() => document.fonts.ready);
  await pg.screenshot({ path: path.join(__dirname, '../public/og.jpg'), type: 'jpeg', quality: 86 });
  await b.close();
})();
