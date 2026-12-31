// self time by function over the 6 s of the change
module.exports = async ({ open, ok, settle }) => { for (const s of process.env.S.split(' ')) {
  const p = await open(process.env.F + '/' + s, { width: 1000, height: 620, wait: 14000, quiet: true })
  const c = await p.context().newCDPSession(p); await c.send('Profiler.enable'); await c.send('Profiler.start')
  await p.evaluate(() => window.act()); await settle(p, 6000)
  const { profile: q } = await c.send('Profiler.stop'), self = {}, by = Object.fromEntries(q.nodes.map((n) => [n.id, n])), up = {}
  for (const n of q.nodes) for (const k of n.children ?? []) up[k] = n.id
  const incl = {}
  q.samples.forEach((id, i) => { const t = (q.timeDeltas[i] ?? 0) / 1000; const f = by[id].callFrame.functionName || '(anon)'; self[f] = (self[f] ?? 0) + t; const seen = new Set(); for (let a = id; a; a = up[a]) { const g = by[a].callFrame.functionName || '(anon):' + by[a].callFrame.lineNumber; if (!seen.has(g)) { seen.add(g); incl[g] = (incl[g] ?? 0) + t } } })
  const top = (o, n) => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, n).map(([k, v]) => k + ' ' + Math.round(v)).join(', ')
  console.log('PASS self', top(self, 14)); console.log('PASS incl', top(incl, 30)); await p.done() } }
