module.exports = async ({ open, ok, settle }) => {
  const body = (p) => p.locator('body').innerText(), wrong = (p) => p.evaluate(() => [...document.querySelectorAll('[aria-invalid=true]')].map((e) => e.name || e.labels?.[0]?.textContent))
  const p = await open('addr/Two', { nogl: true, width: 1280, height: 1100 })
  await p.getByRole('button', { name: 'Save' }).click(); await settle(p, 400); console.log('wrong', await wrong(p), await p.evaluate(() => document.activeElement.name))
  for (const [l, v] of [['Street address', '12 Market Place'], ['Town or city', 'Bristol'], ['Postcode', 'BS1 5TR']]) await p.getByLabel(l).fill(v)
  await settle(p, 300); ok('no more wrong', !(await wrong(p)).length, JSON.stringify(await wrong(p)))
  await p.getByRole('switch').click(); await settle(p, 500); ok('the bill begins as the delivery', (await p.locator('[name="bill.city"]').inputValue()) === 'Bristol')
  await p.locator('[name="bill.city"]').fill('Atlantis'); await p.getByRole('button', { name: 'Save' }).click(); await settle(p, 800); ok('its own message', /No letter/.test(await body(p)) && (await wrong(p)).join() === 'bill.city', String(await wrong(p)))
  await p.getByRole('switch').click(); await settle(p, 400); await p.getByRole('button', { name: 'Save' }).click(); await settle(p, 900); ok('sent without the bill', (await p.locator('#n').innerText()) === '2' && !('bill.city' in (await p.evaluate(() => window.sent))) && /Saved\./.test(await body(p)), await body(p))
  await p.getByRole('switch').click(); await settle(p, 400); await p.locator('[name="bill.city"]').fill('Bath'); const c = p.getByRole('combobox', { name: 'Country' }).nth(1); await c.click(); await c.fill('united st'); await settle(p, 300); await p.keyboard.press('Enter'); await settle(p, 400)
  ok('another country: its own parts', (await p.getByLabel('State').count()) === 1 && (await p.locator('[name="ship.city"]').inputValue()) === 'Bristol'); await p.getByLabel('State').fill('NY'); await p.getByRole('button', { name: 'Save' }).click(); await settle(p, 800); console.log(JSON.stringify(await p.evaluate(() => window.sent)))
  await p.getByRole('button', { name: 'Reset' }).click(); await settle(p, 500); console.log('reset', JSON.stringify(await p.evaluate(() => [...document.querySelectorAll('input')].map((e) => `${e.name}=${e.value}`))), await wrong(p)); await p.done()
  const r = await open('addr/Read', { nogl: true }); await r.getByRole('button', { name: 'Change' }).click(); await r.getByLabel('City').fill('Minato'); await r.getByRole('button', { name: 'Change' }).click(); ok('kept', (await r.getByLabel('City').inputValue()) === 'Minato'); console.log(await r.getByLabel('Country').count(), await r.locator('fieldset').innerText()); await r.done()
}
