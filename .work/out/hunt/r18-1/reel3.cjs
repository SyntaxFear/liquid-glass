const { finger } = require('./touch.cjs')
module.exports = async ({ open }) => { for (const reduced of [false, true]) { const p = await open('Reels', { at: 'dialog', nogl: true, touch: true, reduced, width: 390, height: 1000, wait: 3000 }), f = await finger(p), S = (n, r) => p.locator('[data-reel=' + r + ']').nth(n)
  const save = async (n) => { await f.tap(p.getByText('Save')); await p.waitForTimeout(150); console.log(reduced ? 'reduced' : 'moving', n, await p.evaluate(() => window.sent)) }
  let [x, y] = await f.mid(S(0, 'hour')); await f.tapAt(x, y + 36); await p.waitForTimeout(250); await save('finger tap hour, 250 ms'); await p.waitForTimeout(800); await save('later')
  ;[x, y] = await f.mid(S(0, 'minute')); await f.drag(x, y, 0, -70); await p.waitForTimeout(1000); await save('flick minute, 1 s'); await p.waitForTimeout(2000); await save('later')
  ;[x, y] = await f.mid(S(0, 'month')); await f.drag(x, y, 0, -100, { rest: 150 }); await p.waitForTimeout(250); await save('held month, 250 ms'); await p.waitForTimeout(1500); await save('later')
  await f.tap(p.getByText('Reset')); await p.waitForTimeout(1500); await save('reset'); await p.context().close() } }
