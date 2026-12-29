const O = '/home/user/liquid-glass/.work/out/hunt/r26-7/'
module.exports = async ({ open, ok, settle }) => {
  let p = await open('hm/Habit', { height: 1050, nogl: true })
  const s = (n) => p.locator('[role=slider]').nth(n); const t = (i) => p.textContent(i)
  await s(0).hover({ position: { x: 400, y: 40 } }); await settle(p, 500); console.log('hover', await t('#day'), await s(0).getAttribute('aria-valuetext')); await p.screenshot({ path: O + 'a1.png' })
  await p.click('text=Log today'); await settle(p, 500)
  await s(0).focus(); for (const k of ['End', 'ArrowDown', 'ArrowUp', 'ArrowLeft', 'Home']) { await p.keyboard.press(k); await settle(p, 100); console.log(k, await s(0).getAttribute('aria-valuetext')) }
  await p.keyboard.press('Escape'); await p.keyboard.press('Tab'); console.log('focus', await p.evaluate(() => document.activeElement.textContent))
  await s(1).hover({ position: { x: 300, y: 60 } }); await settle(p, 500); console.log(await t('#cell'), await s(1).getAttribute('aria-valuetext')); await p.getByRole('radio',{name:'June'}).or(p.getByRole('tab',{name:'June'})).first().click(); await settle(p, 500); await p.screenshot({ path: O + 'a2.png' })
  await s(2).hover({ position: { x: 500, y: 20 } }); await settle(p, 500); await p.screenshot({ path: O + 'a3.png' })
  await p.click('text=In a dialog'); await settle(p, 700); await p.screenshot({ path: O + 'a4.png' }); await p.done()
  p = await open('hm/Habit', { width: 390, height: 1050, touch: true, theme: 'dark' }); const b = await s(0).boundingBox(); await p.touchscreen.tap(250, b.y + 30); await settle(p, 1000); await p.screenshot({ path: O + 'a5.png' }); await p.done()
  p = await open('hm/Usage', { width: 390, height: 1100, touch: true, nogl: true, lang: 'de' }); await p.screenshot({ path: O + 'a6.png' }); await p.done()
}
