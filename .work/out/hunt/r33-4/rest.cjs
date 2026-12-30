// Row 1. T=slug,… GL=1 real glass
const P = require('./probe.cjs')
const ALL = (process.env.T || '').split(',')
module.exports = async ({ open, ok }) => {
  for (const t of ALL) {
    const p = await open('kit/Kit', { nogl: !process.env.GL, width: 1000 }); await P.put(p)
    const T = Number(process.env.MS || 3000)
    const run = async (name, put, before) => {
      await p.evaluate((x) => window.put(x), put); await p.waitForTimeout(2200); if (before) await before()
      await P.zero(p); const a = await P.metrics(p); await p.waitForTimeout(T); const b = await P.metrics(p), l = await P.look(p)
      console.log(`${t} | ${name} | per s: raf ${(l.raf / T * 1000).toFixed(1)} timeout ${(l.timeout / T * 1000).toFixed(1)} mut ${(l.mut / T * 1000).toFixed(1)} task ${((b.task - a.task) / T * 1000).toFixed(1)}ms calls ${l.calls} anims ${l.anims}`)
      if (process.env.WHY && (l.raf > 5 || l.mut > 5 * T / 1000)) console.log((await P.why(p)).join('\n'))
      return l
    }
    await run('page', { t, on: true })
    if (process.env.ON) await run('scrolled away', {}, async () => { await p.evaluate(() => { (document.querySelector('dialog[open]') ? 0 : scrollTo(0, 1400)) }); await p.waitForTimeout(700) })
    await p.evaluate(() => scrollTo(0, 0))
    await p.evaluate(() => window.spin(true)); await run('parent anew 10/s', {}); await p.evaluate(() => window.spin(false))
    await p.done()
  }
}
