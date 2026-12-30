const path = require('path'), J = JSON.stringify
module.exports = async ({ open, ok, settle }) => {
  const p = await open('eng/Many', { height: 900 }); await p.addInitScript({ path: path.join(__dirname, 'meter.js') })
  await p.addInitScript(() => { window.G = {}; for (const C of [WebGL2RenderingContext, WebGLRenderingContext]) for (const k of ['Texture', 'Framebuffer', 'Buffer', 'Program', 'Renderbuffer', 'VertexArray']) { const P = C.prototype; if (P['create' + k]) { const c = P['create' + k], d = P['delete' + k]; P['create' + k] = function () { G[k] = (G[k] || 0) + 1; return c.call(this) }; P['delete' + k] = function (x) { if (x) G[k]--; return d.call(this, x) } } } const g = HTMLCanvasElement.prototype.getContext; window.ctxs = 0; HTMLCanvasElement.prototype.getContext = function (k, ...a) { if (/webgl/.test(k) && !this.__c) { this.__c = 1; window.ctxs++ } return g.call(this, k, ...a) } })
  await p.reload(); await settle(p, 1500); const cdp = await p.context().newCDPSession(p); await cdp.send('Performance.enable')
  const st = async () => { await cdp.send('HeapProfiler.collectGarbage'); const m = (await cdp.send('Performance.getMetrics')).metrics, g = (n) => m.find((x) => x.name === n).value; return { heap: +(g('JSHeapUsedSize') / 1e6).toFixed(2), nodes: g('Nodes'), jsl: g('JSEventListeners'), ...(await p.evaluate(() => ({ ls: snap().ls.length, obs: snap().obs.length, timers: snap().timers, gl: { ...G }, ctxs }))) } }
  const idle = async (n) => { await p.evaluate((n) => window.many(n), n); await settle(p, 2500); await p.evaluate(() => { M.raf = M.mut = M.started = 0 }); await settle(p, 1500); console.log(n, 'at rest', J(await p.evaluate(() => [M.raf, M.mut, M.started])), J(await st())) }
  for (const n of [0, 1, 40, 0]) await idle(n)
  for (let r = 0; r < 3; r++) { for (let i = 0; i < 12; i++) { await p.evaluate(() => window.many(40)); await settle(p, i % 4 ? 40 : 300); await p.evaluate(() => window.many(0)); await settle(p, 20) } await settle(p, 1200); console.log('after', (r + 1) * 12, J(await st())) }
  await idle(40); await p.screenshot({ path: __dirname + '/eng.png' })
  // pressed as it goes
  const b = await p.locator('button').first().boundingBox(); await p.mouse.move(b.x + 9, b.y + 9); await p.mouse.down(); await settle(p, 80); await p.evaluate(() => window.many(0)); await settle(p, 1200); await p.evaluate(() => { M.raf = 0 }); await settle(p, 800); console.log('gone under a press: frames', await p.evaluate(() => M.raf)); await p.mouse.up(); await idle(1); await p.done()
}
