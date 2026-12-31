// shared by the scripts here
exports.slow = async (p, rate = 4) => { p.cdp ??= await p.context().newCDPSession(p); await p.cdp.send('Emulation.setCPUThrottlingRate', { rate }) }
exports.theme = (p, t) => p.evaluate((t) => { document.documentElement.dataset.theme = t }, t)
/** frames asked for in 700 ms, once at rest */
const frames = (p, ms = 700) => p.evaluate((ms) => new Promise((done) => { const r = window.requestAnimationFrame; let n = 0; window.requestAnimationFrame = (f) => (n++, r(f)); setTimeout(() => { window.requestAnimationFrame = r; done(n) }, ms) }), ms)
/** 0 once nothing runs any more; it is given six more goes, for a busy machine */
exports.idle = async (p) => { let n; for (let i = 0; i < 6; i++) { n = await frames(p); if (n < 3) break; await p.waitForTimeout(500) } return n }
exports.until = async (p, fn, arg, ms = 8000) => p.waitForFunction(fn, arg, { timeout: ms, polling: 50 }).then(() => true, () => false)
exports.log = (p) => p.evaluate(() => (window.log ?? []).splice(0).map((x) => JSON.stringify(x)).join(' '))
