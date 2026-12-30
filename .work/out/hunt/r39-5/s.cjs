const h = require('./h.cjs')
const O = { theme: process.env.TH ?? 'light', ...(process.env.PH ? { width: 390, height: 844, touch: true } : { width: process.env.NOGL ? 1280 : 1100, height: process.env.NOGL ? 900 : 760 }), nogl: !!process.env.NOGL, timeout: 40000 }
const N = (O.theme === 'dark' ? 'd' : 'l') + (process.env.PH ? 'p' : '')
const T = {
  async look({ open, ok }) { for (const s of (process.env.S ?? 'Join Settings Stays Landing Dashboard').split(' ')) { const p = await open('s/' + s, { ...O, wait: 4000 }); await h.shot(p, `look-${s}-${N}`); const w = await p.evaluate(() => [document.documentElement.scrollWidth, innerWidth]); ok(s + ' no wider than the page', w[0] <= w[1], w.join()); await p.waitForTimeout(1500); const n = await h.count(p); ok(s + " at rest", n === 0, "draws " + n); await p.done() } },
  async cmp({ open, ok }) { for (const s of process.env.C.split(' ')) { const [scene, name] = s.split(':'); await h.cmp(open, ok, 's/' + scene, name + '-' + N, O) } },
  ...require('./steps.cjs')(h, O, N),
}
module.exports = async (x) => { for (const t of process.env.T.split(' ')) await T[t](x) }
