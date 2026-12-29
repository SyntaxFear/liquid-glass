const D = __dirname
module.exports = async ({ open, ok }) => {
  let p = await open('glass-cascader-basic', { theme: 'dark' })
  const f = () => p.locator('[data-cascader-field] button').first(), v = async () => (await f().innerText()).replace(/\s+/g, ' ')
  await f().click(); await p.waitForTimeout(1500); await p.screenshot({ path: D + '/c1.png' })
  await p.getByRole('option', { name: 'Asia' }).click(); await p.getByRole('option', { name: 'Japan' }).click(); await p.waitForTimeout(700); await p.screenshot({ path: D + '/c2.png' }); await p.getByRole('option', { name: 'Kyoto' }).click(); await p.waitForTimeout(1200); console.log(await v()); await p.screenshot({ path: D + '/c3.png' })
  await p.context().close()
  p = await open('glass-cascader-folders', { phone: true, nogl: true })
  for (let k = 0; k < 2; k++) { await f().tap(); await p.waitForTimeout(1000); await p.getByRole('option', { name: 'Clients' }).tap(); await p.waitForTimeout(1000); if (!await p.getByRole('listbox').count()) { await f().tap(); await p.waitForTimeout(1200) }
    await p.getByRole('option', { name: 'Harbour Museum' }).tap(); await p.waitForTimeout(1000); await p.screenshot({ path: `${D}/c4${k}.png` }); await p.getByRole('option', { name: 'Photos' }).tap(); await p.waitForTimeout(1000); await p.getByRole('option', { name: 'Rooms' }).tap(); await p.waitForTimeout(700); console.log(await v()); await p.getByRole('button', { name: 'Clear' }).tap(); await p.waitForTimeout(500); console.log(await v()) }
  p = await open('glass-cascader-folders', { nogl: true }); await p.keyboard.press('Tab'); await p.keyboard.press('Enter'); await p.waitForTimeout(1200); await p.keyboard.type('mus'); await p.waitForTimeout(300); await p.screenshot({ path: D + '/c5.png' }); await p.keyboard.press('Enter'); await p.waitForTimeout(500); console.log(await v()); await p.keyboard.press('ArrowDown'); await p.waitForTimeout(900); await p.keyboard.press('ArrowDown'); await p.waitForTimeout(900); await p.screenshot({ path: D + '/c6.png' }); await p.keyboard.press('Escape'); await p.waitForTimeout(500); ok('focus back', await p.evaluate(() => !!document.activeElement.closest('[data-cascader-field]')))
}
