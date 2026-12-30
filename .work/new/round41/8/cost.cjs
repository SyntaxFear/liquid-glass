module.exports = async ({ open, ok, settle }) => { for (const s of (process.env.S ?? 'Log LogGradient Shimmer Hover Images Thumbs Styles Ticking Reel').split(' ')) {
  const p = await open('cost/' + s, { width: 1000, height: 620, wait: 100 })
  await p.evaluate(() => { window.pics = window.draws = 0; for (const [k, v] of [['texImage2D', 'pics'], ['texSubImage2D', 'pics'], ['drawArrays', 'draws']]) { const f = WebGL2RenderingContext.prototype[k]; WebGL2RenderingContext.prototype[k] = function (...a) { window[v]++; return f.apply(this, a) } } })
  const read = () => p.evaluate(() => { const r = [window.pics, window.draws]; window.pics = window.draws = 0; return r }), calm = async () => { let sum = [0, 0]; for (let i = 0; i < 20; i++) { await settle(p, 700); const [a, b] = await read(); sum = [sum[0] + a, sum[1] + b]; if (!a && !b && i) break } return sum }
  await calm(); await settle(p, 1000); const idle = await read()
  await p.evaluate(() => window.act()); if (s === 'Hover') { const b = await p.locator('#hov').boundingBox(); await p.mouse.move(b.x + b.width - 3, b.y + b.height - 3); await settle(p, 700); await p.mouse.move(2, 600) }
  await settle(p, 3300); const busy = await read(), after = await calm()
  ok(`${s}: nothing at rest`, !idle[0] && !idle[1], JSON.stringify({ idle, busy, after })); await p.done() } }
