const D = '/home/user/liquid-glass/.work/out/hunt/r55-6'
module.exports = async (x) => {
  const { open, settle } = x
  const p = await open('lib2/App', { nogl: true, width: 390, height: 844, touch: true, wait: 700 }), c = await p.context().newCDPSession(p)
  const { pic, step, b } = require(D + '/lib.cjs')(x, p, 'ls')
  const swipe = async (x0, y0, x1, y1) => { const t = (type, x, y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] }); await t('touchStart', x0, y0); for (let i = 1; i <= 12; i++) { await t('touchMove', x0 + (x1 - x0) * i / 12, y0 + (y1 - y0) * i / 12); await settle(p, 16) } await t('touchEnd') }
  await step('in', async () => { for (const k of '2580') await p.locator(`[data-glass-key="${k}"]`).tap() }, 1500)
  const h = p.getByRole('slider', { name: /Pages read/ }); await h.evaluate((e) => e.scrollIntoView({ block: 'center', inline: 'nearest' })); await settle(p, 500); await pic(1)
  const r = await h.boundingBox(), y = r.y + 30
  await step('tap a day', () => p.touchscreen.tap(250, y)); await pic(2)
  await step('swipe back in the year', () => swipe(150, y, 330, y + 3), 900); await pic(3)
  await step('tap there', () => p.touchscreen.tap(200, y)); await pic(4)
  await step('swipe page up over it', () => swipe(200, y, 200, y - 150), 800); await pic(5)
  await step('shelf', () => p.getByRole('radio', { name: 'Shelf' }).tap(), 900)
  await step('swipe list', async () => { await swipe(150, 600, 150, 250); await swipe(150, 600, 150, 250) }, 1200); await pic(6)
  await step('take', () => p.getByRole('button', { name: 'Take home' }).nth(6).tap(), 500); await pic(7)
  await step('home', () => p.getByRole('radio', { name: 'My books' }).tap(), 800); await pic(8); await step('back to shelf', () => p.getByRole('radio', { name: 'Shelf' }).tap(), 800); await pic(9)
  await p.done()
}
