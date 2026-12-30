// ONLY=Address,Cascader W=1000 GL=1 THEME=dark
module.exports = async ({ open, ok }) => {
  const names = (process.env.ONLY || 'Address,Cascader,Tilt,TiltBare,Receipt,Like,LikeSoft,Battery,BatterySm,BatteryMd,Month,Flip,FlipFull,Island,Json,News,Bell,Scanner,Apps,Call').split(',')
  for (const n of names) for (const width of (process.env.W || '1000,390').split(',').map(Number)) {
    let p; try { p = await open('lay/' + n, { nogl: !process.env.GL, width, height: 900, theme: process.env.THEME || 'light', wait: 2200 }) } catch (e) { ok(n + ' opens', false, e.message); continue }
    const r = await p.evaluate(() => {
      const out = {}, W = innerWidth
      out.page = document.documentElement.scrollWidth - W
      for (const b of document.querySelectorAll('[data-box]')) {
        const one = b.querySelector('[data-one]'), el = [...one.children][0]; if (!el) { out[b.dataset.box] = 'none'; continue }
        const q = el.getBoundingClientRect(), place = b.lastElementChild.getBoundingClientRect(), t = b.querySelector('[data-text]')
        let cut = [], pokes = 0
        for (const c of el.querySelectorAll('*')) { const s = getComputedStyle(c); if (s.position === 'fixed' || s.visibility === 'hidden' || +s.opacity === 0 || c.tagName === 'CANVAS' || c.closest('.sr-only,svg,[aria-hidden]')) continue; const k = c.getBoundingClientRect(); if (!k.width || !k.height) continue; if (k.right - q.right > pokes) pokes = k.right - q.right; if (c.scrollWidth > c.clientWidth + 1 && /hidden|clip/.test(s.overflowX) && c.clientWidth) cut.push(c.textContent.slice(0, 20)) }
        out[b.dataset.box] = `${Math.round(q.width)}x${Math.round(q.height)}` + (q.right > place.right + 1 ? ` OUT${Math.round(q.right - place.right)}` : '') + (pokes > 1 ? ` pokes${Math.round(pokes)}` : '') + (cut.length ? ` cut:${cut[0]}` : '') + (t ? ` text${Math.round(t.getBoundingClientRect().width)}` : '')
      }
      return out
    })
    console.log(n, width, JSON.stringify(r))
    if (!process.env.NOPIC) await p.screenshot({ path: `${__dirname}/p-${n}-${width}.png`, fullPage: true })
    await p.done()
  }
}
