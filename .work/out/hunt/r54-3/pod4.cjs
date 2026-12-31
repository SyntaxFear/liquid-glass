const { focus, pic, wide } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('podcast/App', { nogl: true, width: 390, height: 844, touch: true, theme: 'dark' })
  const c = await p.context().newCDPSession(p), T = async (type, x, y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] })
  const drag = async (x, y, x2, y2, n = 8) => { await T('touchStart', x, y); for (let i = 1; i <= n; i++) { await T('touchMove', x + ((x2 - x) * i) / n, y + ((y2 - y) * i) / n); await settle(p, 16) } }
  const go = async (n) => { await p.getByRole('button', { name: 'Toggle sidebar' }).first().tap(); await settle(p, 700); await p.getByRole('link', { name: n, exact: true }).tap(); await settle(p, 900) }
  await settle(p, 1200); await pic(p, 'p4a'); ok('no wider', (await wide(p)) <= 0)
  const hm = p.getByRole('slider', { name: 'Plays by the hour' }), b = await hm.boundingBox(); await p.touchscreen.tap(b.x + 200, b.y + 60); await settle(p, 900); await pic(p, 'p4b'); console.log(await p.getByRole('dialog').innerText().catch(() => 'no dialog'))
  await p.getByRole('button', { name: 'Plan it' }).tap(); await settle(p, 900)
  const tm = p.getByRole('slider', { name: 'Listeners by country' }); await tm.scrollIntoViewIfNeeded(); const t = await tm.boundingBox(); await p.touchscreen.tap(t.x + 60, t.y + 100); await settle(p, 1100); await pic(p, 'p4c'); await p.touchscreen.tap(195, 100); await settle(p, 900); await pic(p, 'p4d')
  await go('Sound'); await pic(p, 'p4e')
  const s = await p.getByRole('group', { name: 'Voice' }).boundingBox(); await drag(s.x + 150, s.y + 150, s.x + 60, s.y + 60); await pic(p, 'p4f'); await T('touchEnd'); await settle(p, 1200); await pic(p, 'p4g'); console.log(await p.locator('[data-sound]').textContent(), 'scrolled', await p.evaluate(() => scrollY))
  await go('Cover'); await p.getByRole('button', { name: /^Icon/ }).scrollIntoViewIfNeeded(); await p.getByRole('button', { name: /^Icon/ }).tap(); await settle(p, 900); await pic(p, 'p4h'); await p.getByRole('gridcell', { name: /rocket/ }).first().tap(); await settle(p, 700)
  await p.getByRole('button', { name: /^Choose a gradient/ }).tap(); await settle(p, 900); await pic(p, 'p4i')
  const g = await p.getByRole('dialog').getByRole('slider').first().boundingBox(); await drag(g.x + g.width / 2, g.y + g.height / 2, g.x + 100, g.y + g.height / 2); await pic(p, 'p4j'); await T('touchEnd'); await settle(p, 500); await pic(p, 'p4k'); await p.touchscreen.tap(20, 120); await settle(p, 700); await pic(p, 'p4l'); ok('no wider', (await wide(p)) <= 0)
  await go('Keys'); await p.getByRole('button', { name: /^Mark/ }).first().tap(); await settle(p, 400); await pic(p, 'p4m')
  await go('News'); await pic(p, 'p4n')
  await p.done()
}
