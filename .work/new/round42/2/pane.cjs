module.exports = async ({ open, ok, settle }) => {
  for (const S of (process.env.S ?? 'Right,Bottom').split(',')) {
    const p = await open(`pane/${S}`, { width: 390, height: 844, touch: true, nogl: true, wait: 2500 }); const c = await p.context().newCDPSession(p)
    const out = () => p.textContent('[data-out]')
    const drag = async (x, y, dx, dy, n = 8, ms = 16) => { await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] }); for (let i = 1; i <= n; i++) { await c.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x + (dx * i) / n, y: y + (dy * i) / n }] }); await settle(p, ms) } await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await settle(p, 900) }
    const state = () => p.evaluate(() => { const d = document.querySelector('[role=dialog]'), r = d?.getBoundingClientRect(); const b = [...(d?.querySelectorAll('*') ?? [])].find((e) => e.scrollHeight > e.clientHeight + 400 && /auto|scroll/.test(getComputedStyle(e).overflowY)); return JSON.stringify({ x: r && Math.round(r.x), y: r && Math.round(r.y), body: b?.scrollTop, seat: document.querySelector('[data-n=seat] [data-carousel-no-drag]')?.scrollLeft }) })
    for (const n of await p.locator('[data-n]').evaluateAll((e) => e.map((x) => x.dataset.n))) {
      const el = p.locator(`[data-n=${n}]`); if (!(await el.count())) { console.log(n, 'sheet gone'); await p.getByRole('button', { name: 'Open' }).tap(); await settle(p, 1200) }
      await el.evaluate((e) => { let b = e; while (b && !(b.scrollHeight > b.clientHeight + 100 && /auto|scroll/.test(getComputedStyle(b).overflowY))) b = b.parentElement; b.scrollTop += e.getBoundingClientRect().top - b.getBoundingClientRect().top - 20 }); await settle(p, 400)
      const r = await el.boundingBox(), x = r.x + r.width / 2, y = r.y + Math.min(110, r.height / 2), was = [await state(), await out()]
      const line = []
      for (const [w, dx, dy] of [['left', -130, 4], ['right', 130, 4], ['up', 3, -160], ['down', 3, 160]]) { await drag(x, y, dx, dy); line.push(`${w} ${await state()}${(await out()).slice(was[1].length)}`); if (!(await el.count())) { line.push('GONE'); break } }
      console.log(n, was[0], '\n   ', line.join('\n    '))
    }
    await p.done()
  }
}
