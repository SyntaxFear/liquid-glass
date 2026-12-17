() => {
 const out = [], root = document.body, W = window.__w ?? innerWidth, L = []
 const lab = (e) => { let s = '', x = e; for (let i = 0; i < 6 && x && x !== root; i++, x = x.parentElement) { const n = x.dataset?.slot || x.getAttribute?.('role') || Object.keys(x.dataset ?? {}).find((k) => /^glass/.test(k)); if (n) { s = n; break } } return s || e.tagName.toLowerCase() }
 const w = document.createTreeWalker(root, 4); let t
 while ((t = w.nextNode())) { const s = t.data.trim(), e = t.parentElement; if (!s || !e || e.closest('script,style,noscript,option,.sr-only,[class*=sr-only],[inert],svg') || !e.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue
  const r = document.createRange(); r.selectNodeContents(t); const q = r.getBoundingClientRect(), R = r.getClientRects(); if (q.width < 2 || q.height < 4) continue
  const cs = getComputedStyle(e), fs = parseFloat(cs.fontSize)
  let gone = false, scrolls = false, cut = 0, ell = false, v = { l: q.left, r: q.right, t: q.top, b: q.bottom }
  for (let x = e; x && x !== root; x = x.parentElement) { const o = getComputedStyle(x), b = x.getBoundingClientRect(); if (o.textOverflow === 'ellipsis' || o.webkitLineClamp !== 'none') ell = true; if (o.maskImage !== 'none') scrolls = true
   if (/auto|scroll/.test(o.overflowX) && x.scrollWidth > x.clientWidth + 1) scrolls = true
   if (/hidden|clip/.test(o.overflowX)) { const c = Math.max(b.left - q.left, q.right - b.right); if (c > 1.5) cut = Math.max(cut, c) }
   if (/hidden|clip/.test(o.overflowY) && !ell) { const c = Math.max(b.top - q.top, q.bottom - b.bottom); if (c > fs * .35) cut = Math.max(cut, c + 1000) }
   if (o.overflowX !== 'visible') { v.l = Math.max(v.l, b.left); v.r = Math.min(v.r, b.right) } if (o.overflowY !== 'visible') { v.t = Math.max(v.t, b.top); v.b = Math.min(v.b, b.bottom) } }
  if (v.r - v.l < 2 || v.b - v.t < 3) gone = true
  if (gone && !scrolls) { out.push(`GONE ${lab(e)} «${s.slice(0, 24)}»`); continue }
  if (cut && !ell && !scrolls) out.push(`CUT${cut > 1000 ? 'v' : ''} ${lab(e)} ${Math.round(cut % 1000)} «${s.slice(0, 24)}»`)
  if (!scrolls && !gone && (v.l < -1 || v.r > W + 1)) out.push(`OUT ${lab(e)} ${Math.round(Math.max(-v.l, v.r - W))} «${s.slice(0, 24)}»`)
  const lines = new Set([...R].map((x) => Math.round(x.top))).size
  if (lines >= 3 && q.width < fs * 3.2 && s.length > 5) out.push(`THIN ${lab(e)} ${Math.round(q.width)}w ${lines}lines «${s.slice(0, 24)}»`)
  if (ell && e.scrollWidth > e.clientWidth + 1 && e.clientWidth < fs * 2.6) out.push(`ELLIPSED ${lab(e)} ${e.clientWidth} «${s.slice(0, 24)}»`)
  if (!gone) L.push({ s: s.slice(0, 18), ...v, e, R: [...R].map((x) => ({ l: Math.max(x.left, v.l), r: Math.min(x.right, v.r), t: Math.max(x.top, v.t), b: Math.min(x.bottom, v.b) })) }) }
 for (const x of root.querySelectorAll('svg')) { const q = x.getBoundingClientRect(); if (q.width > 8 && q.width < 40 && !x.closest('[inert]') && x.checkVisibility({ opacityProperty: true, visibilityProperty: true })) { const v = { l: q.left, r: q.right, t: q.top, b: q.bottom }; for (let p = x.parentElement; p && p !== root; p = p.parentElement) { const o = getComputedStyle(p); if (o.overflowX !== 'visible') { const b = p.getBoundingClientRect(); v.l = Math.max(v.l, b.left); v.r = Math.min(v.r, b.right); v.t = Math.max(v.t, b.top); v.b = Math.min(v.b, b.bottom) } } if (v.r - v.l > 3 && v.b - v.t > 3) L.push({ s: '#svg', ...v, e: x, R: [v] }) } }
 for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) { const a = L[i], b = L[j]; if (a.e === b.e || a.e.contains(b.e) || b.e.contains(a.e)) continue; if (a.R.some((x) => b.R.some((y) => Math.min(x.r, y.r) - Math.max(x.l, y.l) > 3 && Math.min(x.b, y.b) - Math.max(x.t, y.t) > 6))) out.push(`OVER ${lab(a.e)}×${lab(b.e)} «${a.s}»×«${b.s}»`) }
 for (const b of root.querySelectorAll('button,a,input,textarea,select,[role=button]')) { const q = b.getBoundingClientRect(); if (q.width > 4 && b.checkVisibility({ opacityProperty: true }) && !b.closest('[inert]') && (q.left < -2 || q.right > W + 2)) { let s = false; for (let p = b.parentElement; p; p = p.parentElement) if (getComputedStyle(p).overflowX !== 'visible' && p !== root && p !== document.documentElement) s = true; if (!s) out.push(`BTNOUT ${lab(b)} ${Math.round(Math.max(-q.left, q.right - W))} «${(b.ariaLabel || b.innerText || '').slice(0, 20)}»`) } }
 const d = document.documentElement; if (d.scrollWidth > W + 1 || innerWidth > W + 1) out.push(`PAGE ${Math.max(d.scrollWidth, innerWidth)}/${W}`)
 return [...new Set(out)]
}
