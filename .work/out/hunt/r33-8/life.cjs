// ONLY=a,b  GL=1  MODE=rest|go
const path = require('path'), J = JSON.stringify
module.exports = async ({ open, ok, settle }) => {
  const p = await open('life/Any', { nogl: !process.env.GL, height: 900 }); await p.addInitScript({ path: path.join(__dirname, 'meter.js') }); await p.reload(); await settle(p, 1200)
  const cdp = await p.context().newCDPSession(p); await cdp.send('Performance.enable'); await cdp.send('HeapProfiler.enable').catch(() => {})
  const task = async () => (await cdp.send('Performance.getMetrics')).metrics.find((m) => m.name === 'TaskDuration').value
  const names = await p.evaluate((re) => window.names.filter((n) => new RegExp(re).test(n)), process.env.ONLY || '.'); const [a, b] = (process.env.PART || '0/1').split('/').map(Number); const mine = names.filter((_, i) => i % b === a)
  console.log(mine.length, 'demos')
  if ((process.env.MODE || 'go') === 'go') for (const n of mine) {
    try {
      const turn = async (k) => { for (let i = 0; i < k; i++) { await p.evaluate((n) => window.demo(n), n); await settle(p, i % 3 ? 25 : 90); await p.evaluate(() => window.demo(null)); await settle(p, 10) } }
      await turn(4); await settle(p, 900); const x = await p.evaluate(() => window.snap()); const y0 = await p.evaluate(() => scrollY)
      await turn(12); await settle(p, 900); const y = await p.evaluate(() => window.snap())
      const more = (k) => { const l = [...y[k]]; for (const e of x[k]) { const i = l.indexOf(e); if (i >= 0) l.splice(i, 1) } return l }
      const bad = []; if (y.ls.length > x.ls.length) bad.push('listeners +' + (y.ls.length - x.ls.length) + ' ' + J([...new Set(more('ls'))].slice(0, 4))); if (y.obs.length > x.obs.length) bad.push('observers +' + (y.obs.length - x.obs.length) + ' ' + J([...new Set(more('obs'))].slice(0, 4))); if (y.timers > x.timers) bad.push(`timers ${x.timers}>${y.timers}`); if (y.nodes > x.nodes) bad.push(`nodes ${x.nodes}>${y.nodes}`); if (y.html !== x.html) bad.push(x.html + ' > ' + y.html); if (y.inert) bad.push('inert ' + y.inert)
      ok(n, !bad.length, bad.join('; ').slice(0, 600))
    } catch (e) { ok(n, false, 'broke ' + e.message.slice(0, 200)); await p.evaluate(() => window.demo(null)).catch(() => {}) }
  } else { const out = []; for (const n of mine) {
      await p.evaluate((n) => window.demo(n), n); await settle(p, +process.env.WARM || 2600); await p.evaluate(() => { M.raf = M.mut = M.started = 0; M.stacks = {}; window.TRACE = 1 }); const t = await task(), s = Date.now(); await settle(p, 1500); const m = await p.evaluate(() => ({ raf: M.raf, mut: M.mut, started: M.started, top: Object.entries(M.stacks).sort((a, b) => b[1] - a[1]).slice(0, 2) })); const load = ((await task()) - t) / ((Date.now() - s) / 1000)
      if (m.raf > 6 || m.mut > 6 || m.started > 6) out.push([n, m.raf, m.mut, m.started, (load * 100).toFixed(0) + '%', J(m.top)].join(' ')); await p.evaluate(() => { window.TRACE = 0; window.demo(null) }); await settle(p, 60) }
    console.log(out.join('\n')) }
  await p.done()
}
