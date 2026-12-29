const N = ['Heatmap','Days','Radar','Funnel','Candle','Scatter','Treemap','Sankey','Flow','Org','Gantt','Words','Leader','Poll']
module.exports = async ({ open, ok, settle }) => {
  const S = '[role=slider]'
  // one page is used again: a new query each
  for (const n of N) {
    const p = await open(`a/One&n=${n}`, { nogl: true, width: 390, wait: 400 })
    const s = p.locator(S).first(), has = await s.count()
    if (has) {
      const b = await s.boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await settle(p, 250)
      const t = await s.getAttribute('aria-valuetext')
      await p.evaluate(() => window.beat(true)); await settle(p, 500)
      const beats = await p.evaluate(() => +document.querySelector('[data-beat]').dataset.beat)
      const t2 = await s.getAttribute('aria-valuetext'), glass = await p.locator('[data-glass-reading] , [data-glass-skip] [data-glass-host]').count()
      await p.evaluate(() => window.beat(false))
      ok(`${n}: a parent that renders all the time`, t === t2 && beats > 6, `${t} | ${t2} beats ${beats} glass ${glass}`)
      await p.mouse.move(b.x + b.width / 2, 755); await p.keyboard.press('Tab'); const read = []
      for (const k of ['ArrowRight', 'ArrowDown', 'End', 'Home']) { await p.keyboard.press(k); await settle(p, 60); read.push(await s.getAttribute('aria-valuetext')) }
      console.log(n, JSON.stringify(read))
    }
    const w = await p.evaluate(() => document.documentElement.scrollWidth); ok(`${n}: 390, no wider`, w <= 390, w)
    await p.done()
    const r = await open(`a/Row&n=${n}`, { nogl: true, width: 1000, wait: 400 })
    const box = await r.evaluate(() => [...document.querySelector('#root .flex').children].map((e) => Math.round(e.getBoundingClientRect().width)))
    ok(`${n}: two in a row share it`, Math.abs(box[1] - box[2]) < 3 && box[1] > 150, box.join()); await r.done()
    const l = await open(`a/Later&n=${n}`, { nogl: true, width: 700, wait: 200 }); await l.evaluate(() => window.on(true)); await settle(l, 500)
    const seen = await l.evaluate(() => { const d = document.querySelector('#root [hidden]') ? 'hidden' : ''; const svg = document.querySelector('#root svg'); return { d, h: document.querySelector('#root').scrollHeight, svg: svg && svg.getBoundingClientRect().width, op: svg && getComputedStyle(svg).opacity } })
    ok(`${n}: shown later`, seen.h > 60, JSON.stringify(seen)); await l.screenshot({ path: `later-${n}.png` }); await l.done()
  }
}
