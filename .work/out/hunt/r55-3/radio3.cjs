const { focus, pic, wide } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('radio/App', { nogl: true, width: 390, height: 844, touch: true }); const B = (n, o = {}) => p.getByRole('button', { name: n, exact: true, ...o }); const tab = (n) => p.getByRole('tab', { name: n }).tap()
  const c = await p.context().newCDPSession(p); const touch = async (type, x, y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] })
  const swipe = async (x, y, dx, dy) => { await touch('touchStart', x, y); for (let i = 1; i <= 12; i++) { await touch('touchMove', x + dx * i / 12, y + dy * i / 12); await settle(p, 18) } await touch('touchEnd'); await settle(p, 900) }
  await settle(p, 400); await pic(p, 'q3a'); console.log('wide', await wide(p))
  const r = await p.getByRole('listitem').nth(2).boundingBox(); await swipe(r.x + r.width - 80, r.y + 20, -90, 0); await pic(p, 'q3b'); await p.touchscreen.tap(r.x + r.width - 36, r.y + 24); await settle(p, 800); await pic(p, 'q3c'); await B('Undo').tap(); await settle(p, 800)
  const r2 = await p.getByRole('listitem').nth(0).boundingBox(); await swipe(r2.x + r2.width - 40, r2.y + 20, -300, 0); await pic(p, 'q3d'); await B('Undo').tap().catch(() => console.log('no undo')); await settle(p, 800)
  await B('Write one down').tap(); await settle(p, 1200); await pic(p, 'q3e'); const w = await p.getByRole('listbox').nth(1).boundingBox(); await swipe(w.x + w.width / 2, w.y + w.height / 2, 0, -90); await settle(p, 700); console.log(await p.locator('[data-mhz]').textContent()); await p.getByLabel('Call sign').fill('5z4mm'); await pic(p, 'q3f'); await B('Write it down').tap(); await settle(p, 1500); await pic(p, 'q3g')
  await tab('Log'); await settle(p, 700); await pic(p, 'q3h'); console.log('wide', await wide(p)); await p.getByRole('textbox').tap(); await p.keyboard.press('Control+End'); await p.keyboard.type('\n{'); await settle(p, 300); await pic(p, 'q3i'); await B('Send the log').tap(); await settle(p, 900); await pic(p, 'q3j')
  await tab('Map'); await settle(p, 700); await p.getByRole('button', { name: /^Kenji,/ }).tap(); await settle(p, 2600); await pic(p, 'q3k'); await p.getByRole('button', { name: 'Close' }).first().tap(); await settle(p, 500); await pic(p, 'q3l')
  const m = await p.getByRole('application').boundingBox(); await swipe(m.x + 150, m.y + 300, 0, -250); console.log('page scrolled', await p.evaluate(() => scrollY)); await p.getByRole('button', { name: 'Add Birna' }).tap(); await settle(p, 500); await pic(p, 'q3m')
  await tab('Tape'); await settle(p, 700); await p.getByText('Delta Lima One Oscar Kilo, Juliett').tap(); await settle(p, 800); await pic(p, 'q3n')
  await p.done()
}
