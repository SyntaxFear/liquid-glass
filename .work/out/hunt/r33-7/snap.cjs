const fs = require('fs')
module.exports = async ({ open, settle }) => {
  const p = await open('snap/Page', { quiet: true, width: 1100, height: 900 }); const q = (f, a) => p.evaluate(f, a)
  if (process.env.ISL) { await q(() => { window.t0 = performance.now(); window.seenAt = []; put({ names: ['island'], s: { open: true } }); new MutationObserver((r) => seenAt.push(Math.round(performance.now() - t0))).observe(document.documentElement, { subtree: true, childList: true, attributes: true }) }); await settle(p, 7000); const s = await q(() => [Math.round(performance.now() - t0), seenAt.length, seenAt.filter((x, i) => i % 6 === 0), cnt.raf, document.visibilityState]); console.log(JSON.stringify(s)); await settle(p, 3000); console.log(JSON.stringify(await q(() => [seenAt.length, seenAt.at(-1)]))); await p.done(); return }
  const cdp = await p.context().newCDPSession(p)
  for (const n of (process.env.P || 'list').split(',')) {
    for (let i = 0; i < 12; i++) { await q((n) => put({ names: [n] }), n); await settle(p, 90); await q(() => put({ names: [] })); await settle(p, 30) }
    await settle(p, 1500); for (let i = 0; i < 3; i++) await cdp.send('HeapProfiler.collectGarbage')
    const parts = []; const f = (x) => parts.push(x.chunk); cdp.on('HeapProfiler.addHeapSnapshotChunk', f); await cdp.send('HeapProfiler.takeHeapSnapshot', { reportProgress: false }); cdp.off('HeapProfiler.addHeapSnapshotChunk', f)
    const S = JSON.parse(parts.join('')), m = S.snapshot.meta, nf = m.node_fields, ef = m.edge_fields, NL = nf.length, EL = ef.length, N = S.nodes, E = S.edges, str = S.strings
    const iN = nf.indexOf('name'), iT = nf.indexOf('type'), iC = nf.indexOf('edge_count'), iD = nf.indexOf('detachedness'), et = m.edge_types[0], nt = m.node_types[0]
    const cnt = N.length / NL, first = new Uint32Array(cnt + 1); for (let i = 0; i < cnt; i++) first[i + 1] = first[i] + N[i * NL + iC]
    const from = new Int32Array(cnt).fill(-1), via = new Int32Array(cnt); const Q = [0]; from[0] = 0
    for (let h = 0; h < Q.length; h++) { const a = Q[h]; for (let e = first[a]; e < first[a + 1]; e++) { if (et[E[e * EL]] === 'weak') continue; const b = E[e * EL + 2] / NL; if (from[b] < 0) { from[b] = a; via[b] = e; Q.push(b) } } }
    const name = (i) => str[N[i * NL + iN]].slice(0, 70), paths = {}; let det = 0
    for (let i = 0; i < cnt; i++) { if (N[i * NL + iD] !== 2 || from[i] < 0) continue; det++; const way = []; let a = i, k = 0; while (a && k++ < 30) { const e = via[a], t = et[E[e * EL]], nm = t === 'element' || t === 'hidden' ? E[e * EL + 1] : str[E[e * EL + 1]]; way.unshift(`.${String(nm).slice(0, 40)}→${name(a)}`); a = from[a] }
      let c0 = i; const chain = []; let z = i, kk = 0; while (z && kk++ < 40) { chain.unshift(z); z = from[z] } const cut = chain.findIndex((x) => N[x * NL + iD] === 2); const key = way.slice(Math.max(0, way.length - chain.length + cut - 14), way.length - chain.length + cut + 1).join(' '); paths[key] = (paths[key] ?? 0) + 1 }
    console.log(n, 'detached', det); for (const [k, v] of Object.entries(paths).sort((a, b) => b[1] - a[1]).slice(0, 7)) console.log(v, k.slice(-1100), '\n') }
  await p.done()
}
