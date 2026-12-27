// usage: node render.js cases/case-04.js  -> out/<dir>/slide-XX.png
const path = require('path'), fs = require('fs');
const { chromium } = require('playwright');
(async () => {
  const mod = require(path.resolve(process.argv[2]));
  const lib = require('./lib');
  const html = lib.page(mod.slides);
  const f = path.join(__dirname, '_render.html'); fs.writeFileSync(f, html);
  const out = path.join(__dirname, 'out', mod.dir); fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  await p.goto('file://' + f); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400);
  const els = await p.$$('section.slide');
  for (let i = 0; i < els.length; i++) await els[i].screenshot({ path: path.join(out, `slide-${String(i + 1).padStart(2, '0')}.png`) });
  await b.close(); fs.unlinkSync(f); console.log('rendered', els.length, '->', out);
})();
