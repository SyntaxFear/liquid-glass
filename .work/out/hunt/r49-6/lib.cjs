// t(p): a finger. drag([[x,y],…], {ms a step, hold before, rest before lifting}); hold(x,y,ms); shown demos by id.
const F = '/home/user/liquid-glass/.work/out/hunt/r49-6/'
exports.F = F
exports.finger = async (p) => {
  const s = await p.context().newCDPSession(p), T = (type, x, y) => s.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' || type === 'touchCancel' ? [] : [{ x, y }] }), wait = (ms) => p.waitForTimeout(ms)
  const f = { s, T, wait,
    tap: async (x, y, ms = 60) => { await T('touchStart', x, y); await wait(ms); await T('touchEnd') },
    drag: async (a, b, { n = 10, ms = 16, before = 0, rest = 0, lift = true } = {}) => { await T('touchStart', ...a); if (before) await wait(before); for (let i = 1; i <= n; i++) { await T('touchMove', a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n); await wait(ms) } if (rest) await wait(rest); if (lift) await T('touchEnd') },
    mid: async (l) => { const b = await (typeof l === 'string' ? p.locator(l) : l).first().boundingBox(); return b && [b.x + b.width / 2, b.y + b.height / 2, b] },
    on: async (l, ms) => { const q = typeof l === 'string' ? p.locator(l) : l; await q.first().scrollIntoViewIfNeeded(); const m = await f.mid(q); await f.tap(m[0], m[1], ms) } }
  return f
}
exports.shut = (p) => p.evaluate(() => shut.join())
