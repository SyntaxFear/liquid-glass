module.exports = async ({ open, ok, settle }) => { for (const s of (process.env.S ?? 'Float FloatClock Quotes Log Chat Type Feed More').split(' ')) {
  const p = await open('dear/' + s, { width: 1000, height: 620, wait: 100 })
  await p.evaluate(() => { window.pics = window.draws = window.long = 0; new PerformanceObserver((l) => { for (const e of l.getEntries()) window.long += e.duration }).observe({ entryTypes: ['longtask'] }); for (const [k, v] of [['texImage2D', 'pics'], ['texSubImage2D', 'pics'], ['drawArrays', 'draws']]) { const f = WebGL2RenderingContext.prototype[k]; WebGL2RenderingContext.prototype[k] = function (...a) { window[v]++; return f.apply(this, a) } } })
  const read = () => p.evaluate(() => { const r = [window.pics, window.draws, Math.round(window.long)]; window.pics = window.draws = window.long = 0; return r })
  await settle(p, 3500); await read(); await settle(p, 1000); const idle = await read()
  await p.evaluate(() => window.act()); await settle(p, 4000); const busy = await read(); await settle(p, 1500); await read(); await settle(p, 1500); const after = await read()
  ok(`${s}`, !idle[0] && !after[0], JSON.stringify({ idle, busy, after })); console.log(s, JSON.stringify({ idle, busy, after })); await p.done() } }
