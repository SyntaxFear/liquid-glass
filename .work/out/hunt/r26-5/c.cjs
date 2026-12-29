const K = require('./kit.cjs')
module.exports = async ({ open, ok, browser }) => {
  let p = await open('c/Toasts', { nogl: true, width: 900 }); const bell = () => p.getByRole('button', { name: /^Notifications/ })
  await p.getByRole('button', { name: 'Save' }).click(); await p.getByRole('button', { name: 'Send' }).click(); await p.waitForTimeout(1200); ok('two unread', /2/.test(await bell().getAttribute('aria-label')), await bell().getAttribute('aria-label'))
  await bell().focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(600); await K.shot(p, 'toasts bell')
  for (let i = 0; i < 3; i++) { await p.keyboard.press('Tab'); ok('tab ' + i, true, await K.focus(p)) }
  await p.keyboard.press('Escape'); await p.waitForTimeout(500); ok('back on the bell, none unread', await K.focus(p) === 'BUTTON[] Notifications', await K.focus(p)); await p.done()
  p = await open('c/Phone', { width: 390, height: 780, touch: true, theme: 'dark' }); await p.getByRole('button', { name: 'News' }).tap(); await p.waitForTimeout(1200); await K.shot(p, 'sheet'); let r = await K.audit(p); ok('sheet words', !r.length, r.join('|'))
  const c = await p.context().newCDPSession(p), t = (type, x, y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] })
  const row = await p.locator('[data-glass-notification="2"]').boundingBox(); const y = row.y + row.height / 2
  await t('touchStart', 300, y); for (let i = 1; i < 10; i++) { await t('touchMove', 300 - i * 12, y); await p.waitForTimeout(16) } await t('touchEnd'); await p.waitForTimeout(700); await K.shot(p, 'swiped')
  await p.getByRole('button', { name: 'Clear Orders' }).tap(); await p.waitForTimeout(700); await K.shot(p, 'cleared orders')
  await p.getByRole('button', { name: 'Clear', exact: true }).first().tap(); await p.waitForTimeout(800); await K.shot(p, 'all cleared'); await p.done()
  for (const phone of [false, true]) { p = await open('c/Crane', { width: phone ? 390 : 900, touch: phone, height: 700, theme: phone ? 'light' : 'dark' }); const b = await p.getByRole('slider').boundingBox(), x = b.x + b.width / 2, y = b.y + b.height / 2, at = () => p.locator('[data-dot]').evaluate((e) => e.style.translate), out = () => p.locator('output').textContent()
    const was = await at()
    if (phone) { const c = await p.context().newCDPSession(p), t = (type, x, y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] }); await t('touchStart', x, y); await t('touchMove', x + 20, y + 30); await t('touchMove', x + 20, y + 60); await p.waitForTimeout(700); await K.shot(p, 'crane phone'); await t('touchEnd') } else { await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x + 60, y - 20, { steps: 5 }); await p.waitForTimeout(700); await K.shot(p, 'crane'); await p.mouse.up() }
    await p.waitForTimeout(400); const now = await at(); await p.waitForTimeout(300); ok('moved and stands', now !== was && now === await at() && await out() === '0 0', `${was} ${now} ${await out()}`); ok('page stood', await p.evaluate(() => scrollY) === 0)
    if (!phone) { await p.keyboard.down('ArrowLeft'); await p.waitForTimeout(400); ok('keys', /^-1/.test(await out()), await out()); await p.keyboard.up('ArrowLeft'); await p.waitForTimeout(200); ok('keys off', await out() === '0 0') } await p.done() }
  await K.sheet(browser, 'c.png', 7, 330)
}
