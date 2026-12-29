module.exports = (all) => {
  const bad = [], root = document
  const W = innerWidth; if (document.documentElement.scrollWidth > W + 1) bad.push(`PAGE WIDER ${document.documentElement.scrollWidth} in ${W}`)
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), texts = []
  while (w.nextNode()) { const n = w.currentNode, e = n.parentElement; if (!n.data.trim() || !e.checkVisibility({ opacityProperty: true, visibilityProperty: true }) || e.closest('script,style,option')) continue
    const cs = getComputedStyle(e); const r = document.createRange(); r.selectNodeContents(n); const box = r.getBoundingClientRect(); if (box.width < 2 || box.height < 4) continue
    const er = e.getBoundingClientRect(); if (er.width <= 1 || er.height <= 1 || cs.clipPath !== 'none') continue
    // sr-only up the tree
    let sr = 0, clip = null, sign = 0; for (let x = e; x && x !== document.body; x = x.parentElement) { const s = getComputedStyle(x), b = x.getBoundingClientRect(); if (b.width <= 1 || b.height <= 1) sr = 1; if (s.textOverflow === 'ellipsis' && s.overflowX !== 'visible' || s.webkitLineClamp !== 'none' || s.maskImage !== 'none') sign = 1; if (!clip && /hidden|clip/.test(s.overflowX + s.overflowY)) clip = b; if (/auto|scroll/.test(s.overflowX + s.overflowY)) { if (!clip) clip = 'scroll' } }
    if (sr) continue
    for (const m of n.data.matchAll(/[\p{L}\p{M}\p{N}]{3,}/gu)) { r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length); const ys = new Set([...r.getClientRects()].filter((c) => c.width > 1).map((c) => Math.round(c.top / 6))); if (ys.size > 1) bad.push(`torn "${m[0]}"`) }
    if (clip && clip !== 'scroll' && !sign && (box.right > clip.right + 2 || box.left < clip.left - 2) && !e.closest('[aria-hidden=true]')) bad.push(`cut "${n.data.trim().slice(0, 40)}" ${Math.round(box.left)}-${Math.round(box.right)} in ${Math.round(clip.left)}-${Math.round(clip.right)}`)
    if ((box.right > W + 1 || box.left < -1) && !clip) bad.push(`off window "${n.data.trim().slice(0, 40)}"`)
    if (!e.closest('[aria-hidden=true]') && !sign) for (const c of [...(r.selectNodeContents(n), r.getClientRects())]) texts.push([c, n.data.trim().slice(0, 25), e])
  }
  for (let i = 0; i < texts.length; i++) for (let j = i + 1; j < Math.min(texts.length, i + 60); j++) { const [a, s, x] = texts[i], [b, u, y] = texts[j]; if (x === y || s === u) continue; const ox = Math.min(a.right, b.right) - Math.max(a.left, b.left), oy = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top); if (ox > 3 && oy > 6) bad.push(`on each other "${s}" / "${u}" ${Math.round(ox)}x${Math.round(oy)}`) }
  return [...new Set(bad)]
}
