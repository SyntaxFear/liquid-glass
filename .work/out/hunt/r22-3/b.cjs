const N = ['Heatmap','Radar','Funnel','Candle','Scatter','Treemap','Sankey','Flow','Org','Gantt','Words','Leader','Poll']
module.exports = async ({ open, ok, settle }) => {
  const S = '[role=slider], [role=tree], [data-poll-answer], [data-glass-leader]'
  const lens = (p) => p.evaluate(() => [...document.querySelectorAll('[data-glass-reading], [data-glass-skip] [data-glass-host]')].filter((e) => !e.closest('[data-ending-style]')).length)
  for (const n of N) {
    const p = await open(`b/One&n=${n}`, { in: 'Scrolled', nogl: true, width: 390, touch: true, wait: 400 })
    const c = await p.context().newCDPSession(p)
    const box = await p.locator('[data-scroll]').boundingBox()
    await p.evaluate(() => { const s = document.querySelector('[data-scroll]'); s.scrollTop = 130 }); await settle(p, 500)
    const swipe = async (dy) => { const x = 200, y = box.y + 200; await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] }); for (let i = 1; i <= 10; i++) { await c.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x + i * 0.3, y: y + (dy * i) / 10 }] }); await settle(p, 16) } await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await settle(p, 300) }
    const top = () => p.evaluate(() => document.querySelector('[data-scroll]').scrollTop)
    let t0 = await top(); await swipe(-90); let t1 = await top(); await settle(p, 200)
    const s = p.locator(S).first(), b = await s.boundingBox()
    await p.touchscreen.tap(Math.min(300, b.x + b.width / 2), Math.max(box.y + 20, Math.min(box.y + 290, b.y + b.height / 2))); await settle(p, 350)
    const l = await lens(p); const t2 = await top(); await swipe(-60); const t3 = await top()
    ok(`${n}: a finger that swipes scrolls the box, also after a tap`, t1 - t0 > 40 && t3 - t2 > 25, `${t0} ${t1} lens ${l} ${t2} ${t3}`); await p.done()
    for (const place of ['Dialog', 'Sheet']) {
      const d = await open(`b/One&n=${n}`, { in: place, nogl: true, width: 600, height: 760, wait: 900 })
      const e = d.locator('[role=slider], [role=treeitem]').first()
      if (await e.count()) {
        await e.focus(); await d.keyboard.press('Tab'); await d.keyboard.press('Shift+Tab'); await d.keyboard.press('ArrowDown'); await settle(d, 300)
        const f = await d.evaluate(() => document.activeElement.getAttribute('role'))
        await d.keyboard.press('Escape'); await settle(d, 450); const still = await d.locator('[role=dialog]').count()
        await d.keyboard.press('Escape'); await settle(d, 600); const gone = await d.locator('[role=dialog]').count()
        ok(`${n} in ${place}: Escape puts the lens away and then the pane`, (still === 1 || n === 'Org') && gone === 0, `focus ${f}, after one ${still}, after two ${gone}`)
      }
      const w = await d.evaluate(() => { const r = document.querySelector('[role=dialog]'); return r ? r.scrollWidth - r.clientWidth : 0 }); ok(`${n} in ${place}: no wider`, w <= 1, w)
      await d.done()
    }
  }
}
