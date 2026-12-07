// Load the Studio, import a backup, merge update files in order, write the merged client and report page errors.
// usage: node merge.cjs <studio.html> <backup.tgm.json> <out.json> [updates...]
const { chromium } = require('playwright'); const fs = require('fs');
(async () => {
  const [html, backup, out, ...upds] = process.argv.slice(2);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 1000 } }); const errs = [];
  p.on('pageerror', (e) => errs.push(e.message)); p.on('dialog', (d) => d.accept());
  await p.goto('file://' + html);
  const tab = (t) => p.evaluate((t) => { ui.tab = t; render(); }, t);
  await tab('data'); await p.setInputFiles('#importFile', backup); await p.waitForTimeout(400);
  for (const u of upds) { await tab('data'); await p.setInputFiles('#mergeFile', u); await p.waitForTimeout(150); }
  const A = await p.evaluate(() => JSON.parse(JSON.stringify(db.engagements[db.activeId])));
  fs.writeFileSync(out, JSON.stringify(A)); console.log('client', A.client.name, '| errs', JSON.stringify(errs)); await b.close();
})();
