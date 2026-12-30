// 2. Coming and going: 30 times there and away; listeners, observers, timers, frames, nodes as after the 3rd time.
const { wrap, live } = require('./watch.cjs')
const ALL = ['equalizer', 'coupon', 'flip-card', 'activity-feed', 'viewer-auto', 'page-header', 'tree-table', 'map', 'bento-grid', 'radial-menu', 'cookie-consent', 'dock', 'footer', 'seat-picker']
const heap = async (p) => { const c = (p.h ??= await p.context().newCDPSession(p)); for (let i = 0; i < 3; i++) await c.send('HeapProfiler.collectGarbage'); const m = (await c.send('Performance.enable'), await c.send('Performance.getMetrics')).metrics; const g = (n) => m.find((x) => x.name === n).value; return { nodes: g('Nodes'), listeners: g('JSEventListeners'), mb: +(g('JSHeapUsedSize') / 1e6).toFixed(1) } }
module.exports = async ({ open, browser, ok }) => {
  wrap(browser)
  const list = process.env.ONLY?.split(',') ?? ALL
  for (let i = 0; i < list.length; i += 5) await Promise.all(list.slice(i, i + 5).map(async (what) => {
    const p = await open('kit/Rig', { nogl: !process.env.GL, wait: 100 })
    const round = async (n) => { for (let k = 0; k < n; k++) { await p.evaluate(() => rig({ show: true })); await p.waitForTimeout(process.env.GL ? 250 : 40 + (k % 4) * 60); await p.evaluate(() => rig({ show: false })); await p.waitForTimeout(20) } }
    await p.evaluate((what) => rig({ what, more: OPENS[what] ?? {}, show: false }), what)
    await round(3); await p.waitForTimeout(1500); await p.evaluate(() => { document.querySelector('#before').focus(); scrollTo(0, 60) })
    const a = await live(p), ha = await heap(p)
    await round(30); await p.waitForTimeout(1500)
    const b = await live(p), hb = await heap(p)
    const diff = []
    for (const k of new Set([...Object.keys(a.on), ...Object.keys(b.on)])) if ((a.on[k] ?? 0) !== (b.on[k] ?? 0)) diff.push(`on ${k}: ${a.on[k] ?? 0}->${b.on[k] ?? 0}`)
    if (a.obs.length !== b.obs.length) diff.push(`observers ${a.obs.length}->${b.obs.length} ${b.obs.slice(-2)}`)
    if (b.timers.length > a.timers.length) diff.push(`timers ${b.timers.length} ${b.timers.slice(0, 2)}`)
    if (b.raf > a.raf) diff.push('raf ' + b.raf)
    for (const k of ['nodes', 'inert', 'body', 'html']) if (a[k] !== b[k]) diff.push(`${k} ${a[k]}->${b[k]}`)
    const act = await p.evaluate(() => document.activeElement.id)
    if (what !== 'radial-menu' && act !== 'before') diff.push('focus ' + act)
    if (b.scroll !== 60) diff.push('scroll ' + b.scroll)
    if (hb.nodes > ha.nodes + 60) diff.push(`dom nodes ${ha.nodes}->${hb.nodes}`)
    if (hb.listeners > ha.listeners + 30) diff.push(`js listeners ${ha.listeners}->${hb.listeners}`)
    if (hb.mb > ha.mb + 3) diff.push(`heap ${ha.mb}->${hb.mb}`)
    ok(`${what} leaves nothing`, !diff.length, `${diff.join('; ')} [nodes ${ha.nodes}->${hb.nodes}, listeners ${ha.listeners}->${hb.listeners}, heap ${ha.mb}->${hb.mb}] calls ${(await p.evaluate(() => window.log ?? [])).slice(0, 4)}`)
    await p.done()
  }))
}
