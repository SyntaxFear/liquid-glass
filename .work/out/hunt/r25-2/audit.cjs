// What is wrong with the page as it lies there: wider than the window, words torn, cut, or over each other.
exports.audit = (p) => p.evaluate(() => {
  const out = [], W = document.documentElement.clientWidth, se = document.scrollingElement
  if (se.scrollWidth > W + 1) out.push(`PAGE WIDER ${se.scrollWidth} > ${W}`)
  const seen = (el) => { const s = getComputedStyle(el); if (s.visibility === 'hidden' || s.display === 'none') return false; for (let e = el; e; e = e.parentElement) { const c = getComputedStyle(e); if (+c.opacity < .05) return false; if (c.position==='fixed'&&/sr-only/.test(e.className?.toString?.()||'')) return false; if (/(^|\s)sr-only/.test(e.className?.toString?.()||'')) return false } return !el.closest('svg,script,style,[data-invisible]') }
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), boxes = []
  const clipOf = (el) => { let r = { l: -1e9, r: 1e9, t: -1e9, b: 1e9 }; for (let e = el; e && e !== document.body; e = e.parentElement) { const c = getComputedStyle(e); const b = e.getBoundingClientRect(); if (c.overflowX !== 'visible') { r.l = Math.max(r.l, b.left); r.r = Math.min(r.r, b.right) } if (c.overflowY !== 'visible') { r.t = Math.max(r.t, b.top); r.b = Math.min(r.b, b.bottom) } if (c.position === 'fixed') break } return r }
  for (let n; (n = w.nextNode());) {
    const t = n.nodeValue; if (!t.trim() || !n.parentElement || !seen(n.parentElement)) continue
    const el = n.parentElement, cs = getComputedStyle(el), g = document.createRange()
    for (const m of t.matchAll(/[^\s\u200b\u00ad]+/g)) {
      if (/[\u3040-\u30ff\u4e00-\u9fff]/.test(m[0]) || m[0].length < 2) continue
      g.setStart(n, m.index); g.setEnd(n, m.index + m[0].length); const rs = [...g.getClientRects()].filter((r) => r.width > .5)
      if (rs.length > 1 && Math.max(...rs.map((r) => r.top)) - Math.min(...rs.map((r) => r.top)) > 5) { if (!/[-–—/]/.test(m[0])) out.push(`TORN "${m[0]}" in ${el.closest('[data-slot]')?.dataset.slot ?? el.tagName} w=${Math.round(el.getBoundingClientRect().width)}`) }
    }
    g.selectNodeContents(n); const r = g.getBoundingClientRect(); if (!r.width) continue
    const c = clipOf(el), ell = (() => { for (let e = el; e; e = e.parentElement) { const s = getComputedStyle(e); if (s.textOverflow === 'ellipsis' || s.webkitLineClamp !== 'none') return true } return false })()
    const scr = (() => { for (let e = el; e; e = e.parentElement) { const s = getComputedStyle(e); if (/auto|scroll/.test(s.overflowX + s.overflowY) && (e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 1)) return true } return false })()
    if (!ell && !scr && (r.right > c.r + 1.5 || r.left < c.l - 1.5)) out.push(`CUT "${t.trim().slice(0, 40)}" ${Math.round(r.left)}-${Math.round(r.right)} in ${Math.round(c.l)}-${Math.round(c.r)}`)
    if (!scr && !ell && (r.right > W + 1 || r.left < -1)) out.push(`OFF WINDOW "${t.trim().slice(0, 40)}" ${Math.round(r.left)}-${Math.round(r.right)}`)
    const v = { l: Math.max(r.left, c.l), r: Math.min(r.right, c.r), t: Math.max(r.top, c.t), b: Math.min(r.bottom, c.b) }
    if (v.r - v.l > 2 && v.b - v.t > 4 && !document.querySelector('[role=dialog]')) boxes.push([t.trim().slice(0, 30), v, el])
    else if (v.r - v.l > 2 && v.b - v.t > 4 && el.closest('[role=dialog]')) boxes.push([t.trim().slice(0, 30), v, el])
  }
  for (let i = 0; i < boxes.length && i < 500; i++) for (let j = i + 1; j < boxes.length && j < 500; j++) { const [a, x, e] = boxes[i], [b, y, f] = boxes[j]; if (e === f || e.closest('[data-counter]') ) continue; const dx = Math.min(x.r, y.r) - Math.max(x.l, y.l), dy = Math.min(x.b, y.b) - Math.max(x.t, y.t); if (dx > 3 && dy > 5) out.push(`OVER "${a}" / "${b}" ${Math.round(dx)}x${Math.round(dy)}`) }
  return [...new Set(out)].slice(0, 14)
})
const { execFileSync } = require('child_process')
exports.sheet = (out, fs) => { execFileSync('python3', ['-I', '/home/user/liquid-glass/.work/out/hunt/r24-2/pics.py', out, ...fs]); for (const f of fs) require('fs').rmSync(f) }
/** Every place and language of `<file>/S/<comp>/<place>`. */
exports.round = async ({ open, ok }, file, comp, o = {}) => {
  const { places = ['own', 'full', 'head', 'end', 'grid2', 'grid3', 'side', 'corner', 'tab', 'dialog', 'sheet'], langs = ['de', 'ka', 'ar'], pics = [], act, widths = [1280, 390] } = o
  let k = 0; const skip = new Set(['grid3-390'])
  for (const width of widths) for (const place of places) { if (skip.has(place + '-' + width)) continue
    const lang = langs[k++ % langs.length], all = place === 'own' || place === 'side' || place === 'dialog' ? langs : [lang]
    for (const l of all) {
      const p = await open(`${file}/S/${comp}/${place}`, { nogl: true, width, height: width < 500 ? 844 : 800, lang: l, dir: l === 'ar' ? 'rtl' : 'ltr', touch: width < 500, wait: place === 'dialog' || place === 'sheet' ? 900 : 450 })
      if (place === 'tab') { await p.locator('[data-later]').click(); await p.waitForTimeout(500) }
      let bad = await exports.audit(p); if (act) { await act(p); bad = bad.concat((await exports.audit(p)).map((x) => 'after: ' + x)) }
      console.log(bad.length ? '??' : 'ok', comp, place, l, width, bad.join(' | '))
      if (pics.includes(`${place}-${l}-${width}`) || process.env.PIC === 'bad' && bad.length) await p.screenshot({ path: `${__dirname}/x-${comp}-${place}-${l}-${width}.png` })
      await p.done()
    }
  }
}
