// what sticks out of its box, what is cut without a sign, words over words
module.exports = (p, sel) => p.evaluate((sel) => {
  const out = []
  for (const box of document.querySelectorAll(sel)) {
    const name = box.dataset.k ?? 'in', B = box.getBoundingClientRect(), words = []
    const seen = (e) => { let c = 1; for (let x = e; x && x !== document.body; x = x.parentElement) { const s = getComputedStyle(x); if (s.visibility === 'hidden' || s.display === 'none' || +s.opacity === 0) return false; if (s.clipPath !== 'none' && s.position === 'absolute' && x.getBoundingClientRect().width < 3) return false; if (x.getBoundingClientRect().width <= 1) return false } return c }
    const clip = (e) => { let r = { l: -1e9, r: 1e9, t: -1e9, b: 1e9 }, scrolls = false; for (let x = e; x && x !== box.parentElement; x = x.parentElement) { const s = getComputedStyle(x), q = x.getBoundingClientRect(); if (s.overflowX !== 'visible') { r.l = Math.max(r.l, q.left); r.r = Math.min(r.r, q.right); if (/auto|scroll/.test(s.overflowX) && x.scrollWidth > x.clientWidth + 1) scrolls = true } if (s.overflowY !== 'visible') { r.t = Math.max(r.t, q.top); r.b = Math.min(r.b, q.bottom); if (/auto|scroll/.test(s.overflowY) && x.scrollHeight > x.clientHeight + 1) scrolls = true } } return { ...r, scrolls } }
    const w = document.createTreeWalker(box, NodeFilter.SHOW_TEXT)
    while (w.nextNode()) { const n = w.currentNode; if (!n.data.trim()) continue; const e = n.parentElement; if (e.closest('style,script,option,title') || !seen(e)) continue
      const g = document.createRange(); g.selectNodeContents(n); const c = clip(e)
      for (const q of g.getClientRects()) { if (q.width < 1) continue
        const v = { l: Math.max(q.left, c.l), r: Math.min(q.right, c.r), t: Math.max(q.top, c.t), b: Math.min(q.bottom, c.b) }, t = n.data.trim().slice(0, 26)
        if (v.r <= v.l || v.b <= v.t) { if (!c.scrolls) out.push(`${name}: GONE "${t}"`); continue }
        const dots = getComputedStyle(e).textOverflow === 'ellipsis' || (e.parentElement && getComputedStyle(e.parentElement).textOverflow === 'ellipsis') || getComputedStyle(e).webkitLineClamp !== 'none'
        if (!c.scrolls && !dots && (q.right - v.r > 1.5 || v.l - q.left > 1.5 || q.bottom - v.b > 5)) out.push(`${name}: CUT "${t}" ${Math.round(q.right - v.r)} ${Math.round(v.l - q.left)} ${Math.round(q.bottom - v.b)}`)
        if (v.r > B.right + 1.5 || v.l < B.left - 1.5) out.push(`${name}: OUT "${t}" ${Math.round(v.l - B.left)} ${Math.round(v.r - B.right)}`)
        words.push({ ...v, txt: t, e }) } }
    for (let i = 0; i < words.length; i++) for (let j = i + 1; j < words.length; j++) { const a = words[i], b = words[j]; if (a.e === b.e || a.txt === b.txt) continue; const x = Math.min(a.r, b.r) - Math.max(a.l, b.l), y = Math.min(a.b, b.b) - Math.max(a.t, b.t); if (x > 2 && y > 5) out.push(`${name}: OVER "${a.txt}" / "${b.txt}" ${Math.round(x)}x${Math.round(y)}`) }
    for (const e of box.querySelectorAll('button,[role=tab],canvas,svg,input')) { const q = e.getBoundingClientRect(); if (!q.width || !seen(e)) continue; const c = clip(e); if (!c.scrolls && c.l < -1e8 && e.tagName !== 'CANVAS' && (q.right > B.right + 2 || q.left < B.left - 2)) out.push(`${name}: OUT <${e.tagName}> ${e.getAttribute('aria-label') ?? e.textContent.slice(0, 20)} ${Math.round(q.right - B.right)}`) }
  }
  return [...new Set(out)]
}, sel)
