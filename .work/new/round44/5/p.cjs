// pictures after use, real glass, slow machine: ONLY=<demo id> node try.cjs main p.cjs
const { slow, box } = require(process.env.LIB)
const does = {
  'glass-shortcut-recorder-basic': async (p) => { const b = p.locator('[data-glass-recorder]').first(); await b.click(); await p.keyboard.down('Control'); await p.waitForTimeout(100); await p.evaluate(() => { document.documentElement.dataset.theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark' }); await p.keyboard.press('k'); await p.keyboard.up('Control'); await p.waitForTimeout(200); await p.evaluate(() => { document.documentElement.dataset.theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark' }) },
}
module.exports = async ({ open, ok }) => {
  for (const id of process.env.ONLY.split(',')) for (const o of process.env.PHONE ? [{ theme: 'dark', phone: true }] : [{ theme: 'light', width: 1100 }, { theme: 'dark', phone: true }]) {
    const p = await open(id, o); const rate = await slow(p, 4)
    try { if (!process.env.REST) await (does[id] ?? require('./does.cjs')[id] ?? (async () => {}))(p, o) } catch (e) { ok(id + ' does', false, e.message.slice(0, 300)) }
    await rate(1); await p.waitForTimeout(1500); await p.screenshot({ path: `${__dirname}/pic${process.env.REST ? 'rest' : ''}-${id}-${o.phone ? 'phone' : 'wide'}.png` })
    ok(`${id} wide enough`, await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)); await p.context().close()
  }
}
