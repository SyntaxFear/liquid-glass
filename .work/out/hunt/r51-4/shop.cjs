const { act, clip, J } = require('./lib.cjs')
module.exports = async ({ open, ok, settle }) => {
  for (const S of (process.env.STEP || 'mouse').split(',')) {
    const touch = S === 'touch', keys = S === 'keys'
    const p = await open('shop/App', { nogl: true, touch, ...(touch ? { width: 390, height: 844 } : { width: 1280, height: 800 }) })
    let n = 0; const shot = () => p.screenshot({ path: `${__dirname}/${S}${String.fromCharCode(97 + n++)}.png` })
    const b = (name, o = {}) => p.getByRole(o.role || 'button', { name, exact: o.exact ?? true })
    const hit = async (l) => { try { if (keys) { await l.focus({ timeout: 5000 }); await p.keyboard.press('Enter') } else if (touch) await l.tap({ timeout: 5000 }); else await l.click({ timeout: 5000 }) } catch (e) { console.log('  !! ' + e.message.slice(0, 900).replace(/\n/g, ' ')) } }
    const log = async (w, x) => console.log(w, '·', (await act(p)).replace(/\n+/g, ' '), '·', x ?? '')
    const pick = async (combo, name) => { await hit(combo); await settle(p, 500); if (keys) { await p.keyboard.type(name.slice(0, 5)); await settle(p, 250); await p.keyboard.press('Enter') } else await hit(p.getByRole('option', { name }).first()); await settle(p, 500) }
    const D = p.getByRole('dialog')
    const adr = async () => J(await p.evaluate(() => window.address)) + ' seen ' + J(await D.locator('fieldset input:not([type=hidden])').evaluateAll((a) => a.filter((x) => x.offsetWidth > 20).map((x) => x.value)))
    await shot(); await hit(b('Buy Reading lamp')); await settle(p, 800); await log('sign in')
    // passkey, close while it runs, open again, it fails later
    await hit(D.getByRole('button', { name: /passkey/ })); await settle(p, 300); await hit(b('Not now')); await settle(p, 700); await log('closed'); await hit(b('Buy Enamel mug')); await settle(p, 1300); await shot(); await log('open again', (await D.innerText()).replace(/\n+/g, '|'))
    await hit(D.getByRole('button', { name: /passkey/ })); await settle(p, 1900); await shot(); await log('failed', (await D.innerText()).replace(/\n+/g, '|'))
    await hit(D.getByRole('button', { name: /email/ })); await settle(p, 1800); await log('checkout', await D.count()); await shot()
    // too early
    await hit(b('Order')); await settle(p, 700); await log('empty', (await D.innerText()).replace(/\n+/g, '|').slice(0, 400)); await shot()
    await D.getByRole('combobox', { name: /Street|Address/ }).last().focus(); await p.keyboard.type('12 harb'); await settle(p, 900); await shot()
    const O = (t) => p.getByRole('option', { name: t })
    if (keys) { await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter') } else await hit(O(/Lane/)); await settle(p, 300); await shot(); await settle(p, 1200); await log('second step', await adr()); await shot()
    // saved ones, and back
    await pick(p.getByRole('combobox', { name: 'Address', exact: true }), 'Home'); await log('home', await adr()); await shot()
    if (keys) { await D.getByRole('combobox', { name: /State/ }).focus(); await p.keyboard.press('Control+A'); await p.keyboard.type('Calif'); await settle(p, 300); await p.keyboard.press('Enter'); await settle(p, 400) } else await pick(D.getByRole('combobox', { name: /State/ }), 'California'); await log('CA', await adr())
    await pick(p.getByRole('combobox', { name: 'Address', exact: true }), 'Work'); await log('work', await adr())
    await D.getByRole('textbox', { name: /City|Town/ }).fill('Atlantis'); await hit(b('Order')); await settle(p, 1300); await log('refused', J(await p.evaluate(() => window.sent)) + (await D.innerText()).replace(/\n+/g, '|').slice(0, 300)); await shot()
    // tip by calculator
    if (keys) { await p.locator('summary').focus(); await p.keyboard.press('Enter') } else await hit(p.locator('summary')); await settle(p, 300)
    const C = D.getByRole('group', { name: /calculator/i }); if (keys) { await C.getByRole('button').first().focus(); await p.keyboard.type('*10%'); await p.keyboard.press('Enter') } else for (const k of ['Times', '1', '0', 'Percent', 'Equals']) await hit(C.getByRole('button', { name: k, exact: true })); await settle(p, 300); await log('tip', (await C.innerText()).replace(/\n+/g, ' ').slice(0, 40)); await shot()
    // close, reopen for the other thing
    await p.keyboard.press('Escape'); await settle(p, 700); await log('shut'); await hit(b('Buy Wool rug')); await settle(p, 900); await log('again', await adr()); await shot()
    await D.getByRole('textbox', { name: /City|Town/ }).fill('Berlin'); await hit(b('Order')); await settle(p, 1700); await log('ordered', J(await p.evaluate(() => window.sent)) + await D.count()); await settle(p, 900); await shot(); console.log((await p.getByRole('article').allInnerTexts()).join().replace(/\n+/g, '|'))
    await hit(p.getByRole('tab', { name: 'Settings' }).or(p.getByRole('radio', { name: 'Settings' })).first()); await settle(p, 500); await hit(p.getByRole('radio', { name: /Dark/ })); await settle(p, 400); const ic = p.locator('[role=gridcell]').nth(3); if (keys) { await p.getByPlaceholder(/icons/i).focus(); await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('Enter') } else await hit(ic); await settle(p, 300); await log('settings', await p.evaluate(() => document.documentElement.dataset.theme) + (await p.locator('[role=gridcell][aria-current],[role=gridcell][aria-selected=true],[aria-current=true]').evaluateAll((a) => a.map((x) => x.getAttribute('aria-label') || x.outerHTML.slice(0, 200))))); await shot()
    await hit(p.getByRole('tab', { name: 'Shop' }).or(p.getByRole('radio', { name: 'Shop' })).first()); await settle(p, 700)
    await p.getByRole('textbox').first().fill('Is it warm?'); await p.getByRole('textbox').first().press('Control+Enter'); await settle(p, 1000); await log('asked', (await p.getByRole('article').count()))
    await hit(p.getByRole('article').getByRole('button', { name: /more/i })); await settle(p, 600); if (keys) await p.keyboard.press('Enter'); else await hit(p.getByRole('menuitem', { name: 'Edit' })); await settle(p, 700); await log('edit'); await p.keyboard.press('Control+A'); await p.keyboard.type('fail'); await hit(b('Save')); await settle(p, 900); await log('edit fails', (await p.getByRole('article').innerText()).replace(/\n+/g, '|')); await shot(); await p.locator('article textarea').fill('Is it soft?'); await hit(b('Save')); await settle(p, 900); await log('edited', (await p.getByRole('article').innerText()).replace(/\n+/g, '|'))
    await hit(b('Sign out')); await settle(p, 500); await log('out', await p.getByRole('textbox').count()); await shot()
    ok(S + ' no wider', (await p.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 0)
    await p.done()
  }
}
