const F = '/home/user/liquid-glass/.work/out/hunt/r56-4/'
exports.F = F
exports.finger = async (p) => {
  const s = await p.context().newCDPSession(p), T = (type, x, y) => s.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' || type === 'touchCancel' ? [] : [{ x, y }] }), wait = (ms) => p.waitForTimeout(ms)
  const mid = async (l) => { const q = typeof l === 'string' ? p.locator(l).first() : l; await q.scrollIntoViewIfNeeded(); const b = await q.boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2, b] }
  return { T, wait, mid, tap: async (x, y, ms = 60) => { await T('touchStart', x, y); await wait(ms); await T('touchEnd') }, on: async (l) => { const m = await mid(l); await T('touchStart', m[0], m[1]); await wait(60); await T('touchEnd') },
    drag: async (a, b, { n = 10, ms = 16, before = 0, rest = 0 } = {}) => { await T('touchStart', ...a); if (before) await wait(before); for (let i = 1; i <= n; i++) { await T('touchMove', a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n); await wait(ms) } if (rest) await wait(rest); await T('touchEnd') } }
}
exports.tree = (p, q = '#root') => p.locator(q).ariaSnapshot()
exports.shot = (p, n) => p.screenshot({ path: F + n + '.png' })
exports.said = (p) => p.evaluate(() => { const s = (window.said ?? []).join(' ~ '); window.said = []; return s })
exports.foc = (p) => p.evaluate(() => { const e = document.activeElement, l = e.getAttribute('aria-labelledby'); const r = e.getBoundingClientRect(); return e.tagName + ' ' + (l ? l.split(' ').map((i) => document.getElementById(i)?.getAttribute('aria-label') ?? document.getElementById(i)?.innerText).join(' ') : e.getAttribute('aria-label') ?? e.innerText.slice(0, 50)).replace(/\n/g, '/') + ` @${Math.round(r.x)},${Math.round(r.y)} ${Math.round(r.width)}x${Math.round(r.height)}` })
exports.wide = (p) => p.evaluate(() => document.documentElement.scrollWidth - innerWidth)
