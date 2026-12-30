// Who holds what was taken away: the shortest way from the root to each detached element, summed up. ONLY=<Name>
const { tapped } = require('./tap.cjs'); const { use } = require('./go.cjs')
module.exports = async ({ open, ok, browser }) => {
  if (!process.env.NOTAP) tapped(browser)
  for (const n of process.env.ONLY.split(',')) {
    const p = await open('heap/' + n, { nogl: !process.env.GL, timeout: 50000 }); const cdp = await p.context().newCDPSession(p)
    for (let i = 0; i < +(process.env.N ?? 8); i++) { await p.evaluate(() => window.lab({ on: true })); await p.waitForTimeout(+(process.env.STAY ?? 300)); if (process.env.USE) await use(p, n); await p.waitForTimeout(100); await p.evaluate(() => window.lab({ on: false })); await p.waitForTimeout(100); await p.keyboard.up('ArrowRight') }
    await p.waitForTimeout(3000)
    await cdp.send('HeapProfiler.enable'); await cdp.send('HeapProfiler.collectGarbage')
    let s = ''; cdp.on('HeapProfiler.addHeapSnapshotChunk', (e) => (s += e.chunk)); await cdp.send('HeapProfiler.takeHeapSnapshot', { reportProgress: false })
    const h = JSON.parse(s), m = h.snapshot.meta, NF = m.node_fields.length, EF = m.edge_fields.length, T = m.node_types[0], ET = m.edge_types[0], iD = m.node_fields.indexOf('detachedness'), iE = m.node_fields.indexOf('edge_count'), N = h.nodes.length / NF
    const first = new Uint32Array(N + 1); for (let i = 0, e = 0; i < N; i++) { first[i] = e; e += h.nodes[i * NF + iE]; first[i + 1] = e }
    const from = new Int32Array(N).fill(-1), by = new Int32Array(N); const q = [0]; from[0] = 0
    const name = (i) => T[h.nodes[i * NF]] + ':' + h.strings[h.nodes[i * NF + 1]].slice(0, 70)
    for (let k = 0; k < q.length; k++) { const i = q[k]; for (let e = first[i]; e < first[i + 1]; e++) { if (ET[h.edges[e * EF]] === 'weak') continue; const to = h.edges[e * EF + 2] / NF; if (from[to] < 0) { from[to] = i; by[to] = e; q.push(to) } } }
    const sum = {}; let count = 0
    for (let i = 0; i < N; i++) if (h.nodes[i * NF + iD] === 2 && from[i] >= 0) { count++; const way = []; let one = i; while (one && way.length < 60) { const e = by[one], t = ET[h.edges[e * EF]], x = h.edges[e * EF + 1]; way.push(`${name(one)} <-[${t === 'element' || t === 'hidden' ? x : h.strings[x]}]`); one = from[one] } const cut = way.findLastIndex((x) => /Detached|<div|<span|HTML|SVG|Text/.test(x)); const key = way.slice(Math.max(0, cut)).join(' '); (sum[key] ??= { c: 0 }).c++ }
    console.log('==', n, 'detached', count); for (const [k, v] of Object.entries(sum).sort((a, b) => b[1].c - a[1].c).slice(0, +(process.env.TOP ?? 6))) console.log(v.c, k.slice(0, 1500), '\n')
    await p.done()
  }
  ok('ran', true)
}
