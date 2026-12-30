// The browser's own counts, with nothing of ours in the page: after 5, 35, 65, 95 times.
module.exports = async ({ open }) => {
  for (const what of (process.env.ONLY ?? 'cookie-consent').split(',')) {
    const p = await open('kit/Rig', { nogl: !process.env.GL, wait: 100 }), c = await p.context().newCDPSession(p); await c.send('Performance.enable')
    await p.evaluate((what) => rig({ what, more: OPENS[what] ?? {}, show: false }), what)
    for (const n of [5, 30, 30, 30]) {
      for (let k = 0; k < n; k++) { await p.evaluate(() => rig({ show: true })); await p.waitForTimeout(process.env.GL ? 200 : 40 + (k % 4) * 60); await p.evaluate(() => rig({ show: false })); await p.waitForTimeout(20) }
      await p.waitForTimeout(1500); await p.evaluate(() => { window.log = [] }); for (let i = 0; i < 3; i++) await c.send('HeapProfiler.collectGarbage')
      const m = (await c.send('Performance.getMetrics')).metrics, g = (n) => m.find((x) => x.name === n).value
      console.log(what, '+' + n, 'nodes', g('Nodes'), 'listeners', g('JSEventListeners'), 'MB', (g('JSHeapUsedSize') / 1e6).toFixed(2), 'el', await p.evaluate(() => document.querySelectorAll('*').length + ' ' + [...document.body.children].map((e) => e.tagName + '.' + (e.className || e.id)).join().slice(0, 200)))
    }
    await p.done()
  }
}
