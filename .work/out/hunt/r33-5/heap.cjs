// no instruments: what keeps the nodes of a part that is gone. Heap snapshot, shortest way from a root to a detached element.
const fs = require('fs')
module.exports = async ({ open, ok, browser, settle }) => {
  const p = await open('rig/Rig', {}); const s = await p.context().newCDPSession(p); await s.send('Performance.enable')
  for (const nn of process.env.ONLY.split(",")) { const n = nn.replace("!", ""), o = n !== nn ? { defaultOpen: true } : {}
  const cyc = (k, wait) => p.evaluate(async ({ n, k, o, wait }) => { for (let i = 0; i < k; i++) { rig({ name: n, p: o, on: true }); await new Promise((r) => setTimeout(r, wait)); rig({ on: false }); await new Promise((r) => setTimeout(r, 30)) } }, { n, k, o, wait })
  const cnt = async () => { await s.send('HeapProfiler.collectGarbage'); const d = await s.send('Memory.getDOMCounters'); const m = (await s.send('Performance.getMetrics')).metrics.find((x) => x.name === 'JSHeapUsedSize').value; return `${d.nodes}/${d.jsEventListeners} ${(m / 1e6).toFixed(2)}MB` }
  const out = []; for (let i = 0; i < 3; i++) { await cyc(8, 80); await settle(p, 1500); out.push(await cnt()) } console.log(n, out.join(' | ')); if (n !== nn) await p.keyboard.press("Escape") }
  if (process.env.SNAP) { let t = ''; s.on('HeapProfiler.addHeapSnapshotChunk', (e) => { t += e.chunk }); await s.send('HeapProfiler.takeHeapSnapshot', { reportProgress: false }); fs.writeFileSync('/tmp/h5.heapsnapshot', t) }
  await p.done()
}
