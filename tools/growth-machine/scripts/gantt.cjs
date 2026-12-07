const { chromium } = require('playwright');
(async () => {
  const [html, backup, out, ...upds] = process.argv.slice(2);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 }); const errs = [];
  p.on('pageerror', (e) => errs.push(e.message)); p.on('dialog', (d) => d.accept());
  await p.goto('file://' + html);
  const tab = (t) => p.evaluate((t) => { ui.tab = t; render(); }, t);
  await tab('data'); await p.setInputFiles('#importFile', backup); await p.waitForTimeout(400);
  for (const u of upds) { await tab('data'); await p.setInputFiles('#mergeFile', u); await p.waitForTimeout(150); }
  await p.evaluate(() => { document.getElementById('main').innerHTML = `<section class="card" id="gx" style="max-width:1100px">${phaseGantt(E(), { portal: true })}</section>`; });
  await p.waitForTimeout(200); await p.locator('#gx').screenshot({ path: out }); console.log('errs', JSON.stringify(errs)); await b.close();
})();
