// 1. At rest and 2. coming and going: numbers. GL=1 with the glass. ONLY=slug,slug
const all = ['leaderboard','org_chart','storage_meter','weather_card','hold_button','candlestick_chart','funnel_chart','masonry_grid','share_sheet','like_button','call_controls','tilt_card','notification_center','month_picker']
const open1 = { share_sheet: 'button:has-text("Share")', month_picker: '[data-month-field] button', notification_center: 'button[aria-haspopup]' }
const list = process.env.ONLY ? process.env.ONLY.split(',') : all
module.exports = async ({ open, ok }) => {
  const nogl = !process.env.GL
  for (const s of list) {
    const p = await open('rest/' + s, { nogl, wait: 2500, width: 1100, height: 900 })
    const cdp = await p.context().newCDPSession(p); await cdp.send('Performance.enable')
    const task = async () => (await cdp.send('Performance.getMetrics')).metrics.find((m) => m.name === 'TaskDuration').value
    let reqs = 0; p.on('request', () => reqs++)
    const rest = async (what, ms = 2500) => {
      await p.evaluate(() => { const w = window; w.muts = 0; w.mo?.disconnect(); w.mo = new MutationObserver((r) => (w.muts += r.length)); w.mo.observe(document.documentElement, { subtree: true, childList: true, attributes: true, characterData: true }); P.raf = 0; P.timeouts = 0; P.calls.length = 0; P.rafs = {}; P.log = true })
      reqs = 0; const a = await task(); await p.waitForTimeout(ms)
      const b = await task(), n = await p.evaluate(() => ({ raf: P.raf, tm: P.timeouts, muts: window.muts, calls: P.calls.slice(0, 5), run: document.getAnimations().filter((x) => x.playState === 'running').length, rafs: P.raf > 5 ? P.rafs : undefined }))
      console.log(`${s} | ${what} | muts ${n.muts} raf ${n.raf} timeouts ${n.tm} anims ${n.run} task ${((b - a) * 1000).toFixed(0)}ms req ${reqs} calls ${JSON.stringify(n.calls)}${n.rafs ? ' ' + JSON.stringify(n.rafs).slice(0, 300) : ''}`)
      return n
    }
    await rest('rest')
    await p.evaluate(() => churn(100)); await p.waitForTimeout(500); await rest('churn')
    await p.evaluate(() => churn(0)); await p.waitForTimeout(400)
    if (open1[s]) { await p.locator(open1[s]).first().click(); await p.waitForTimeout(1500); await rest('open'); await p.evaluate(() => churn(100)); await p.waitForTimeout(500); await rest('open churn'); await p.evaluate(() => churn(0)); await p.keyboard.press('Escape'); await p.waitForTimeout(900) }
    await p.evaluate(() => far(true)); await p.waitForTimeout(700); await rest('far', 1500); await p.evaluate(() => { churn(100) }); await p.waitForTimeout(500); await rest('far churn', 1500); await p.evaluate(() => { churn(0); far(false) }); await p.waitForTimeout(500)
    // coming and going
    const round = async (n) => { for (let i = 0; i < n; i++) { await p.evaluate(() => many(0)); await p.waitForTimeout(25); await p.evaluate(() => many(1)); await p.waitForTimeout(35) } await p.evaluate(() => many(0)); await p.waitForTimeout(1500) }
    await round(3); await cdp.send('HeapProfiler.collectGarbage')
    const N = async () => (await cdp.send('Performance.getMetrics')).metrics.filter((m) => /^(Nodes|JSEventListeners|JSHeapUsedSize)$/.test(m.name)).map((m) => m.value)
    const a = await p.evaluate(() => left()), na = await N()
    await round(25); await cdp.send('HeapProfiler.collectGarbage')
    const b = await p.evaluate(() => left()), nb = await N()
    const diff = Object.keys({ ...a.on, ...b.on }).filter((k) => a.on[k] !== b.on[k]).map((k) => `${k} ${a.on[k]}>${b.on[k]}`)
    console.log(`${s} | 25x | listeners ${diff.join(', ') || 'same'} | ro ${a.ro.length}>${b.ro.length} tm ${a.tm.length}>${b.tm.length} iv ${a.iv.length}>${b.iv.length} nodes ${a.nodes}>${b.nodes} all ${na}>${nb} inert ${b.inert} ov ${b.overflow} style ${b.style} left:${JSON.stringify([...b.ro.filter((x) => !/Injected|eval /.test(x)), ...b.tm, ...b.iv]).slice(0, 500)}`)
    await p.done()
  }
}
