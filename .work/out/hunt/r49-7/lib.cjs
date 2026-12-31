const fs = require('fs')
module.exports = ({ open, ok, settle }) => { const L = {
 go: async (n, o = {}) => { const p = await open('a/' + n, { nogl: true, touch: true, width: 390, height: 760, ...o }); p.c = await p.context().newCDPSession(p); if (/^(Sh|Di|Po)[A-Z]/.test(n)) { await p.getByRole('button', { name: 'Open' }).first().tap(); await settle(p, 1000); await L.heard(p) } return p },
 heard: (p) => p.evaluate(() => { const h = window.heard ?? []; window.heard = []; return JSON.stringify(h) }),
 t: (p, type, x, y) => p.c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] }),
 hold: async (p, x, y, ms, after = 500) => { await L.t(p, 'touchStart', x, y); await settle(p, ms); await L.t(p, 'touchEnd'); await settle(p, after) },
 drag: async (p, x, y, dx, dy, n = 12, ms = 16, after = 700, rest = 0) => { await L.t(p, 'touchStart', x, y); if (rest) await settle(p, rest); for (let i = 1; i <= n; i++) { await L.t(p, 'touchMove', x + dx * i / n, y + dy * i / n); await settle(p, ms) } await L.t(p, 'touchEnd'); await settle(p, after) },
 mid: async (l) => { const r = await l.boundingBox(); return [r.x + r.width / 2, r.y + r.height / 2, r] },
 layer: (p) => p.locator('[data-comp]').count(),
 pic: (p, n) => p.screenshot({ path: `${__dirname}/${n}.png` }),
}; return L }
