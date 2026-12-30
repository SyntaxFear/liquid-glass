// Whatever the way there, what stands at the end is the same as if it had come at once.
module.exports = async ({ open, ok, settle }) => {
  const look = (p) => p.evaluate(() => { const root = document.querySelector('[data-all]'); return [...root.children].map((c) => { const o = c.getBoundingClientRect(); return [...c.querySelectorAll('*')].filter((e) => !e.closest('[aria-live],[role=status]') && e.tagName !== 'CANVAS').map((e) => { const r = e.getBoundingClientRect(); return r.width ? `${e.tagName}${Math.round(r.x - o.x)},${Math.round(r.y - o.y)},${Math.round(r.width)},${Math.round(r.height)},${(+getComputedStyle(e).opacity).toFixed(1)}` : '' }).filter(Boolean) }) })
  const names = ['storage', 'flow', 'transfer', 'clock', 'cart', 'gradient', 'ticket', 'coupon', 'control']
  const O = { width: 1100, height: 1300, wait: 2200 }
  const p = await open('empty/App', O), a = await look(p); await p.evaluate(() => show('b')); await settle(p, 3000); const b = await look(p)
  const diff = (x, y) => x.map((l, i) => { const s = new Set(y[i]), m = l.filter((v) => !s.has(v)); return l.length !== y[i].length || m.length ? `${names[i]} (${l.length}/${y[i].length}): ${m.slice(0, 4).join(' ')} <> ${y[i].filter((v) => !new Set(l).has(v)).slice(0, 4).join(' ')}` : '' }).filter(Boolean)
  for (const [way, end] of [[['0', 120, 'a', 3000], a], [['b', 150, '0', 200, 'a', 3000], a], [['b', 150, '0', 60, 'b', 3000], b], [['a', 80, 'b', 80, 'a', 80, '0', 80, 'b', 3000], b]]) {
    for (let i = 0; i < way.length; i += 2) { await p.evaluate((w) => show(w), way[i]); await settle(p, way[i + 1]) }
    const d = diff(await look(p), end); ok(way.join(' '), !d.length, '\n  ' + d.join('\n  '))
  }
  await p.done()
}
