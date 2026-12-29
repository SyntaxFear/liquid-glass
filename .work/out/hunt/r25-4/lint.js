// What is torn, cut, on top of each other, or wider than the window.
const f = (o) => {
  const out = [], de = document.documentElement
  if (de.scrollWidth > de.clientWidth) { const w = [...document.querySelectorAll('body *')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && (r.right > de.clientWidth + 1 || r.left < -1) }).slice(0, 4).map((e) => (e.dataset.slot || e.tagName) + ' ' + Math.round(e.getBoundingClientRect().right)); out.push(`WIDE ${de.scrollWidth}>${de.clientWidth} ${w.join('; ')}`) }
  const vis = (e) => { for (let x = e; x; x = x.parentElement) { const s = getComputedStyle(x); if (s.visibility === 'hidden' || s.display === 'none' || +s.opacity < 0.1) return false; const r = x.getBoundingClientRect(); if (r.width <= 1.5 && r.height <= 1.5) return false; if (/rect\(0|inset\(50/.test(s.clip + s.clipPath)) return false } return true }
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), leaves = []
  for (let n; (n = w.nextNode()); ) {
    const t = n.data; if (!t.trim() || /^(STYLE|SCRIPT|TITLE)$/.test(n.parentElement.tagName)) continue
    const e = n.parentElement; if (e.closest('[data-reel],[data-glass-counter],[data-slot*=counter]')) continue; if (!vis(e)) continue
    const spot = e.closest('[data-spot]')?.dataset.spot ?? ''
    const R = document.createRange()
    if (!o?.cjk) for (const m of t.matchAll(/[\p{L}\p{N}]+/gu)) { R.setStart(n, m.index); R.setEnd(n, m.index + m[0].length); const tops = new Set([...R.getClientRects()].filter((r) => r.width > 0.5).map((r) => Math.round(r.top / 6))); if (tops.size > 1) out.push(`TORN ${spot} "${m[0]}"`) }
    R.selectNodeContents(n); const b = R.getBoundingClientRect(); if (!b.width) continue
    let cut = null, sign = false, box = { l: b.left, r: b.right, t: b.top, b: b.bottom }
    for (let x = e; x && x !== document.body; x = x.parentElement) { const s = getComputedStyle(x), r = x.getBoundingClientRect(); if (s.textOverflow === 'ellipsis' || s.webkitLineClamp !== 'none' || s.maskImage !== 'none') sign = true; if (s.overflowX !== 'visible') { if ((s.overflowX === 'auto' || s.overflowX === 'scroll')) sign = true; if (!sign && (box.r > r.right + 1.5 || box.l < r.left - 1.5) && !cut) cut = (x.dataset.slot || x.tagName) + ` by ${Math.round(Math.max(box.r - r.right, r.left - box.l))}`; box.l = Math.max(box.l, r.left); box.r = Math.min(box.r, r.right) } if (s.overflowY !== 'visible') { if (/auto|scroll/.test(s.overflowY)) sign = true; if (!sign && (box.b > r.bottom + 3 || box.t < r.top - 3) && !cut) cut = 'up/down ' + (x.dataset.slot || x.tagName); box.t = Math.max(box.t, r.top); box.b = Math.min(box.b, r.bottom) } }
    if (cut && !/collapsible/.test(cut)) out.push(`CUT ${spot} "${t.trim().slice(0, 40)}" ${cut}`)
    if (box.r - box.l > 1 && box.b - box.t > 1) for (const r of R.getClientRects()) { const c = { l: Math.max(r.left, box.l), r: Math.min(r.right, box.r), t: Math.max(r.top, box.t) + 2, b: Math.min(r.bottom, box.b) - 2 }; if (c.r - c.l > 1 && c.b - c.t > 1) leaves.push({ ...c, t0: t.trim(), n, spot }) }
  }
  for (let i = 0; i < leaves.length; i++) for (let j = i + 1; j < leaves.length; j++) { const a = leaves[i], b = leaves[j]; if (a.n === b.n || a.t0 === b.t0) continue; const x = Math.min(a.r, b.r) - Math.max(a.l, b.l), y = Math.min(a.b, b.b) - Math.max(a.t, b.t); if (x > 3 && y > 4) { const ea = a.n.parentElement, eb = b.n.parentElement; if (ea.closest('[popover],dialog') !== eb.closest('[popover],dialog')) continue; out.push(`OVER ${a.spot} "${a.t0.slice(0, 24)}" x "${b.t0.slice(0, 24)}"`) } }
  return [...new Set(out)].slice(0, 14)
}
module.exports = (p, o) => p.evaluate(f, o)
