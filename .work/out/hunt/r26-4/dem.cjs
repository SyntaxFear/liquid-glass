const fs = require('fs')
module.exports = async ({ open, ok }) => {
  const of = process.env.OF.split(','), ids = fs.readdirSync('/home/user/liquid-glass/src/docs/demos').map((f) => f.slice(0, -4)).filter((f) => of.some((s) => f.startsWith(`glass-${s}-`)))
  for (const id of ids) {
    const gl = !!process.env.GL
    const p = await open(id, { phone: true, theme: gl ? 'dark' : 'light', nogl: !gl }); const errs = []; p.on('console', (m) => ['error', 'warning'].includes(m.type()) && !/WebGL|GPU|GL Driver/.test(m.text()) && errs.push(m.text().slice(0, 200)))
    await p.waitForTimeout(gl ? 900 : 300)
    const w = await p.evaluate(() => { const out = [], r = document.createRange(), t = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); while (t.nextNode()) { const n = t.currentNode, e = n.parentElement; if (!e || e.closest('.sr-only,[aria-hidden=true],script,style') || !e.offsetParent) continue; for (const m of n.data.matchAll(/[\p{L}\p{N}]{3,}/gu)) { r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length); const tops = new Set([...r.getClientRects()].filter((b) => b.width > 1).map((b) => Math.round(b.top))); if (tops.size > 1) out.push('TORN ' + m[0]) } } return [document.documentElement.scrollWidth - innerWidth, out.join(' ')] })
    ok(id, w[0] <= 0 && !w[1] && !errs.length, JSON.stringify([w, errs]))
    if (gl) await p.screenshot({ path: `${__dirname}/g-${id.slice(6)}.png` })
    await p.context().close()
  }
}
