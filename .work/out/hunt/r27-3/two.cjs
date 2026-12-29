const S = __dirname
module.exports = async ({ open, ok, settle }) => {
  const focus = (p) => p.evaluate(() => { const a = document.activeElement; return a === document.body ? 'BODY' : `${a.tagName} ${a.getAttribute('aria-label') || a.textContent.slice(0, 40)}` })
  let p = await open('two/Clocks', { width: 600, theme: 'dark' }); await p.screenshot({ path: S + '/a.png' }); await p.done()
  p = await open('two/Welcome', { width: 400, theme: 'dark' }); await p.screenshot({ path: S + '/b.png' }); await p.done()
  p = await open('two/Columns', { nogl: true })
  const L = (s) => p.locator(`[data-transfer=${s}]`), v = () => p.textContent('#v')
  // mouse: tick by clicks, shift range as in Listbox
  await L('from').getByRole('option', { name: 'City' }).click(); await L('from').getByRole('option', { name: 'Tax' }).click({ modifiers: ['Shift'] }); console.log('shift', await L('from').innerText())
  await p.getByRole('button', { name: 'Add' }).click(); console.log(await v(), await focus(p))
  await L('to').getByRole('option', { name: 'Tax' }).dblclick(); console.log('dbl', await v())
  await L('from').locator('input[type=text],input:not([type])').first().fill('o'); await settle(p, 200); console.log(await L('from').innerText()); await L('from').locator('input[type=checkbox]').click(); await p.getByRole('button', { name: 'Add' }).click(); console.log(await v()); await settle(p, 300); await p.screenshot({ path: S + '/c.png' })
  await p.keyboard.press('Tab'); console.log('tab', await focus(p)); 
  await L('from').locator('input:not([type=checkbox])').first().focus(); await p.keyboard.press('Escape'); await settle(p, 200); console.log('esc', await L('from').locator('input:not([type=checkbox])').first().inputValue())
  await p.keyboard.press('Tab'); console.log(await focus(p)); await p.keyboard.press('Tab'); console.log(await focus(p)); await p.keyboard.press('Space'); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Space'); await p.keyboard.press('Enter'); await settle(p, 200); console.log('keys', await L('from').innerText(), 'saved', await p.textContent('#saved')); await p.keyboard.press('Control+a'); console.log('ctrl a', (await L('from').innerText()).split('\n').slice(0, 2))
  await p.getByRole('button', { name: 'Save' }).click(); console.log('saved', await p.textContent('#saved')); await p.done()
  p = await open('two/InDialog', { width: 390, height: 700, touch: true, nogl: true }); await p.tap('text=Columns'); await settle(p, 700); await L; await p.locator('[data-transfer=from] [role=option]').nth(1).tap(); await p.getByRole('button', { name: 'Add' }).tap(); await settle(p, 600); await p.screenshot({ path: S + '/d.png' }); await p.done()
  p = await open('two/Beside', { theme: 'light', height: 1000 }); await p.locator('[data-transfer=from] [role=option]').nth(1).click(); await p.locator('[aria-label=L] [role=option], [role=listbox][aria-label=L] [role=option]').nth(1).click(); await settle(p, 500); await p.screenshot({ path: S + '/e.png' }); await p.done()
}
