// slow(p, rate); frames(p): how many frames are asked for in 600 ms at rest; mode(p, m)
exports.slow = async (p, rate = 4) => { p.cdp ??= await p.context().newCDPSession(p); await p.cdp.send('Emulation.setCPUThrottlingRate', { rate }) }
exports.mode = (p, m) => p.evaluate((m) => { window.mode = m }, m)
exports.frames = (p) => p.evaluate(async () => { const f = window.requestAnimationFrame; let n = 0; window.requestAnimationFrame = (c) => { n++; return f.call(window, c) }; await new Promise((r) => setTimeout(r, 600)); window.requestAnimationFrame = f; return n + ' ' + document.getAnimations().filter((a) => a.playState === 'running').length })
exports.told = (p, n = 'value') => p.evaluate((n) => JSON.stringify(window['told_' + n] ?? []), n)
exports.touch = async (p, pts, gap = 16) => { p.cdp ??= await p.context().newCDPSession(p); const s = (type, xy) => p.cdp.send('Input.dispatchTouchEvent', { type, touchPoints: xy ? [{ x: xy[0], y: xy[1], id: 1 }] : [] }); await s('touchStart', pts[0]); for (const q of pts.slice(1)) { await p.waitForTimeout(gap); await s('touchMove', q) } ; await p.waitForTimeout(gap); await s('touchEnd') }
