module.exports = async ({ open, ok, settle }) => {
  const D = __dirname, W = (p, f, a) => p.evaluate(f, a)
  const wide = (p) => W(p, () => document.documentElement.scrollWidth - innerWidth)
  const only = process.env.ONLY
  const files = async (p) => p.route(/files\//, async (r) => { await new Promise((x) => setTimeout(x, 500)); r.fulfill({ status: 200, headers: { 'content-type': 'application/pdf', ...(r.request().url().includes('pdf') ? { 'content-disposition': 'attachment; filename="Invoice HH-20417.pdf"' } : {}) }, body: 'x'.repeat(5000) }) })
  if (!only || only === 'shop') for (const o of [{ theme: 'light', width: 1100, height: 1300, tag: 'desk' }, { theme: 'dark', width: 390, height: 844, touch: true, tag: 'phone' }]) {
    const p = await open('pay/Shop', o); await files(p)
    const press = (l) => (o.touch ? l.tap() : l.click())
    await press(p.getByRole('button', { name: /^Pay/ })); await settle(p, 500); await p.screenshot({ path: `${D}/shop1-${o.tag}.png` })
    ok('empty: email has focus', await W(p, () => document.activeElement.type === 'email'))
    await p.keyboard.type('a@b.co'); await press(p.getByLabel(/^Card/).first()); await p.keyboard.type('4242424242424242', { delay: 15 }); await p.keyboard.type('1228', { delay: 15 }); await p.keyboard.type('123', { delay: 15 })
    ok('card whole', (await W(p, () => window.card))?.cvc === '123', JSON.stringify(await W(p, () => window.card)))
    await p.keyboard.press('Enter'); await settle(p, 1100); await p.screenshot({ path: `${D}/shop2-${o.tag}.png` })
    ok('sent nothing of the card', !/4242/.test(await W(p, () => window.sent)), await W(p, () => window.sent))
    ok('bank said no is seen', await p.getByText('Your bank said no', { exact: false }).first().isVisible())
    ok('focus', true, await W(p, () => document.activeElement.outerHTML.slice(0, 160)))
    // another card, as a person: clicks the number, selects all, types
    await press(p.getByRole('textbox', { name: 'Card' }).or(p.getByRole('textbox', { name: 'Card number' })).first()); await p.keyboard.press('Control+a'); await p.keyboard.type('5555555555554444', { delay: 15 }); await settle(p, 100)
    ok('after another number', true, JSON.stringify([await W(p, () => window.card), await W(p, () => [...document.querySelectorAll('input')].map((i) => i.value))]))
    await press(p.getByRole('button', { name: /^Pay/ })); await settle(p, 1500); await p.screenshot({ path: `${D}/shop3-${o.tag}.png`, fullPage: true })
    ok('paid', await p.getByText('Paid. See you').isVisible()); ok('no wider', (await wide(p)) <= 0, String(await wide(p)))
    if (await p.getByText('Paid. See you').isVisible()) {
      const dl = p.waitForEvent('download'); await press(p.getByRole('button', { name: 'Download the invoice' })); const f = await dl; ok('name of the server', f.suggestedFilename() === 'Invoice HH-20417.pdf', f.suggestedFilename())
      const d2 = p.waitForEvent('download'); await press(p.getByRole('button', { name: 'All tickets' })); ok('own name', (await d2).suggestedFilename() === 'Tickets.zip'); await settle(p, 500)
      await W(p, () => window.gate('used')); await settle(p, 500); ok('used', await p.getByText('Used', { exact: true }).first().isVisible()); await W(p, () => scrollTo(0, 0)); await p.screenshot({ path: `${D}/shop4-${o.tag}.png` })
    }
    await p.done()
  }
  if (!only || only === 'orders') for (const o of [{ width: 1000, height: 1100, tag: 'desk' }, { width: 390, height: 1500, touch: true, theme: 'dark', tag: 'phone' }]) {
    const p = await open('pay/Orders', o); await p.screenshot({ path: `${D}/ord1-${o.tag}.png`, fullPage: true }); await p.getByText('Receipts', { exact: true }).first().click(); await settle(p, 500); await p.getByRole('button', { name: 'Order 20417' }).click(); await settle(p, 900); await p.screenshot({ path: `${D}/ord2-${o.tag}.png`, fullPage: true })
    await p.getByRole('button', { name: 'Last receipt' }).click(); await settle(p, 1000); await p.screenshot({ path: `${D}/ord3-${o.tag}.png` }); ok('no wider', (await wide(p)) <= 0); await p.done()
  }
  if (!only || only === 'run') {
    const p = await open('pay/Run', { width: 900, height: 1000, nogl: !!process.env.NOGL }); await p.screenshot({ path: `${D}/run0.png` }); console.log((await W(p, () => document.body.innerText)).slice(0, 300)); const t = () => p.getByRole('timer').first().innerText()
    await p.getByRole('button', { name: 'Start' }).first().click(); for (let i = 0; i < 3; i++) { await settle(p, 400 + i * 200); await p.getByRole('button', { name: 'Lap' }).click() } await settle(p, 500); await p.getByRole('button', { name: 'Stop' }).click(); await settle(p, 400); const at = await t(); await p.screenshot({ path: `${D}/run1.png` })
    await p.reload(); await settle(p, 900); ok('after a reload the time and the laps are there', (await t()) === at && (await p.getByRole('listitem').count()) === 4, `${at} ${await t()} ${await p.getByRole('listitem').count()}`)
    await p.getByRole('button', { name: 'Start' }).first().click(); await settle(p, 300); await p.getByRole('button', { name: 'Lap' }).click(); await settle(p, 200); await p.getByRole('button', { name: 'Stop' }).click(); await p.getByRole('button', { name: 'Reset' }).first().click(); await settle(p, 500); ok('reset', (await t()) === '00:00.00' && (await p.getByText('0 laps').count()) === 1, await t())
    await p.reload(); await settle(p, 900); ok('after Reset and a reload it stands at nothing', (await t()) === '00:00.00', await t())
    const task = p.locator('#task'); await task.getByRole('button', { name: 'Start' }).click(); await settle(p, 1700); await p.screenshot({ path: `${D}/run2.png` }); ok('over the hour', /1:00:0/.test(await task.getByRole('timer').innerText()), await task.getByRole('timer').innerText()); await p.done()
    const q = await open('pay/Tasks', { nogl: true, width: 390, touch: true }); await q.locator('#Draw').getByRole('button', { name: 'Start' }).tap(); await settle(q, 1200); await q.locator('#Write').getByRole('button', { name: 'Start' }).tap(); await settle(q, 1300); ok('one stands, the other runs', (await q.locator('#Draw').getByRole('button', { name: 'Start' }).count()) === 1 && (await q.locator('#Write').getByRole('button', { name: 'Stop' }).count()) === 1); ok('no wider', (await wide(q)) <= 0, String(await wide(q))); await q.screenshot({ path: `${D}/tasks.png` }); await q.done()
  }
}
