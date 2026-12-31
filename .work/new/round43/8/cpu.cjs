// ScriptDuration, LayoutDuration and TaskDuration per second of the change, by the browser's own count
module.exports = async ({ open, ok, settle }) => { for (const s of process.env.S.split(' ')) {
  const p = await open((process.env.F ?? 'dear') + '/' + s, { width: 1000, height: 620, wait: 14000, quiet: true, nogl: !!process.env.NOGL })
  const c = await p.context().newCDPSession(p); await c.send('Performance.enable')
  const m = async () => Object.fromEntries((await c.send('Performance.getMetrics')).metrics.map((x) => [x.name, x.value]))
  await p.evaluate(() => window.act()); const a = await m(); await settle(p, 6000); const b = await m(), t = b.Timestamp - a.Timestamp
  ok(s, true, JSON.stringify(Object.fromEntries(['ScriptDuration', 'LayoutDuration', 'RecalcStyleDuration', 'TaskDuration'].map((k) => [k, Math.round((b[k] - a[k]) / t * 1000) + ' ms/s'])))); await p.done() } }
