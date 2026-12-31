const { slow, mode, frames, told, touch } = require('./u.cjs')
module.exports = async ({ open, ok, settle }) => {
  const S = '[role=slider]'
  const lens = (p) => p.evaluate(() => document.querySelectorAll('[data-glass-skip] [data-glass-host]:not([data-ending-style])').length)
  const l = await open('a2/SankeyLazy', { wait: 3500 }); await l.screenshot({ path: __dirname + '/s1.png', clip: { x: 0, y: 0, width: 620, height: 330 } }); ok('lazy: drawn whole', (await l.locator('svg [data-mark]').count()) === 12, await l.locator('svg [data-mark]').count() + ''); await l.done()
  const q = await open('a2/Sankey', { touch: true, width: 390, height: 780, theme: 'dark' }); await slow(q, 4); const b = await q.locator(S).boundingBox()
  await touch(q, Array.from({ length: 12 }, (_, i) => [b.x + 10 + i * 25, b.y + 100 + i * 2])); await settle(q, 900)
  ok('finger: stays where it was let go', (await lens(q)) > 0, await q.locator(S).getAttribute('aria-valuetext')); await q.screenshot({ path: __dirname + '/s2.png', clip: { x: 0, y: 0, width: 390, height: 340 } }); await q.touchscreen.tap(200, 700); await settle(q, 800); ok('finger: a tap beside', (await lens(q)) === 0); await q.done()
}
