// Row 5: hidden and shown again looks the same; first shown later looks the same as from the start
module.exports = async ({ open, ok }) => {
  for (const t of process.env.T.split(',')) {
    const shot = async (p, n) => { await p.waitForTimeout(2600); const f = `${__dirname}/pic/${t}-${n}.png`; await p.screenshot({ path: f }) }
    const o = { nogl: !process.env.GL, width: 620, height: 640, theme: process.env.TH || 'light' }
    if (!process.env.C) { const a = await open('back/InTabs', o); await a.evaluate((t) => window.put({ t, on: true }), t); await shot(a, 'a')
    await a.evaluate(() => window.put({ on: false })); await a.waitForTimeout(700); await a.evaluate(() => window.put({ on: true })); await shot(a, 'b'); await a.done(); }
    const c = await open('back/InTabs', o); await c.evaluate((t) => window.put({ t, on: false }), t); await c.waitForTimeout(900); await c.evaluate(() => window.put({ on: true })); await shot(c, 'c'); await c.done()
  }
}
