const { focus, pic, wide } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('yard/App', { nogl: true, width: 390, height: 844, touch: true }); const B = (n, o = {}) => p.getByRole('button', { name: n, exact: true, ...o })
  const c = await p.context().newCDPSession(p); const touch = async (type, x, y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] })
  const swipe = async (x, y, dx, dy, hold = 0) => { await touch('touchStart', x, y); await settle(p, hold); for (let i = 1; i <= 10; i++) { await touch('touchMove', x + dx * i / 10, y + dy * i / 10); await settle(p, 20) } await touch('touchEnd'); await settle(p, 900) }
  const go = async (n) => { await p.getByRole('button', { name: /sidebar/i }).first().tap(); await settle(p, 700); await pic(p, 'y4menu'); await B(n).tap(); await settle(p, 900) }
  await pic(p, 'y4a'); console.log('wide', await wide(p)); const T = () => p.locator('[data-float]').textContent()
  const g = await p.getByRole('slider', { name: /winter/ }).boundingBox(); console.log(g)
  await swipe(135, 300, 62, 0, 700); console.log(await T()); await pic(p, 'y4b')
  await go('Costs'); await pic(p, 'y4c'); await p.getByText('Skua', { exact: true }).tap(); await settle(p, 1200); await p.getByText('Skua', { exact: true }).tap(); await settle(p, 1200); await p.getByRole('checkbox').last().tap(); await settle(p, 400); await pic(p, 'y4d'); await B('Write the bill').tap(); await settle(p, 900); await pic(p, 'y4e'); await B('Send it').tap(); await settle(p, 800)
  await go('Who asked'); await p.touchscreen.tap(200, 200); await settle(p, 700); await pic(p, 'y4f'); console.log(await p.locator('[data-step]').textContent())
  await go('Berths'); await pic(p, 'y4berths'); const m = await p.getByRole('group', { name: 'Berths' }).or(p.getByRole('region', { name: 'Berths' })).or(p.getByRole('application', { name: 'Berths' })).first().boundingBox(); console.log(m); await swipe(m.x + 180, m.y + 200, -100, 10); await pic(p, 'y4g'); await p.getByRole('button', { name: 'All boats' }).tap(); await settle(p, 1400); await p.getByRole('button', { name: /^Petrel/ }).tap(); await settle(p, 900); await pic(p, 'y4h'); await swipe(m.x + 180, m.y + 100, 0, -90); console.log('scroll', await p.evaluate(() => scrollY))
  await p.getByRole('button', { name: /^Crane at/ }).tap(); await settle(p, 1300); const b = await p.getByRole('listbox').nth(0).boundingBox(); await swipe(b.x + b.width / 2, b.y + b.height / 2, 0, -70); await settle(p, 600); await pic(p, 'y4i'); await B('Set it').tap(); await settle(p, 800); console.log('lift', await p.locator('[data-lift]').textContent()); await pic(p, 'y4j')
  await p.getByRole('button', { name: /sidebar/i }).first().tap(); await settle(p, 600); await p.getByRole('button', { name: /^Account/ }).tap(); await settle(p, 600); await pic(p, 'y4k'); await p.getByRole('menuitem', { name: 'Set the crane' }).tap(); await settle(p, 1400); await pic(p, 'y4l')
  await p.done()
}
