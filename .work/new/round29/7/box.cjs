// A chart in a box that scrolls: read (pointer over it, or one chosen), the box goes sideways.
module.exports = async ({ open, ok, settle: s }) => {
  for (const f of (process.env.F ?? 'Shell,Boxed,Area,Sheet,Side,Table').split(',')) for (const width of [1200, 390]) for (const c of (process.env.C ?? 'gantt,org,chart').split(',')) {
    if (f === 'Shell' && width === 390) continue
    const p = await open('box/' + f, { nogl: true, width, height: 800, wait: 1000, timeout: 6000, lang: 'en&c=' + c })
    const m = () => p.evaluate(() => { let far = 0; for (let e = document.querySelector('[data-c]').parentElement; e; e = e.parentElement) { const was = e.scrollLeft; e.scrollLeft = 500; if (/auto|scroll/.test(getComputedStyle(e).overflowX) || e === document.documentElement) far = Math.max(far, e.scrollLeft); e.scrollLeft = was } return far })
    const el = p.locator('[data-c]'), a = await m()
    if (c === 'org') await el.locator('[data-card=cy]').click(); else { const t = c === 'gantt' ? el.locator('rect[data-mark=bar]').nth(1) : el.locator('svg').first(); const b = await t.boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 3 }) }
    await s(p, 600); const z = await m(), seen = await p.locator('[data-glass-reading]').count(); ok(`${f} ${width} ${c}: goes no further sideways when read`, z <= a && seen > 0, `${a} → ${z}, read ${seen}`)
    await p.done()
  }
}
