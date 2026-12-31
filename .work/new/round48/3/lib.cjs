module.exports = ({ open, ok, settle }) => ({
  heard: (p) => p.evaluate(() => { const h = window.heard ?? []; window.heard = []; return JSON.stringify(h) }),
  act: (p) => p.evaluate(() => { const e = document.activeElement; return `${e.tagName}|${e.getAttribute('role') ?? ''}|${e.getAttribute('aria-label') ?? (e.textContent || e.name || '').slice(0, 40)}` }),
  tap: async (p, l) => { const b = await l.boundingBox(); await p.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2) },
  // a drag of the mouse from the middle of l by dx, dy
  drag: async (p, l, dx, dy = 0, up = true) => { const b = await l.boundingBox(), x = b.x + b.width / 2, y = b.y + b.height / 2; await p.mouse.move(x, y); await p.mouse.down(); for (let i = 1; i <= 8; i++) { await p.mouse.move(x + dx * i / 8, y + dy * i / 8); await settle(p, 16) } if (up) await p.mouse.up() },
  // a finger
  swipe: async (p, l, dx, dy = 0) => { const c = await p.context().newCDPSession(p), b = await l.boundingBox(), x = b.x + b.width / 2, y = b.y + b.height / 2; const s = (type, i) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: x + dx * i, y: y + dy * i }] }); await s('touchStart', 0); for (let i = 1; i <= 8; i++) { await s('touchMove', i / 8); await settle(p, 16) } await s('touchEnd') },
})
