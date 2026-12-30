const { twin } = require('./h.cjs')
exports.twin = twin
exports.count = (p) => p.evaluate(() => { if (window.D) return; window.D = { d: 0, t: 0 }; for (const [k, v] of [['drawArrays', 'd'], ['texImage2D', 't'], ['texSubImage2D', 't']]) { const f = WebGL2RenderingContext.prototype[k]; WebGL2RenderingContext.prototype[k] = function (...a) { window.D[v]++; return f.apply(this, a) } } })
exports.idle = async (p, ok, name) => { await exports.count(p); await p.waitForTimeout(1500); await p.evaluate(() => { window.D.d = window.D.t = 0 }); await p.waitForTimeout(2000); const r = await p.evaluate(() => ({ ...window.D })); ok(`${name}: nothing drawn at rest`, r.d === 0 && r.t === 0, JSON.stringify(r)) }
exports.S = (p) => p.evaluate(() => window.S)
exports.shot = (p, n) => p.screenshot({ path: __dirname + '/tmp/' + n + '.png' })
