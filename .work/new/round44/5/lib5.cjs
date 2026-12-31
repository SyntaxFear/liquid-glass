exports.slow = async (p, rate) => { const c = await p.context().newCDPSession(p); await c.send('Emulation.setCPUThrottlingRate', { rate }); return (r) => c.send('Emulation.setCPUThrottlingRate', { rate: r }) }
exports.w = (p, n) => p.evaluate((n) => window[n], n)
exports.J = JSON.stringify
exports.MODES = ['frame', 'trans', 'defer', 'late80', 'late200']
exports.box = async (l) => { const b = await l.boundingBox(); return { ...b, cx: b.x + b.width / 2, cy: b.y + b.height / 2 } }
/** Animations and frames still going. */
exports.idle = (p) => p.evaluate(async () => { const run = document.getAnimations({ subtree: true }).filter((a) => a.playState === 'running').length; let n = 0; const o = window.requestAnimationFrame; window.requestAnimationFrame = function (f) { n++; return o.call(window, f) }; await new Promise((r) => setTimeout(r, 400)); window.requestAnimationFrame = o; return { run, n } })
