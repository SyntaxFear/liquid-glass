const P = require('./probe.cjs')
module.exports = async ({ open, ok }) => {
  for (const t of process.env.T.split(',')) {
    const p = await open('churn/Kit', { nogl: !process.env.GL }); await P.put(p)
    const go = async (n, ms) => { for (let i = 0; i < n; i++) { await p.evaluate((t) => window.put({ t, on: true }), t); await p.waitForTimeout(ms); await p.evaluate(() => window.put({ on: false })); await p.waitForTimeout(ms / 2) } }
    await go(3, 300); await p.waitForTimeout(1500)
    await p.focus('#field'); await p.evaluate(() => scrollTo(0, 260)); await p.waitForTimeout(300)
    const a = await P.live(p), am = await P.metrics(p, true)
    await go(Number(process.env.N || 30), process.env.GL ? 90 : 60); await p.waitForTimeout(1600)
    const b = await P.live(p), bm = await P.metrics(p, true)
    const s = (x) => JSON.stringify(x)
    ok(`${t}: as before`, s(a) === s(b), s(a) === s(b) ? '' : `\n ${s(a)}\n ${s(b)}`)
    ok(`${t}: memory`, bm.nodes - am.nodes < 60 && bm.listeners - am.listeners < 10, `nodes ${am.nodes}→${bm.nodes} listeners ${am.listeners}→${bm.listeners} heap ${am.heap}→${bm.heap}`)
    console.log('  ', `nodes ${am.nodes}→${bm.nodes} listeners ${am.listeners}→${bm.listeners} heap ${am.heap}→${bm.heap}`, s(a))
    if (s(a) !== s(b)) console.log(await p.evaluate(() => [...live.obs.values(), ...[...live.ls].flatMap(([k, l]) => l.map((x) => k + ' ' + x[0]))].join('\n')))
    await p.done()
  }
}
