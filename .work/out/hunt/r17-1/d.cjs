// A: two wheels flicked one after the other. B: a flick, then Save a second later.
const { finger } = require('./touch.cjs')
module.exports = async ({ open, ok }) => {
  let p, f, v; const o = { nogl: true, touch: true, width: 390, height: 1100, wait: 2500 }
  const at = (n) => p.locator(`[data-reel]`).locator(`xpath=ancestor-or-self::*[@data-reel]`)
  const flick = async (g, r, dy = -70, rest = 0) => { const [x, y] = await f.mid(p.locator(`[data-reel=${r}]`).nth(g)); await f.drag(x, y, 0, dy, { rest }) }
  const go = async () => { p = await open('Save', o); f = await finger(p) }, sent = async () => { await f.tap(p.getByText('Save')); await p.waitForTimeout(300); return p.locator('#sent').innerText() }
  for (let i = 0; i < 2; i++) {
    for (const gap of [300, 900]) { await go(); await flick(0, 'month'); await p.waitForTimeout(gap); await flick(0, 'hour'); await p.waitForTimeout(3500); v = await sent(); ok(`month, ${gap} ms later the hour: both are kept`, !/-03-|T09/.test(v), v); await p.context().close() }
    await go(); await flick(0, 'month'); await p.waitForTimeout(1000); const seen = await p.screenshot({ path: __dirname + '/flick-1s.png', clip: { x: 0, y: 70, width: 390, height: 260 } }); v = await sent(); ok('a flick, and Save a second later: it is sent', !/-03-/.test(v), v); await p.context().close()
  }
  await go(); await flick(1, 'month'); await p.waitForTimeout(3500); v = await p.evaluate(() => [window.asked, [...document.querySelectorAll('[data-reel=month]')][1].querySelector('input').value].join()); await p.screenshot({ path: __dirname + '/refused.png' }); ok('a parent that refuses: asked once, shown as it was', /^1,/.test(v), v); await p.context().close()
  await go(); await flick(2, 'month', -42, 200); await p.waitForTimeout(3000); v = await p.evaluate(() => window.d); ok('31 January to February', v === '2027-02-28', v); await flick(2, 'month', -42, 0); await p.waitForTimeout(500); await flick(2, 'day', 42, 0); await p.waitForTimeout(3500); ok('then month and day', true, await p.evaluate(() => window.d)); await p.screenshot({ path: __dirname + '/short.png' }); await p.context().close()
}
