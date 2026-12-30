const { arm } = require('./count.cjs')
module.exports = async (x) => { arm(x); for (const q of process.env.S.split(',')) { const p = await x.open('kit1/Scene&busy=1&c=' + q, { nogl: true }); await p.waitForTimeout(3000)
  const c = await p.context().newCDPSession(p); await c.send('Profiler.enable'); await c.send('Profiler.start'); await p.waitForTimeout(4000); const { profile } = await c.send('Profiler.stop')
  const self = {}, dt = profile.timeDeltas, by = Object.fromEntries(profile.nodes.map((n) => [n.id, n])); profile.samples.forEach((s, i) => { const f = by[s].callFrame, k = f.functionName + ' ' + f.lineNumber; self[k] = (self[k] || 0) + dt[i] / 1000 })
  console.log(q, Object.entries(self).sort((a, b) => b[1] - a[1]).slice(0, 12).map(([k, v]) => k + ' ' + v.toFixed(0)).join(' | ')); await p.done() } }
