const fs = require('fs'), path = require('path')
exports.places = async ({ open, ok }, c, { langs = ['de', 'ka', 'ar'], after, press } = {}) => { const js = fs.readFileSync(path.join(__dirname, 'aud.js'), 'utf8')
  const seen = {}
  for (const [width, height, touch] of [[1280, 800, false], [390, 844, true]]) { const p = await open('lab/Lab', { nogl: true, width, height, touch, in: `Page&c=${c}`, wait: 500 }); await p.addScriptTag({ content: js })
    for (const place of ['page', 'header', 'rowend', 'grid2', 'grid3', 'side', 'dialog', 'sheet', 'tab', 'corner', 'photo']) for (const l of ['en', ...langs]) for (const full of [false, true]) {
      if (l === 'en' && full) continue
      await p.evaluate((x) => window.go(x), { c, p: place, l, full }); await p.waitForTimeout(place === 'dialog' || place === 'sheet' ? 700 : 160)
      if (place === 'tab') { await p.getByText('Two', { exact: true }).first().click(); await p.waitForTimeout(250) }
      if (press) { await press(p, { place, l, full, width }); }
      for (const f of await p.evaluate(() => audit())) (seen[f] ??= []).push(`${width}/${place}/${l}${full ? '/full' : ''}`)
      if (after) await after(p, { place, l, full, width }) }
    await p.done() }
  for (const k in seen) console.log('·', k, '→', seen[k].length, seen[k].slice(0, 7).join(' ')) }
