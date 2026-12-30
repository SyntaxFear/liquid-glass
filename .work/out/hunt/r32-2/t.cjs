const S = __dirname + '/', J = JSON.stringify
const put = async (p, s, ms = 700) => { await p.evaluate((x) => put(x), s); await p.waitForTimeout(ms) }
// words over words, words cut without a sign, what sticks out of its cell
const look = (p, root = '[data-cell],[data-it]') => p.evaluate((root) => {
  const out = []
  for (const cell of document.querySelectorAll(root)) {
    const c = cell.getBoundingClientRect(), tag = cell.dataset.cell === undefined ? '' : [...cell.parentElement.children].indexOf(cell) + ': '
    const rects = []
    const walk = document.createTreeWalker(cell, NodeFilter.SHOW_TEXT)
    while (walk.nextNode()) {
      const n = walk.currentNode, el = n.parentElement
      if (!n.data.trim() || el.closest('.sr-only,[aria-hidden=true] canvas,style,table,.invisible,[inert]')) continue
      const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || +cs.opacity === 0) continue
      const r = document.createRange(); r.selectNodeContents(n)
      let b = r.getBoundingClientRect(); if (!b.width || !b.height) continue
      let e = el, box = { l: b.left, r: b.right, t: b.top, b: b.bottom }, cut = 0, dots = false
      while (e && e !== cell.parentElement) { const s = getComputedStyle(e), q = e.getBoundingClientRect(); if (s.overflowX !== 'visible') { if (s.textOverflow === 'ellipsis' || s.webkitLineClamp !== 'none') dots = true; if (/auto|scroll/.test(s.overflowX)) dots = true; cut = Math.max(cut, box.r - q.right, q.left - box.l); box.l = Math.max(box.l, q.left); box.r = Math.min(box.r, q.right) } e = e.parentElement }
      if (cut > 1.5 && !dots) out.push(`${tag}cut ${cut.toFixed(0)} "${n.data.slice(0, 24)}"`)
      if (box.r - box.l < 1) continue
      if (box.r > c.right + 1.5 || box.l < c.left - 1.5) out.push(`${tag}out ${(box.r - c.right).toFixed(0)}/${(c.left - box.l).toFixed(0)} "${n.data.slice(0, 24)}"`)
      rects.push([box, n.data.slice(0, 20), el])
    }
    for (let i = 0; i < rects.length; i++) for (let j = i + 1; j < rects.length; j++) { const [a, x, ea] = rects[i], [b, y, eb] = rects[j]; const ox = Math.min(a.r, b.r) - Math.max(a.l, b.l), oy = Math.min(a.b, b.b) - Math.max(a.t, b.t); if (ox > 2 && oy > 5) out.push(`${tag}over "${x}" / "${y}" ${ox.toFixed(0)}x${oy.toFixed(0)}`) }
  }
  const wide = document.documentElement.scrollWidth - innerWidth; if (wide > 0) out.push('page wider ' + wide)
  return out
}, root)
module.exports = async ({ open, ok, settle }) => {
  const names = await (async () => { const p = await open('t/Stage', { nogl: true }); const n = await p.evaluate(() => Object.keys(K)); await p.done(); return n })()
  const p = await open('t/Stage', { nogl: true, width: 1700, height: 1100 })
  const V = { ticket: [{}, { variant: "glass", buttons: 1 }], 'hold-button': [{ size: 'sm' }, {}, { size: 'lg', variant: 'soft' }], 'masked-input': [{ size: 'sm' }, {}, { size: 'lg', defaultValue: '1234' }], 'time-zone-picker': [{ size: 'sm' }, {}, { size: 'lg' }], 'gradient-picker': [{ size: 'sm' }, {}, { size: 'lg' }], 'dynamic-island': [{ size: 'sm' }, {}, { size: 'lg' }], poll: [{ defaultValue: 'h' }, { multiple: true, voters: 20, defaultValue: ['h', 's'] }], 'onboarding-checklist': [{}, { variant: 'glass', readOnly: true }], 'weather-card': [{}, { variant: 'glass' }] }
  for (const k of (process.env.K ?? names.join()).split(',')) {
    const list = [160, 240, 300].flatMap((w) => (V[k] ?? [{}]).map((q) => ({ k, w, p: q }))); 
    await put(p, { list }, 900); console.log(k, J(await look(p)))
    const h = await p.evaluate(() => document.querySelector('#root').scrollHeight); await p.screenshot({ path: `${S}w-${k}.png`, clip: { x: 0, y: 0, width: 1700, height: Math.min(1100, h + 10) } })
    await put(p, { k, p: { ...(V[k]?.[0] ?? {}) , } , width: 1600 }, 700); console.log('  1600', J(await look(p)))
    await p.screenshot({ path: `${S}x-${k}.png` })
  }
  await p.done()
}
