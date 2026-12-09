const S='/home/user/liquid-glass/.work/out/data/'
module.exports = async ({ open, ok }) => {
  let p = await open('glass-item-basic')
  const row = p.getByRole('button', { name: 'Ana Beridze', exact: true }), li = p.locator('li').first()
  const r = await li.boundingBox(); await p.mouse.move(r.x + 200, r.y + 45); await p.waitForTimeout(250); await p.locator('main').screenshot({ path: S + 's-hover.png' })
  await p.mouse.click(r.x + 200, r.y + 45); ok('pressed anywhere in the row', (await row.getAttribute('aria-pressed')) === 'true')
  ok('no unread mark now', (await p.getByText('Unread', { exact: true }).count()) === 1)
  const more = p.getByRole('button', { name: 'More Ana Beridze' }); await more.click(); await p.waitForTimeout(900)
  ok('menu open', (await p.getByRole('menuitem').count()) === 3); await p.locator('main').screenshot({ path: S + 's-menu.png' })
  await p.keyboard.press('Escape'); await p.waitForTimeout(600); ok('focus back on the dots', await more.evaluate((e) => e === document.activeElement))
  await p.keyboard.press('Enter'); await p.waitForTimeout(500); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter'); await p.waitForTimeout(900)
  ok('deleted, next has the focus', (await p.locator('li').count()) === 3 && (await p.evaluate(() => document.activeElement?.getAttribute('aria-labelledby') !== null && /More/.test(document.activeElement.getAttribute('aria-label') ?? ''))))
  await p.context().close()
  for (const reduced of [false, true]) {
    p = await open('glass-item-basic', { phone: true, reduced }); const c = await p.context().newCDPSession(p), b = await p.locator('li').nth(1).boundingBox(), y = b.y + 26
    const t = (type, x) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] })
    const pull = async (far) => { await t('touchStart', 340); for (let i = 1; i <= 10; i++) { await t('touchMove', 340 - (far * i) / 10); await p.waitForTimeout(30) } await p.waitForTimeout(120); }
    await pull(215); if (!reduced) await p.locator('main').screenshot({ path: S + 's-swipe.png' }); await t('touchEnd'); await p.waitForTimeout(500)
    const tray = p.locator('li').nth(1).getByRole('button', { name: 'Mark as read' }); ok(`tray open (reduced ${reduced})`, await tray.isVisible())
    if (!reduced) await p.locator('main').screenshot({ path: S + 's-tray.png' })
    await tray.tap(); await p.waitForTimeout(500); ok('ran, and closed', (await p.locator('li').count()) === 4 && !(await p.locator('li').nth(1).locator('[inert]').count() === 0))
    await pull(310); if (!reduced) await p.locator('main').screenshot({ path: S + 's-full.png' }); await t('touchEnd'); for (let i = 0; i < 25 && (await p.locator('li').count()) > 3; i++) await p.waitForTimeout(200); ok('drawn all the way: archived', (await p.locator('li').count()) === 3)
    await p.context().close()
  }
  p = await open('glass-item-sizes'); ok('a row that is off is not pressable', (await p.locator('[data-disabled]').first().getAttribute('data-pressable')) === null); await p.context().close()
  p = await open('glass-timeline-row', { width: 700 }); await p.waitForTimeout(1200)
  const scale = () => p.evaluate(() => +[...document.querySelectorAll('span')].find((e) => e.style.scale)?.style.scale.split(' ')[0]); const a = await scale(); await p.getByRole('button', { name: 'Next' }).click(); await p.waitForTimeout(1300); ok('the line goes on', (await scale()) > a, `${a} ${await scale()}`); await p.context().close()
  p = await open('glass-timeline-basic', { theme: 'dark' }); await p.waitForTimeout(1200); ok('holes in the line', (await p.evaluate(() => [...document.querySelectorAll('span')].filter((e) => e.style.maskImage).length)) === 1)
  await p.keyboard.press('Tab'); await p.keyboard.press('ArrowDown'); ok('arrow keys', await p.evaluate(() => document.activeElement.hasAttribute('data-glass-timeline-event'))); await p.locator('main').screenshot({ path: S + 's-time.png' }); await p.context().close()
}
