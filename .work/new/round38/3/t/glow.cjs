const { same, put, page, html, calm, cmp } = require('./same.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('s/Keys', { nogl: false, height: 700 }); await calm(p, 1200); await p.mouse.move(2, 2); const at = [await p.screenshot()]
  await p.locator('input').first().click(); await p.locator('[data-glass-key="i"]').click(); await p.locator('input').first().fill(''); await p.evaluate(() => document.activeElement.blur()); await p.mouse.move(2, 2)
  for (const t of [1500, 2000, 4000, 4000]) { await settle(p, t); const d = await cmp(p, at[0], await p.screenshot()); console.log(t, d.n, d.at.join()) }
  await p.done()
}
