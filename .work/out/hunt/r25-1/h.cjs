// helpers: torn words, a wider page, words cut without a sign
exports.look = (p) => p.evaluate(() => {
  const out = [], de = document.documentElement
  if (de.scrollWidth > de.clientWidth) out.push(`WIDER ${de.scrollWidth} > ${de.clientWidth}`)
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n
  while ((n = w.nextNode())) {
    const el = n.parentElement; if (!el || el.closest('.sr-only,script,style,title') || !el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue
    const s = n.data, box = el.closest('[data-box]')?.dataset.box ?? ''
    for (const m of s.matchAll(/[^\s\-/·,.–—]{2,}/gu)) { const r = document.createRange(); r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length); const tops = new Set([...r.getClientRects()].filter((x) => x.width > 0.5).map((x) => Math.round(x.top / 4))); if (tops.size > 1 && [...tops].some((a) => [...tops].some((b) => Math.abs(a - b) > 1)) && !el.closest('svg')) out.push(`TORN [${box}] ${m[0]}`) }
    const r = document.createRange(); r.selectNodeContents(n); const b = r.getBoundingClientRect(); if (!s.trim() || !b.width) continue
    for (let a = el; a && a !== document.body; a = a.parentElement) { const c = getComputedStyle(a); if (c.overflowX !== 'visible' && /hidden|clip/.test(c.overflowX)) { const q = a.getBoundingClientRect(); if ((b.right > q.right + 2 || b.left < q.left - 2) && c.textOverflow !== 'ellipsis') out.push(`CUT [${box}] ${s.slice(0, 30)} ${Math.round(b.left)}-${Math.round(b.right)} in ${Math.round(q.left)}-${Math.round(q.right)}`); break } if (/auto|scroll/.test(c.overflowX)) break }
    let cl = 0; for (let a = el; a && a !== document.body; a = a.parentElement) if (/hidden|clip|auto|scroll/.test(getComputedStyle(a).overflowX)) cl = 1; if (!cl && (b.right > innerWidth + 1 || b.left < -1)) out.push(`OUT [${box}] ${s.slice(0, 30)} ${Math.round(b.left)}-${Math.round(b.right)}`)
  }
  return [...new Set(out)]
})
