module.exports = async ({ open, ok, settle }) => { for (const how of ['mouse', 'finger', 'keys']) {
  const T = how === 'finger', p = await open('kb/Kiosk', { nogl: true, touch: T, width: T ? 390 : 900, height: 844 }), go = (l) => T ? l.tap() : l.click(), f = p.getByRole('textbox', { name: 'Name' })
  const key = (k) => p.locator(`[data-glass-key="${k}"]`).first()
  await go(f); await p.keyboard.type('An'); if (how === 'keys') { await p.keyboard.press('Tab'); await p.keyboard.press('Tab'); if (!(await p.evaluate(() => document.activeElement.textContent.includes('Keyboard')))) await p.getByRole('button', { name: 'Keyboard' }).focus(); await p.keyboard.press('Enter') } else await go(p.getByRole('button', { name: 'Keyboard' }))
  await settle(p, 500)
  if (how === 'keys') { await key('n').focus(); await p.keyboard.press('Enter') } else { await go(key('n')); await go(key('a')) }
  await settle(p, 200); const v = await f.inputValue(); ok(`${how}: the keys write in the field that had the focus before they were there`, v === (how === 'keys' ? 'Ann' : 'Anna'), v)
  const was = await f.inputValue(); await go(p.getByRole('button', { name: 'Open' })); await settle(p, 700); const d = p.getByRole('dialog'); await go(d.locator('[data-glass-key="x"]')); await settle(p, 200)
  ok(`${how}: a keyboard in a dialog does not write behind it`, (await f.inputValue()) === was, await f.inputValue()); await p.done() } }
