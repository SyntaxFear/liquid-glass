// throwing the sheet away
const K = require('./K.cjs')
module.exports = async ({ open, wait }) => { for (const slow of [1, 6]) { const h = await open('bank', { touch: true, width: 390, height: 844, notch: true, init: K.init, slow }), p = h.p
  for (const [n, y0, dy, steps, dt] of [['grabber 260 fast', 14, 260, 6, 16], ['title 260 fast', 46, 260, 6, 16], ['grabber 150 fast', 14, 150, 5, 16], ['grabber 400 slow', 14, 400, 30, 16], ['label 260 fast', 82, 260, 6, 16], ['grabber 120 slow (stays)', 14, 120, 40, 20]]) {
    if (!(await h.menus()).length) { await h.tap(h.role('button', 'Transfer')); await wait(1500) } const b = await p.locator('[role=dialog]').last().boundingBox(); await h.log()
    const t = Date.now(); await h.flick({ x: 195, y: b.y + y0 }, 0, dy, steps, dt); const took = Date.now() - t; const at = await p.evaluate(() => { const d = [...document.querySelectorAll('[role=dialog]')].find((e) => e.checkVisibility()); return d && getComputedStyle(d).translate }); await wait(1400)
    console.log(slow, n, took + 'ms', 'let go at', at, '->', (await h.menus()).length ? 'STAYS' : 'gone', (await h.log()).join()) }
  await h.close() } }
