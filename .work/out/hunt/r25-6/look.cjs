// what is torn, cut or wider than the page
module.exports = (p) => p.evaluate(() => {
  const out = [], W = document.documentElement.clientWidth
  if (document.documentElement.scrollWidth > innerWidth + 1) out.push(`PAGE ${document.documentElement.scrollWidth}>${innerWidth}`)
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
  const seen = (el) => { for (let e = el; e; e = e.parentElement) { const s = getComputedStyle(e); if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity < 0.05 || e.closest('.sr-only,style,script,table[class*=sr-only]')) return false } return true }
  const boxes = []
  for (let n; (n = w.nextNode()); ) {
    if (!n.data.trim() || !seen(n.parentElement)) continue
    const r = document.createRange(), el = n.parentElement
    if (el.closest('pre,textarea,code')) continue
    for (const m of n.data.matchAll(/[^\s\-/]+/g)) { r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length); const tops = new Set([...r.getClientRects()].filter((b) => b.width > 1).map((b) => Math.round(b.top / 4))); if (tops.size > 1 && [...tops].sort((a, b) => a - b).at(-1) - [...tops].sort((a, b) => a - b)[0] > 2) out.push(`TORN ${m[0]}`) }
    r.selectNodeContents(n); const b = r.getBoundingClientRect(); if (!b.width) continue
    let clip = null, dots = false; for (let e = el; e && e !== document.body; e = e.parentElement) { const s = getComputedStyle(e); if (s.textOverflow === 'ellipsis' || s.webkitLineClamp !== 'none') dots = true; if (/hidden|clip/.test(s.overflowX) || s.overflowY === 'hidden') { const c = e.getBoundingClientRect(); if (b.right > c.right + 1.5 || b.left < c.left - 1.5 || b.bottom > c.bottom + 3 || b.top < c.top - 3) { clip = e; break } } if (/auto|scroll/.test(s.overflowX + s.overflowY)) break; if (s.position === 'fixed') break }
    if (clip && !dots) out.push(`CUT ${n.data.slice(0, 40)}`)
    if (!clip && (b.right > W + 1 || b.left < -1)) out.push(`OUT ${n.data.slice(0, 30)} ${Math.round(b.left)}..${Math.round(b.right)}`)
    if (!clip) boxes.push([n, r.getBoundingClientRect(), el])
  }
  for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) { const a = boxes[i][1], b = boxes[j][1]; const x = Math.min(a.right, b.right) - Math.max(a.left, b.left), y = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top); if (x > 3 && y > 5 && out.length < 12) out.push(`OVER "${boxes[i][0].data.slice(0, 18)}" "${boxes[j][0].data.slice(0, 18)}" ${Math.round(x)}x${Math.round(y)}`) }
  return [...new Set(out)]
})
