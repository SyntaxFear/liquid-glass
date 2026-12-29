const D=__dirname
module.exports = async ({ open, ok, settle }) => {
  const foc = (p) => p.evaluate(() => { const a = document.activeElement; return a === document.body ? 'BODY' : `${a.tagName} ${(a.getAttribute('aria-label') || a.name || a.textContent).slice(0, 40)}` })
  let p = await open('shop2/Shop', { width: 390, height: 780, touch: true, theme: 'dark', wait: 2500 })
  await p.screenshot({ path: D + '/p1.png', fullPage: true })
  console.log('wide', await p.evaluate(() => document.documentElement.scrollWidth))
  await p.tap('[role=article]:has-text("Oak chair") button:has-text("Add")'); await settle(p, 900)
  await p.touchscreen.tap(100, 420); await settle(p, 1200); console.log('dialog', !!(await p.$('[role=dialog]')))
  if (!(await p.$('[role=dialog]'))) { await p.locator('a', { hasText: 'Oak chair' }).evaluate((e) => e.click()); await settle(p, 1200) }
  const c = await p.context().newCDPSession(p), t = (type, x, y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] })
  const fr = await p.locator('[role=dialog] img[alt="An oak chair"]').first().boundingBox(); const X = fr.x + fr.width / 2, Y = fr.y + fr.height / 2
  await t('touchStart', X, Y); for (let i = 1; i < 8; i++) await t('touchMove', X - i * 12, Y); await t('touchEnd'); await settle(p, 1500)
  console.log('turned', await p.getAttribute('[role=dialog] [role=slider]', 'aria-valuetext')); await p.screenshot({ path: D + '/p2.png' })
  await p.tap('[role=dialog] button:has-text("Add")'); await settle(p, 1500); await p.screenshot({ path: D + '/p3.png' })
  await p.tap('#cart'); await settle(p, 1300); const m = p.locator('[role=dialog] [role=combobox]').first(); await m.tap(); await settle(p, 900); await p.screenshot({ path: D + '/p4.png' })
  await p.keyboard.type('fra'); await settle(p, 500); await p.screenshot({ path: D + '/p5.png' }); await p.tap('[role=option] >> nth=0'); await settle(p, 800); console.log(await m.inputValue(), await foc(p))
  await p.done()
  // keys alone
  p = await open('shop2/Shop', { width: 1280, height: 860, nogl: true })
  const k = async (...a) => { for (const x of a) { await p.keyboard.press(x); await settle(p, 40) } }
  const seq = []; for (let i = 0; i < 24; i++) { await k('Tab'); seq.push(await foc(p)) } console.log(seq.join(' | '))
  await p.focus('[aria-label^="Account"]'); await k('Enter'); await settle(p, 500); await k('ArrowDown', 'ArrowDown', 'ArrowDown'); console.log('menu', await foc(p)); await k('Enter'); await settle(p, 1000); console.log('after', await foc(p)); await k('Tab'); console.log(await foc(p)); await k('Tab'); console.log(await foc(p))
  await k('ArrowDown'); await settle(p, 500); await k('ArrowDown', 'Escape'); await settle(p, 500); ok('Escape in list keeps sheet', await p.$('[role=dialog] #pay')); console.log(await foc(p))
  for (let i = 0; i < 6; i++) { await k('Tab'); console.log('  ', await foc(p)) }
  await k('Escape'); await settle(p, 800); console.log('closed', await foc(p))
  await p.focus('a:has-text("Oak chair")'); await k('Enter'); await settle(p, 900); console.log('dlg', await foc(p)); for (let i = 0; i < 5; i++) { await k('Tab'); console.log('  ', await foc(p)) }
  await p.focus('[role=dialog] [role=slider]'); await k('ArrowRight', 'ArrowRight', 'PageDown'); await settle(p, 900); console.log(await p.getAttribute('[role=dialog] [role=slider]', 'aria-valuetext')); await k('Home'); await settle(p, 900); console.log(await p.getAttribute('[role=dialog] [role=slider]', 'aria-valuetext')); await p.done()
}
