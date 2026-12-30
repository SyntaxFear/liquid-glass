const fs = require('fs')
module.exports = async ({ open, ok, settle }) => {
  const out = {}
  for (const s of (process.env.S ?? 'Page Scaled InCard Slides').split(' ')) for (const o of [{ width: 1100 }, { width: 1100, dir: 'rtl' }, { width: 390, touch: true }]) {
    const p = await open(`spot/${s}`, { nogl: true, reduced: true, height: 800, wait: 400, ...o }).catch(() => null)
    for (const side of ['top', 'right', 'bottom', 'left']) {
      await p.evaluate((s) => { window.side = s }, side); await p.evaluate(() => 0)
      await p.addInitScript((s) => { window.side = s }, side); await p.reload(); await settle(p, 500)
      const n = await p.getByRole('button', { name: /^P\d$/ }).count(), bad = []
      for (let i = 0; i < Math.min(n, 6); i++) {
        const b = p.getByRole('button', { name: `P${i}` }).first(); await b.scrollIntoViewIfNeeded(); const y0 = await p.evaluate(() => [scrollX, scrollY]); await b.click({ timeout: 3000 }).catch((e) => bad.push(`P${i} click`)); await settle(p, 120)
        const r = await p.evaluate((i) => { const c = document.querySelector('[data-glass-hotspot-card]'); if (!c) return null; const C = c.getBoundingClientRect(), B = [...document.querySelectorAll('[data-glass-hotspot] button')].find((e) => e.getAttribute('aria-label') === `P${i}`).getBoundingClientRect(); const gx = Math.max(C.left - B.right, B.left - C.right), gy = Math.max(C.top - B.bottom, B.top - C.bottom); return { gx: Math.round(gx), gy: Math.round(gy), x: Math.round(C.x), y: Math.round(C.y), in: C.left >= -1 && C.right <= innerWidth + 1 && C.top >= -1 && C.bottom <= innerHeight + 1, side: c.dataset.side, sx: scrollX, sy: scrollY, wide: document.documentElement.scrollWidth - innerWidth } }, i)
        out[[s, o.width, o.dir ?? 'ltr', side, i]] = r && [r.x, r.y, r.side]
        if (!r) bad.push(`P${i} none`); else if (Math.max(r.gx, r.gy) < 6 || Math.max(r.gx, r.gy) > 14 || !r.in || r.sy !== y0[1] || r.sx !== y0[0] || r.wide > 0) bad.push(`P${i} ${JSON.stringify(r)} was ${y0}`)
        await p.keyboard.press('Escape'); await settle(p, 60)
      }
      ok(`${s} ${o.width} ${o.dir ?? ''} ${side}`, !bad.length, bad.slice(0, 3).join(' '))
    }
    await p.done()
  }
}
