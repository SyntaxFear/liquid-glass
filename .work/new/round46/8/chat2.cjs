const { stale } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => { for (const s of process.env.S.split(' ')) { if (process.uptime() > 50) { console.log('NOT RUN', s); continue } const p = await open('chat/' + s, { width: 520, height: 620, wait: 2500, quiet: true })
  if (/Select/.test(s)) await p.locator('[role=combobox]').first().click(); await settle(p, 14000); await p.evaluate(() => window.act()); await settle(p, 6000); await p.evaluate(() => { window.STOP = 1 })
  const [n, m] = await stale(p, settle, 0); ok(s, n < 200, `${n} px off, most ${m}`); await p.done() } }
