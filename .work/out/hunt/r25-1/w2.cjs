// receipt, gauge demos to their end
const { look } = require('./h.cjs'); const pic = (p, n) => p.locator('[data-stage]').screenshot({ path: `${__dirname}/s-${n}.png` })
module.exports = async ({ open, ok, browser }) => {
  const O = process.env.ONLY ?? ''
  if (!O || O === 'receipt') for (const o of [{ theme: 'dark' }, { theme: 'light', phone: true }]) { const n = o.theme[0]
    let p = await open('glass-receipt-basic', { ...o, permissions: ['clipboard-read', 'clipboard-write'] }); await pic(p, 'rb' + n)
    const c = p.getByRole('button', { name: /Copy/ }); if (o.phone) await c.tap(); else { await p.keyboard.press('Tab'); await p.keyboard.press('Enter') } await p.waitForTimeout(400); await pic(p, 'rb2' + n)
    ok('copied', (await p.evaluate(() => navigator.clipboard.readText())) === 'NP-20417'); console.log((await look(p)).join('|')); await p.context().close()
    p = await open('glass-receipt-dialog', o); const b = p.getByRole('button', { name: 'Show the receipt' }); if (o.phone) await b.tap(); else { await p.keyboard.press('Tab'); await p.keyboard.press('Enter') } await p.waitForTimeout(2500); await p.screenshot({ path: `${__dirname}/s-rd${n}.png` }); console.log((await look(p)).join('|'), await p.evaluate(() => document.activeElement.textContent))
    if (o.phone) await p.getByRole('button', { name: 'Done' }).tap(); else await p.keyboard.press('Escape'); await p.waitForTimeout(1200); ok('shut, focus back', !(await p.locator('[role=dialog]').count()) && /Show/.test(await p.evaluate(() => document.activeElement.textContent))); await p.context().close() }
  if (!O || O === 'gauge') for (const o of [{ theme: 'dark' }, { theme: 'light', phone: true }]) { const n = o.theme[0]
    let p = await open('glass-gauge-basic', o); await pic(p, 'gb' + n); const hit = (name) => p.getByRole('button', { name }).or(p.getByRole('radio', { name })).first()
    if (o.phone) await hit('Render').tap(); else { await p.keyboard.press('Tab'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('Enter') } await p.waitForTimeout(1500); await pic(p, 'gb2' + n); console.log(await p.locator('[role=meter]').evaluate((e) => [e.getAttribute('aria-valuetext'), e.textContent, document.activeElement.textContent].join(' / ')))
    await p.context().close()
    p = await open('glass-gauge-scales', o); await pic(p, 'gs' + n); for (let i = 0; i < 2; i++) { if (o.phone) await hit('Heat').tap(); else { if (!i) await p.keyboard.press('Tab'); await p.keyboard.press('Enter') } await p.waitForTimeout(200) } await p.waitForTimeout(1500); await pic(p, 'gs2' + n); if (o.phone) await hit('Let it cool').tap(); else await p.keyboard.press('Space'); await p.waitForTimeout(1200); await pic(p, 'gs3' + n); console.log((await look(p)).join('|')); await p.context().close()
    p = await open('glass-gauge-many', o); await pic(p, 'gm' + n); console.log((await look(p)).join('|')); await p.context().close() }
}
