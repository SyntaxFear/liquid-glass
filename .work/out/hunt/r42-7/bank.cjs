module.exports = async ({ open, ok, settle }) => {
  const foc = (p) => p.evaluate(() => { const e = document.activeElement; return e.ariaLabel || e.dataset.glassKey || e.name || e.textContent.slice(0, 30) || e.tagName })
  const o1 = { nogl: true }, o2 = { nogl: true, touch: true, width: 390, height: 780 }
  for (const o of [o2]) {
    let p = await open('bank/Lock', o); const hit = (l) => (o.touch ? l.tap() : l.click()); const key = (k, r = p) => hit(r.getByRole('button', { name: k, exact: true }))
    for (const k of '1111') await key(k); await settle(p, 900); console.log(await p.evaluate(() => [window.pin, window.lock, window.said.join()]), await foc(p))
    for (const k of '1239') await p.keyboard.press(k); await settle(p, 900); console.log('kb', await p.evaluate(() => [window.pin, window.lock, window.said.join()]), await foc(p))
    await key('Forgot?'); await hit(p.locator('input').first()); await p.keyboard.type('12'); await key('3'); console.log('foc after key', await foc(p)); await key('4'); await settle(p, 800); console.log(await p.evaluate(() => [window.pin, window.lock, window.said.join()])); await p.done()
    p = await open('bank/Send', o)
    const b = (n, r = p) => r.getByRole('button', { name: n })
    await hit(b(/^From/)); await settle(p, 400); await hit(p.locator('[role=grid] >> text=Mar').first()); await settle(p, 500)
    await hit(b(/^To/)); await settle(p, 400); if (o.touch) await p.locator('[role=grid] >> text=Nov').first().tap(); else { await p.keyboard.press('ArrowRight'); await p.keyboard.press('Enter') } await settle(p, 900); console.log(await p.evaluate(() => JSON.stringify(window.bank)), await foc(p), await p.locator('table').innerText())
    await hit(b('Send money')); await settle(p, 900); const d = p.getByRole('dialog').first(); await hit(b('Send', d)); await settle(p, 500); console.log('errors', await d.getByText(/Say to whom|Choose a month\.|Write an/).allInnerTexts(), await foc(p))
    await p.keyboard.type('Ana'); await hit(d.getByRole('button', { name: /For the month/ })); await settle(p, 600); console.log('m foc', await foc(p)); if (o.touch) await p.locator('[role=grid] >> text=Nov').first().tap(); else { await p.keyboard.press('PageDown'); await p.keyboard.press('Enter') } await settle(p, 500); await p.screenshot({ path: `${process.env.DIR}/bank-${o.width ?? 1000}.png` })
    for (const k of ['0', '1', '2', 'Decimal point', '5', '0', '9']) await d.getByRole('button', { name: k, exact: true }).first()[o.touch ? 'tap' : 'click']({ timeout: 3000, force: k === '9' }); await settle(p, 200); console.log(await d.locator('output').innerText()); await p.keyboard.press('Backspace'); await p.keyboard.press('Backspace'); console.log(await d.locator('output').innerText(), await foc(p))
    await hit(b('Send', d)); await settle(p, 1500); console.log(await p.evaluate(() => JSON.stringify(window.bank)), await foc(p), await p.getByRole('dialog').count())
    await hit(b('Send money')); await settle(p, 900); console.log('again', await d.locator('output').innerText(), await d.getByRole('button', { name: /For the month/ }).innerText(), await d.getByText('Write an').count()); await p.keyboard.press('Escape'); console.log('w', await p.evaluate(() => document.documentElement.scrollWidth - innerWidth)); await p.done()
  }
  const p = await open('bank/Beside', o1); await p.locator('input').first().click(); await p.keyboard.type('+49'); await p.getByRole('button', { name: '1', exact: true }).click(); await p.keyboard.type('5'); console.log(await foc(p), await p.evaluate(() => window.t)); await p.getByRole('button', { name: /3/ }).first().focus(); await p.keyboard.press('7'); await p.keyboard.press('Delete'); console.log(await p.evaluate(() => window.t)); await p.screenshot({ path: `${process.env.DIR}/beside.png` }); await p.done()
}
