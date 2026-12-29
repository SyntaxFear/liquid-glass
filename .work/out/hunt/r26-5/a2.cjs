const K = require('./kit.cjs')
module.exports = async ({ open, ok, browser }) => {
  let p = await open('a2/Shop', { width: 390, height: 780, touch: true, theme: 'dark' }); const c = await p.context().newCDPSession(p)
  const t = (type, x, y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] })
  const b = await p.locator('img').boundingBox(), cx = b.x + b.width / 2, cy = b.y + b.height * .75
  await K.shot(p, 'phone')
  await t('touchStart', cx, cy); await p.waitForTimeout(350); for (let i = 1; i < 8; i++) { await t('touchMove', cx + i * 8, cy - i * 4); await p.waitForTimeout(40) } await p.waitForTimeout(900); await K.shot(p, 'held'); ok('page not scrolled while lens', await p.evaluate(() => scrollY) === 0)
  await t('touchEnd'); await p.waitForTimeout(900); await K.shot(p, 'let go')
  await p.touchscreen.tap(cx - 60, cy - 60); await p.waitForTimeout(900); const pr = () => p.evaluate(() => document.querySelector('button[aria-pressed]')?.getAttribute('aria-pressed')); ok('tap puts it down', await pr() === 'true', await pr()); await K.shot(p, 'tapped')
  await p.touchscreen.tap(cx - 60, cy - 60); await p.waitForTimeout(700); ok('tap takes it away', await pr() === 'false', await pr())
  await t('touchStart', cx, cy); for (let i = 1; i < 12; i++) { await t('touchMove', cx, cy - i * 18); await p.waitForTimeout(16) } await t('touchEnd'); await p.waitForTimeout(600); ok('up scrolls', await p.evaluate(() => scrollY) > 60, String(await p.evaluate(() => scrollY)))
  await p.getByRole('button', { name: 'Thinner yarn' }).tap(); await p.waitForTimeout(1200)
  await p.getByRole('button', { name: 'Legal' }).tap(); await p.waitForTimeout(700); await K.shot(p, 'legal'); await p.getByRole('link', { name: 'Terms of service' }).tap(); ok('link', /#Terms/.test(p.url()), p.url()); await p.goBack(); await p.waitForTimeout(400); ok('still open after back', await p.getByRole('link', { name: 'Terms of service' }).isVisible())
  ok('aud', !(await K.audit(p)).length, (await K.audit(p)).join('|')); await p.done()
  p = await open('a2/Lens', { width: 700 }); await K.shot(p, 'rest'); await p.getByRole('button', { name: 'Other colour' }).click(); await p.waitForTimeout(1200); await K.shot(p, 'other')
  await p.keyboard.press('Shift+Tab'); ok('focus lens', /Magnify/.test(await K.focus(p)), await K.focus(p)); await p.keyboard.press('Enter'); for (let i = 0; i < 6; i++) await p.keyboard.press('Shift+ArrowRight'); await p.waitForTimeout(900); await K.shot(p, 'keys right'); await p.keyboard.press('Escape'); await p.waitForTimeout(900); await K.shot(p, 'escape'); await p.done()
  await K.sheet(browser, 'a2.png', 5, 380)
}
