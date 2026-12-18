/** A finger by CDP. */
exports.finger = async (p) => { const c = await p.context().newCDPSession(p), at = (x, y) => [{ x, y }]
  const send = (type, touchPoints) => c.send('Input.dispatchTouchEvent', { type, touchPoints })
  const mid = async (l) => { await l.scrollIntoViewIfNeeded(); const r = await l.boundingBox(); return [r.x + r.width / 2, r.y + r.height / 2, r] }
  const f = { tapAt: async (x, y) => { await send('touchStart', at(x, y)); await p.waitForTimeout(60); await send('touchEnd', []) },
    tap: async (l) => { const [x, y] = await mid(l); await f.tapAt(x, y) },
    drag: async (x, y, dx, dy, { steps = 12, hold = 0, rest = 0 } = {}) => { await send('touchStart', at(x, y)); if (hold) await p.waitForTimeout(hold); for (let i = 1; i <= steps; i++) { await send('touchMove', at(x + dx * i / steps, y + dy * i / steps)); await p.waitForTimeout(16) } if (rest) await p.waitForTimeout(rest); await send('touchEnd', []) }, mid }
  return f }
