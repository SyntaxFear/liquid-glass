const K = require('./kit.cjs')
module.exports = async ({ open, ok, browser }) => {
  for (const [s, lang] of [['De3', 'de'], ]) { const p = await open('a/' + s, { nogl: true, lang, width: 1280 })
    for (const w of [768, 720]) { await p.setViewportSize({ width: w, height: 760 }); await p.waitForTimeout(150); const r = await K.audit(p); ok(`${s} ${w}`, !r.length, r.join(' | ')); if (s === 'De3' && w === 768) await K.shot(p, 'De3 768') }
    await p.done() }
  for (const theme of ['light', 'dark']) { const p = await open('a/Shop', { theme, width: 1100, height: 900 }); const b = await p.locator('img').boundingBox(); await p.mouse.move(b.x + 100, b.y + 100); await p.mouse.move(b.x + 230, b.y + 160, { steps: 4 }); await p.waitForTimeout(1500); await K.shot(p, 'shop ' + theme); const r = await K.audit(p); ok('shop ' + theme, !r.length, r.join('|')); await p.done() }
  const p = await open('a/Dash', { width: 900 }); await K.shot(p, 'dash'); await p.done()
  await K.sheet(browser, 'a.png', 2, 900)
}
