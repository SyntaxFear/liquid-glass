module.exports = async ({ open, ok, settle }) => {
  const S = 'm/', V = (p, n = 0) => p.locator('input[type=text]').nth(n).inputValue(), car = (p) => p.locator('input[type=text]').first().evaluate((e) => [e.selectionStart, e.selectionEnd].join())
  let p = await open(S + 'Add', { nogl: true })
  for (const [k, z] of [['ab123cd', '94103'], ['xy-987-zz', '']]) {
    await p.getByRole('button', { name: 'Add a car' }).click(); await settle(p, 500)
    ok('empty when opened', (await V(p)) === '' && (await V(p, 1)) === '', await V(p))
    await p.locator('input[type=text]').first().click(); await p.keyboard.type('ab1'); await p.keyboard.press('Enter'); await settle(p, 200)
    ok('says why', (await p.getByText('Like AB-123-CD.').count()) > 0)
    await p.keyboard.press('Control+a'); await p.keyboard.type(k); ok('typed over', (await V(p)).length === 9, await V(p)); await settle(p, 200)
    ok('error gone', !((await p.getByText('Like AB-123-CD.').count()) > 0))
    await p.keyboard.press('Tab'); if (z) await p.keyboard.type(z); await p.keyboard.press('Enter'); await settle(p, 900)
    ok('closed', !(await p.getByRole('dialog').isVisible().catch(() => false)))
  }
  console.log(await p.locator('[data-car]').allTextContents(), JSON.stringify(await p.evaluate(() => window.log))); await p.done()
  p = await open(S + 'Edit', { nogl: true }); ok('loaded', (await V(p)) === '12-3456789', await V(p))
  await p.locator('input[type=text]').first().click(); await p.keyboard.press('End'); await p.keyboard.press('Backspace'); await p.keyboard.press('Backspace'); await p.keyboard.type('00'); ok('changed', (await V(p)) === '12-3456700', await V(p))
  await p.keyboard.press('Control+z'); console.log('undo', await V(p)); await p.keyboard.press('Control+z'); console.log('undo', await V(p))
  await p.click('#b'); await settle(p, 400); ok('other', (await V(p)) === '' && (await V(p, 1)) === '10001-1234', await V(p, 1)); await p.locator('input[type=text]').first().click(); await p.keyboard.type('55'); await p.click('#a'); await settle(p, 400); console.log(await p.textContent('#o'), await V(p))
  await p.locator('input[type=text]').first().dblclick(); console.log('dbl', await car(p)); await p.keyboard.type('9'); console.log(await V(p)); await p.locator('input[type=text]').first().click({ clickCount: 3 }); await p.keyboard.type('77'); ok('triple click and write', (await V(p)) === '77-' || (await V(p)) === '77', await V(p)); await p.done()
  p = await open(S + 'Serials', { nogl: true }); await p.locator('input[type=text]').click(); await p.keyboard.type('123456781111', { delay: 20 }); ok('one after the other', (await p.textContent('#o')) === '1234,5678,1111', await p.textContent('#o')); ok('empty', (await V(p)) === '', await V(p)); await p.keyboard.type('SN-2222'); ok('with SN', (await p.textContent('#o')).endsWith('2222'), await p.textContent('#o') + V); await p.done()
  p = await open(S + 'Land', { nogl: true }); await p.click('#NL'); await p.locator('input[type=text]').click(); await p.keyboard.type('1011 ab'); ok('NL', (await V(p)) === '1011 AB', await V(p)); await p.click('#GB'); await p.locator('input[type=text]').click(); await p.keyboard.type('SW1A'); console.log(await V(p)); await p.keyboard.press('Control+a'); await p.keyboard.type('m1 1ae'); ok('GB', (await V(p)) === 'M1 1AE', await V(p)); await p.keyboard.press('Control+a'); await p.keyboard.type('sw12 1aa'); ok('GB', (await V(p)) === 'SW12 1AA', await V(p)); await p.done()
  p = await open(S + 'Add', { theme: 'dark', width: 390, height: 700, touch: true }); await p.getByRole('button', { name: 'Add a car' }).tap(); await settle(p, 900); await p.locator('input[type=text]').first().tap(); await p.keyboard.type('ab12'); await settle(p, 500); await p.screenshot({ path: __dirname + '/m1.png' }); await p.done()
}
