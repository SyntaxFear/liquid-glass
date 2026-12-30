module.exports = async ({ open, ok, settle }) => {
  const touch = !!process.env.TOUCH, width = touch ? 390 : 1200
  const p = await open('app/App', { nogl: !process.env.GL, width, height: 820, touch, theme: process.env.THEME || 'light', shape: 1 })
  const press = (l) => (touch ? l.tap() : l.click())
  const shot = async (n) => { if (process.env.PICS) await p.screenshot({ path: `${__dirname}/${n}-${width}-${process.env.THEME || 'light'}.png` }) }
  const log = () => p.evaluate(() => window.log ?? [])
  const wide = async (n) => ok(`${n}: no wider`, await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), String(await p.evaluate(() => document.documentElement.scrollWidth)))
  const only = process.env.ONLY?.split(',')
  if (only && only[0] !== 'sign') { await p.evaluate((x) => (sessionStorage.page = x), only[0] === 'rest' ? 'halls' : only[0]); await p.reload(); await settle(p, process.env.GL ? 3500 : 1500) }
  const step = async (name, f) => { if (only && !only.includes(name)) return; try { await f() } catch (e) { ok('ran: ' + name, false, e.message.slice(0, 400)); await p.screenshot({ path: `${__dirname}/fail-${name}.png` }) } }
  const dock = (n) => press(p.getByRole('toolbar', { name: 'Rooms' }).getByRole('button', { name: n }))
  await step('sign', async () => {
    await press(p.getByRole('button', { name: /passkey/ })); await settle(p, 1100)
    ok('failed said', await p.getByText('That did not work').isVisible()); await shot('1sign')
    await press(p.getByRole('button', { name: /email/ })); await settle(p, 1500); ok('in', !(await p.getByRole('dialog').count()))
  })
  await step('halls', async () => {
    ok('alert', await p.getByText('did not load').isVisible()); await press(p.getByRole('button', { name: 'Try again' })); await settle(p, 1200)
    await press(p.getByRole('option', { name: 'The Mill' })); await settle(p, 1500); await shot('2halls'); await wide('halls')
    ok('card on map', await p.getByText('Bouldering only').isVisible()); ok('weather', /Snow/.test(await p.getByRole('group', { name: 'The Mill' }).first().innerText()))
    await press(p.getByRole('option', { name: 'Old Station' })); await settle(p, 1500); ok('weather 2', /21/.test(await p.evaluate(() => [...document.querySelectorAll('[role=group]')].map((x) => x.textContent).join())))
  })
  await step('rest', async () => {
    await press(p.getByRole('button', { name: 'Rest timer' })); await settle(p, 900)
    await p.getByRole('listbox', { name: /minutes/i }).focus(); await p.keyboard.type('2'); await settle(p, 900); await shot('3sheet')
    await press(p.getByRole('button', { name: 'Start' })); await settle(p, 1500); await shot('3island')
    await press(p.getByRole('button', { name: /^Rest/ }).first()); await settle(p, 900); await shot('3open'); await press(p.getByRole('button', { name: '+1 min' })); await settle(p, 300)
    console.log('ISL', await p.getByRole('dialog').innerText()); await p.keyboard.press('Escape'); await settle(p, 600)
  })
  await step('league', async () => {
    if (!only) await dock(/League/); await settle(p, 2200); await shot('4league'); await wide('league')
    await press(p.getByRole('button', { name: 'Mina Sato' })); await settle(p, 800); await press(p.getByRole('button', { name: 'Give 200' })); await settle(p, 900); await p.keyboard.press('Escape'); await settle(p, 900); await shot('4league2')
    console.log('FOCUS', await p.evaluate(() => document.activeElement.outerHTML.slice(0, 120))); console.log((await p.getByRole('region', { name: 'League' }).innerText()).replace(/\n/g, '|'))
    await press(p.getByRole('tab', { name: 'This year' }).or(p.getByRole('radio', { name: 'This year' })).first()); await settle(p, 1400); ok('empty', await p.getByText('Nobody has').isVisible())
  })
  await step('plans', async () => {
    if (!only) await dock(/Plans/); await settle(p, 1200); await shot('5plans'); await wide('plans')
    await press(p.getByText('Yearly', { exact: true }).first()); await settle(p, 900); await press(p.getByRole('button', { name: /Choose Member/ })); await settle(p, 900)
    await press(p.getByRole('button', { name: 'Pay', exact: true })); await settle(p, 700); await shot('5pay'); 
    await p.getByLabel('Member number').fill(''); await p.getByLabel('Member number').pressSequentially('cr1234ab'); ok('mask', (await p.getByLabel('Member number').inputValue()) === 'CR-1234-AB', await p.getByLabel('Member number').inputValue())
    await p.getByLabel('Card', { exact: true }).first().click(); await p.keyboard.type('4242424242424242123'); await p.keyboard.type('0'); await settle(p, 200); await shot('5pay2')
    console.log(await p.evaluate(() => [...document.querySelectorAll('[role=dialog] input')].map((i) => i.name + '=' + i.value + '/' + i.validationMessage).join(' ; ')))
    await p.getByRole('textbox', { name: /Expiry|date/i }).fill('1234'); await p.getByRole('textbox', { name: /code/i }).fill('123'); await press(p.getByRole('button', { name: 'Pay', exact: true })); await settle(p, 1300); ok('declined', await p.getByText('Your bank said no').isVisible()); await shot('5declined')
    await press(p.getByRole('button', { name: /^(Pay|Try)/ }).last()); await settle(p, 1100); await shot('5paid'); await settle(p, 3600); ok('member', await p.getByText('Welcome, member').isVisible()); console.log((await p.locator('article,[role=article]').allInnerTexts()).join('||').replace(/\n/g, '|'))
    await press(p.getByRole('button', { name: /Choose Family/ })); await settle(p, 900); await p.keyboard.press('Escape'); await settle(p, 1200); console.log((await p.locator('[role=article]').allInnerTexts()).join('||').replace(/\n/g, '|'))
  })
  await step('settings', async () => {
    if (!only) await dock(/Settings/); await settle(p, 1500); console.log('vals0', await p.evaluate(() => [...document.querySelectorAll('form input')].map((i) => i.name + '=' + i.value).join(' ; '))); await settle(p, 1500); await shot('6set'); await wide('set')
    console.log('vals', await p.evaluate(() => [...document.querySelectorAll('form input')].map((i) => i.name + '=' + i.value).join(' ; ')))
    await press(p.getByRole('combobox', { name: 'Time zone' })); await settle(p, 700); await p.getByRole('combobox', { name: 'Time zone' }).fill('new y'); await settle(p, 500); await shot('6zone'); await p.keyboard.press('Enter'); await settle(p, 500)
    await press(p.getByRole('button', { name: 'Save' })); await settle(p, 1100); ok('saved', await p.getByText('Saved.').isVisible())
    await press(p.getByRole('button', { name: 'Reset' })); await settle(p, 600); console.log('reset', await p.evaluate(() => [...document.querySelectorAll('form input')].map((i) => i.name + '=' + i.value).join(' ; ')))
  })
  await step('top', async () => { await p.evaluate(() => scrollTo(0, 900)); await settle(p, 700); await shot('7top'); await press(p.getByRole('button', { name: 'Back to top' })); await settle(p, 1200); ok('top', (await p.evaluate(() => scrollY)) < 2) })
  console.log((await log()).join('\n')); await p.done()
}
