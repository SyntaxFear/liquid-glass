module.exports = async ({ open, ok, settle }) => {
  for (const [touch, rate, steps] of [[0, 1, 1], [0, 1, 4], [0, 4, 1], [0, 4, 4], [0, 4, 8], [0, 6, 4], [0, 6, 8], [1, 4, 4], [1, 6, 6]]) {
    const p = await open('r1/Radial', { nogl: true, ...(touch ? { touch: true, width: 390, height: 800 } : {}) }); const cdp = await p.context().newCDPSession(p); await cdp.send('Emulation.setCPUThrottlingRate', { rate })
    const r = await p.locator('button').first().boundingBox(), x = r.x + r.width / 2, y = r.y + r.height / 2
    const go = async (dx, dy) => { const all = [], m = (type, X, Y, buttons) => all.push(touch ? cdp.send('Input.dispatchTouchEvent', { type: { mousePressed: 'touchStart', mouseMoved: 'touchMove', mouseReleased: 'touchEnd' }[type], touchPoints: type === 'mouseReleased' ? [] : [{ x: X, y: Y }] }) : cdp.send('Input.dispatchMouseEvent', { type, x: X, y: Y, button: 'left', buttons, clickCount: 1 })); m('mousePressed', x, y, 1); await settle(p, 30); for (let i = 1; i <= steps; i++) { m('mouseMoved', x + (dx * i) / steps, y + (dy * i) / steps, 1); await settle(p, 12) } m('mouseReleased', x + dx, y + dy, 0); await Promise.all(all); await settle(p, 900) }
    for (const [a, b] of [[-70, -70], [-70, -70], [-35, -90], [-90, -35]]) await go(a, b)
    const did = await p.evaluate(() => window.did), out = await p.locator('[role=menu]').count()
    ok(`radial ${touch ? 'touch' : 'mouse'} x${rate} ${steps} moves`, did?.length === 4 && did[0] === did[1] && !out, JSON.stringify(did) + out)
    await p.done()
  }
}
