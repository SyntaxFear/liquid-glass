const { act, clip, J } = require('./lib.cjs')
const shot = (p, n) => p.screenshot({ path: __dirname + '/' + n + '.png' })
module.exports = async ({ open, ok, settle }) => {
  const step = (process.env.STEP || 'mouse').split(',')
  for (const S of step) {
    const touch = S === 'touch', keys = S === 'keys'
    const p = await open('bank/App', { nogl: true, touch, ...(touch ? { width: 390, height: 844 } : { width: 1280, height: 800 }) })
    await clip(p)
    const b = (name, o = {}) => p.getByRole(o.role || 'button', { name, exact: o.exact ?? true })
    const hit = async (l) => { if (keys) { await l.focus(); await p.keyboard.press('Enter') } else if (touch) await l.tap(); else await l.click() }
    await hit(b('Continue with a passkey')); await settle(p, 200)
    await b('Continue with email').click({ timeout: 800 }).catch(() => {})
    await settle(p, 900); ok(S + ' error said', (await p.getByRole('alert').allInnerTexts()).join().includes('did not work'), J(await p.getByRole('alert').allInnerTexts()) + await act(p))
    await hit(b('Continue with email')); await settle(p, 1200)
    console.log('focus at pin:', await act(p))
    for (const d of '1111') await hit(b(d)); await settle(p, 200); console.log('focus busy', await act(p)); await settle(p, 900)
    ok(S + ' wrong said', await p.getByText('Not that one').isVisible()); console.log('focus after wrong', await act(p)); await shot(p, S + '1')
    for (const d of '2580') await hit(b(d)); await settle(p, 1300)
    console.log('focus in app', await act(p))
    // icon picker
    await hit(p.getByRole('button', { name: /^Icon of Home/ })); await settle(p, 700); await shot(p, S + '2')
    if (keys) { await p.keyboard.type('boat'); await settle(p, 200); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter') } else await hit(p.locator('[role=gridcell], [role=option]').filter({ has: p.locator('svg') }).nth(5)).catch(async (e) => console.log('icon', e.message.slice(0, 200)))
    await settle(p, 700); console.log('picked', await p.getByRole('button', { name: /^Icon of Home/ }).getAttribute('aria-label'), await act(p))
    // new pot
    await hit(b('New pot')); await settle(p, 800); await hit(b('Make it')); await settle(p, 500); await shot(p, S + '3'); console.log('focus empty form', await act(p), await p.locator('[role=dialog]').innerText())
    await hit(p.getByRole('dialog').getByRole('button', { name: /Icon/ })); await settle(p, 800); await shot(p, S + '4')
    await hit(p.locator('[role=gridcell]').nth(3)).catch((e) => console.log(e.message.slice(0, 200))); await settle(p, 600)
    await p.getByRole('textbox', { name: 'Name' }).fill('Car'); await hit(b('Make it')); await settle(p, 1300); console.log('refused:', (await p.locator('[role=dialog]').innerText()).replace(/\n/g, '|'), await act(p))
    await p.getByRole('textbox', { name: 'Name' }).fill('Bike'); await hit(b('Make it')); await settle(p, 1500); console.log('made:', J(await p.evaluate(() => window.sent)), (await p.locator('[role=dialog]').innerText()).replace(/\n/g, '|'), await act(p)); await shot(p, S + '5')
    await p.keyboard.press('Escape'); await settle(p, 700); console.log('after sheet', await act(p))
    // pay
    await hit(b('Pay', { role: 'tab' })); await settle(p, 500)
    await hit(p.getByRole('combobox', { name: /From/ })); await settle(p, 500); await hit(p.getByRole('option', { name: 'Trip' })); await settle(p, 500)
    for (const d of '90') await hit(b(d)); await settle(p, 200)
    await hit(b('Split')); await settle(p, 700); await shot(p, S + '6')
    const D = p.getByRole('dialog')
    if (keys) { await p.keyboard.type('/4'); await p.keyboard.press('Enter') } else for (const k of ['Divided by', '4', 'Equals']) await hit(D.getByRole('button', { name: new RegExp(k === '4' ? '^4$' : k, 'i') }).nth(0)).catch((e) => console.log(k, e.message.slice(0, 300)))
    await settle(p, 400); console.log('amount', await p.locator('output').allInnerTexts(), (await D.getByRole('button').evaluateAll((a) => a.map((x) => x.getAttribute('aria-label') || x.innerText))).join())
    await p.keyboard.press('Escape'); await settle(p, 600); console.log('after calc', await act(p))
    await p.evaluate(() => 0); 
    await hit(p.getByRole('button', { name: /^Send/ })); await settle(p, 700); console.log('sent; focus', await act(p)); await shot(p, S + '7')
    await hit(p.getByRole('button', { name: /^Sending to/ })); await settle(p, 800); await shot(p, S + '8'); console.log('island focus', await act(p))
    await hit(b('Call off')); await settle(p, 900); console.log('called off', await act(p), await p.locator('body').evaluate((x) => x.innerText.includes('Called off')))
    await p.close(); 
  }
}
