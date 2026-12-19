module.exports = async ({ open, ok }) => {
  const L = (p) => p.evaluate(() => { const l = window.log; window.log = []; return JSON.stringify(l) })
  let p = await open('scene-form', { nogl: true, height: 1500 })
  const sent = async () => { await p.getByText('Go', { exact: true }).click(); await p.waitForTimeout(100); return p.locator('output').last().textContent() }
  console.log('first', await sent())
  // select
  await p.locator('[role=combobox]').first().click(); await p.waitForTimeout(400)
  console.log('opts', await p.locator('[role=option]').allTextContents(), 'focus', await p.evaluate(() => document.activeElement.outerHTML.slice(0, 120)))
  await p.keyboard.type('quark'); await p.waitForTimeout(200); console.log('quark', await p.locator('[role=option]').allTextContents())
  await p.keyboard.press('Control+a'); await p.keyboard.type('gam'); await p.waitForTimeout(200); await p.keyboard.press('Enter'); await p.waitForTimeout(300); console.log('disabled enter', await L(p))
  await p.keyboard.press('Escape'); await p.waitForTimeout(400); console.log('focus after esc', await p.evaluate(() => document.activeElement.getAttribute('data-slot')))
  // combobox
  const com = p.getByRole('combobox', { name: 'Com' })
  await com.click(); await p.waitForTimeout(300); console.log('com rows', await p.locator('[role=option]').allTextContents())
  await p.keyboard.type('ga'); await p.waitForTimeout(200); console.log('com ga', await p.locator('[role=option]').allTextContents(), await com.inputValue())
  await p.keyboard.press('Escape'); await p.waitForTimeout(300); console.log('com esc', await com.inputValue(), await L(p))
  await p.keyboard.press('Escape'); await p.waitForTimeout(300); console.log('com esc closed', await com.inputValue(), await L(p))
  await com.fill(''); await p.keyboard.type('delta'); await p.keyboard.press('Tab'); await p.waitForTimeout(300); console.log('com left', await com.inputValue(), await L(p))
  await com.click(); await p.keyboard.type('zzz'); await p.keyboard.press('Tab'); await p.waitForTimeout(300); console.log('com zzz', await com.inputValue(), await L(p))
  await com.click(); await p.keyboard.press('Control+a'); await p.keyboard.press('Delete'); await p.keyboard.press('Tab'); await p.waitForTimeout(300); console.log('com emptied by hand', JSON.stringify(await com.inputValue()), await L(p))
  // multi
  const mul = p.getByRole('combobox', { name: 'Mul' }); await mul.focus(); await p.keyboard.press('Backspace'); await p.waitForTimeout(100); console.log('mul 1', await L(p)); await p.keyboard.press('Backspace'); await p.waitForTimeout(300); console.log('mul 2', await L(p))
  await p.keyboard.press('ArrowLeft'); await p.keyboard.press('Delete'); await p.waitForTimeout(300); console.log('mul left+del', await L(p))
  // slider keys
  const sli = p.getByRole('slider', { name: 'Sli' }); await sli.focus(); await p.keyboard.press('PageUp'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('Shift+ArrowRight'); console.log('sli', await L(p)); await p.keyboard.press('End'); await p.keyboard.press('Home'); console.log('sli', await L(p))
  const kno = p.getByRole('slider', { name: 'Kno' }); await kno.focus(); await p.keyboard.press('ArrowUp'); await p.keyboard.press('Shift+ArrowUp'); await p.waitForTimeout(300); console.log('kno', await L(p))
  const nat = p.locator('select[name=nat]'); await nat.focus(); await p.keyboard.type('g'); await p.waitForTimeout(100); console.log('nat', await L(p))
  // rating
  await p.getByRole('radio', { name: '4 of 5' }).focus(); await p.keyboard.press('Space'); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(100); console.log('rat', await L(p)); await p.keyboard.press('Space'); await p.waitForTimeout(100); console.log('rat space', await L(p))
  console.log('sent', await sent()); await p.getByText('Re', { exact: true }).click(); await p.waitForTimeout(300); console.log('reset log', await L(p)); console.log('sent after reset', await sent())
  await p.close()
  // knob drag, step 10 mark 25
  p = await open('scene-form', { nogl: true, height: 1500 })
  const box = await p.locator('[data-slot=slider-track]').nth(1).boundingBox(); const [x, y] = [box.x + box.width / 2, box.y + box.height / 2]
  await p.mouse.move(x, y); await p.mouse.down(); for (let i = 1; i <= 10; i++) { await p.mouse.move(x, y + i); } console.log('knob drag down 10px', await L(p)); await p.mouse.up(); console.log(await L(p))
  await p.close()
}
