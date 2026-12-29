const O = '/home/user/liquid-glass/.work/out/hunt/r26-7/'
module.exports = async ({ open, ok, settle }) => {
  let p = await open('sk/Energy', { height: 900 })
  await p.screenshot({ path: O + 'sk-1.png' })
  const s = p.locator('[role=slider]').first(); const b = await s.boundingBox()
  // point at the Grid bar's middle
  await p.mouse.move(b.x + b.width * 0.68, b.y + b.height * 0.4); await settle(p, 900)
  await p.screenshot({ path: O + 'sk-2.png' }); console.log('read', await p.textContent('#read'))
  await p.getByRole('radio', { name: '2025' }).or(p.getByRole('tab', { name: '2025' })).first().click(); await settle(p, 1500)
  console.log('after year', await p.textContent('#read')); await p.screenshot({ path: O + 'sk-3.png' })
  await s.focus(); const said = []; for (let i = 0; i < 14; i++) { await p.keyboard.press('ArrowRight'); await settle(p, 60); said.push(await s.getAttribute('aria-valuetext')) } console.log(said.join(' | '))
  await settle(p, 500); await p.screenshot({ path: O + 'sk-4.png' }); await p.keyboard.press('Escape'); await settle(p, 300); console.log('esc', await p.textContent('#read'))
  await p.done()
  p = await open('sk/Energy', { width: 390, height: 844, touch: true, theme: 'dark' })
  const t = p.locator('[role=slider]').first(); const c = await t.boundingBox()
  await p.touchscreen.tap(c.x + c.width * 0.5, c.y + c.height * 0.3); await settle(p, 1000); await p.screenshot({ path: O + 'sk-5.png', fullPage: true }); console.log('tap', await p.textContent('#read'))
  await p.done()
  p = await open('sk/Usage', { height: 1700, nogl: true, wait: 1500 }); await p.screenshot({ path: O + 'sk-6.png' }); await p.done()
}
