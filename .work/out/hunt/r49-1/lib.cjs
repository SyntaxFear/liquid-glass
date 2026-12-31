module.exports = ({ open, ok, settle }) => {
  const L = {
    heard: (p) => p.evaluate(() => { const h = window.heard ?? []; window.heard = []; return h }),
    phone: async (d, o = {}) => { const p = await open(d, { nogl: true, touch: true, width: 390, height: 760, ...o }); p.cdp = await p.context().newCDPSession(p); return p },
    T: (p, type, x, y) => p.cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' || type === 'touchCancel' ? [] : [{ x, y }] }),
    mid: async (l) => { const b = await l.boundingBox(); if (!b) throw new Error('no box ' + l); return { x: b.x + b.width / 2, y: b.y + b.height / 2, b } },
    hold: async (p, l, ms, after = 500) => { const { x, y } = l.x === undefined ? await L.mid(l) : l; await L.T(p, 'touchStart', x, y); await settle(p, ms); await L.T(p, 'touchEnd'); await settle(p, after) },
    drag: async (p, l, dx, dy, { ms = 300, steps = 12, before = 0, rest = 0, after = 600, lift = true } = {}) => { const { x, y } = l.x === undefined ? await L.mid(l) : l; await L.T(p, 'touchStart', x, y); if (before) await settle(p, before); for (let i = 1; i <= steps; i++) { await L.T(p, 'touchMove', x + (dx * i) / steps, y + (dy * i) / steps); await settle(p, ms / steps) } if (rest) await settle(p, rest); if (lift) { await L.T(p, 'touchEnd'); await settle(p, after) } },
    y: (p) => p.evaluate(() => Math.round(scrollY)),
    wide: (p) => p.evaluate(() => document.documentElement.scrollWidth - innerWidth),
    top: (l) => l.evaluate((e) => { const r = e.getBoundingClientRect(), t = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return { mine: !!t && (e.contains(t) || t.contains(e)), y: Math.round(r.y), b: Math.round(r.bottom), t: t ? t.tagName + '.' + String(t.className).slice(0, 60) : null } }),
  }
  return L
}
