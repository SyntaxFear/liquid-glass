exports.slow = async (p, rate) => { const c = p.cdp ??= await p.context().newCDPSession(p); await c.send('Emulation.setCPUThrottlingRate', { rate }) }
const wait = (ms) => new Promise((r) => setTimeout(r, ms))
exports.wait = wait
exports.touch = async (p) => { const c = p.cdp ??= await p.context().newCDPSession(p); const send = (type, x, y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' || type === 'touchCancel' ? [] : [{ x, y }] }); return { down: (x, y) => send('touchStart', x, y), move: (x, y) => send('touchMove', x, y), up: () => send('touchEnd') } }
/** a flick: n moves over ms, not waiting for the page */
exports.flick = async (p, from, to, ms, n, finger) => { const t = finger && (await exports.touch(p)); const all = []
  all.push(finger ? t.down(...from) : p.mouse.move(...from).then(() => 0)); if (!finger) { await all[0]; all.push(p.mouse.down()) }
  for (let i = 1; i <= n; i++) { await wait(ms / n); const at = [from[0] + ((to[0] - from[0]) * i) / n, from[1] + ((to[1] - from[1]) * i) / n]; all.push(finger ? t.move(...at) : p.mouse.move(...at)) }
  all.push(finger ? t.up() : p.mouse.up()); await Promise.all(all) }
exports.log = (p) => p.evaluate(() => { const l = window.log ?? []; window.log = []; return l })
exports.box = (p, s) => p.locator(s).first().boundingBox()
