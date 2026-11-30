// Exporta PNGs em alta resolução da logo (usa o Chromium do ambiente).
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const fs = require('fs'); const path = require('path');
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage({ deviceScaleFactor: 1 });
  for (const [f, bg] of [['logo-giovana-jeronimo', '#F6F1EA'], ['logo-giovana-jeronimo-fundo-escuro', '#4A362E'], ['simbolo', 'transparent']]) {
    const svg = fs.readFileSync(path.join(__dirname, '../public/brand', f + '.svg'), 'utf8');
    const m = svg.match(/width="(\d+)" height="(\d+)"/); const w = +m[1] * 2, h = +m[2] * 2;
    await pg.setViewportSize({ width: w, height: h });
    await pg.setContent('<body style="margin:0;background:transparent">' + svg.replace(/width="\d+" height="\d+"/, 'width="' + w + '" height="' + h + '"') + '</body>');
    await pg.screenshot({ path: path.join(__dirname, '../public/brand', f + '.png'), omitBackground: true });
  }
  await b.close();
})();
