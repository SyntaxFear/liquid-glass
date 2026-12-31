const { J, slow } = require('./lib.js')
// handwriting: twelve short strokes of ~120 ms, 80 ms apart
module.exports = async ({ open, ok, settle }) => { for (const s of (process.env.ONLY ?? 'Transition,Deferred,Late').split(',')) for (const rate of [4]) { const p = await open('a/Dra' + s, { nogl: true }); await slow(p, rate)
  const h = await p.evaluate(() => { const e = [...document.querySelectorAll('[data-glass-drawing] *')].filter((e) => e.clientHeight > 200).at(-1).getBoundingClientRect(); return [e.x, e.y] })
  // time a page takes from a line to its answer
  await p.evaluate(() => { window.log2 = [] ; let was = window.draw; const f = () => { if (window.draw !== was) { was = window.draw; window.log2.push(Math.round(performance.now())) } requestAnimationFrame(f) }; f(); addEventListener('pointerup', () => window.log2.push('up ' + Math.round(performance.now())), true) })
  const a = Date.now(); for (let k = 0; k < 12; k++) { const x = h[0] + 40 + k * 30, y = h[1] + 100; await p.mouse.move(x, y); await p.mouse.down(); for (let i = 1; i <= 5; i++) { await p.mouse.move(x + i * 3, y + i * 10); await settle(p, 12) } await p.mouse.up(); await settle(p, 80) } const t = Date.now() - a
  await settle(p, 1200); const e = await p.evaluate(() => [window.draw?.strokes.length ?? 0, window.drawn, window.log2]); ok(`${s} ${rate}x: 12 short strokes`, e[0] === 12, J(e) + ' in ' + t); await p.done() } }
