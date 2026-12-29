const path = require('path'), fs = require('fs'), L = require('../../../tools/lib.cjs')
module.exports = async () => {}
/** width of the page, words torn, words cut without a sign, things that stand out of the window */
const AUDIT = () => {
  const bad = [], vis = (e) => e && e.checkVisibility({ opacityProperty: true, visibilityProperty: true })
  const spot = (e) => e.closest('[data-spot]')?.dataset.spot ?? ''
  if (document.documentElement.scrollWidth > innerWidth + 1) { bad.push(`WIDE ${document.documentElement.scrollWidth}/${innerWidth}`); let w = null; for (const e of document.querySelectorAll('body *')) { const r = e.getBoundingClientRect(); if (r.width && r.right > innerWidth + 1 && !e.querySelector('*') && !e.closest('glass-canvas')) w ??= `${e.tagName}.${String(e.className.baseVal ?? e.className).slice(0, 60)} r=${Math.round(r.right)} ${spot(e)} "${e.textContent.slice(0, 20)}"` } bad.push(w) }
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), seen = new Set(), rg = document.createRange()
  for (let n; (n = w.nextNode()); ) {
    const e = n.parentElement; if (!n.data.trim() || !vis(e) || /SCRIPT|STYLE/.test(e.tagName)) continue
    const b = e.getBoundingClientRect(); if (b.width <= 2 || b.height <= 2) continue; let sr = false; for (let c = e; c; c = c.parentElement) if (c.getBoundingClientRect().width <= 2 || getComputedStyle(c).clipPath === 'inset(50%)') sr = true; if (sr) continue
    if (!/[\u3040-\u9fff]/.test(n.data)) for (const m of n.data.matchAll(/[\p{L}\p{M}\p{N}]+/gu)) { rg.setStart(n, m.index); rg.setEnd(n, m.index + m[0].length); const tops = new Set([...rg.getClientRects()].filter((r) => r.width > 1).map((r) => Math.round(r.top / 4))); if (tops.size > 1 && Math.max(...tops) - Math.min(...tops) > 2) bad.push(`TORN "${m[0]}" ${spot(e)}`) }
    for (let c = e; c && c !== document.body; c = c.parentElement) { const s = getComputedStyle(c); if (s.overflowX !== 'visible' || c.dataset.spot) { rg.selectNodeContents(n); const r = rg.getBoundingClientRect(), q = c.getBoundingClientRect(); const over = Math.max(r.right - q.right, q.left - r.left); if (over > 2 && !/ellipsis/.test(s.textOverflow) && !/auto|scroll/.test(s.overflowX) && !/ellipsis/.test(getComputedStyle(e).textOverflow)) { const k = `CUT "${n.data.trim().slice(0, 30)}" by ${Math.round(over)} in ${spot(e)}`; if (!seen.has(k)) { seen.add(k); bad.push(k) } } if (/auto|scroll|hidden|clip/.test(s.overflowX)) break } }
  }
  return bad.filter(Boolean).slice(0, 14)
}
exports = module.exports
exports.audit = (p) => p.evaluate(AUDIT)
const shots = []
exports.shot = async (p, name, sel) => { const f = path.join(__dirname, `.s-${process.pid}-${shots.length}.png`); await (sel ? p.locator(sel).first() : p).screenshot({ path: f }); shots.push([name, f]) }
exports.sheet = async (browser, out, cols = 4, w = 420) => { await L.montage(browser, path.join(__dirname, out), cols, w, shots); shots.forEach(([, f]) => fs.rmSync(f)); shots.length = 0 }
exports.focus = (p) => p.evaluate(() => { let e = document.activeElement; return e === document.body ? 'BODY' : `${e.tagName}[${e.getAttribute('role') ?? ''}] ${(e.getAttribute('aria-label') ?? e.textContent ?? '').trim().slice(0, 40)}` })
