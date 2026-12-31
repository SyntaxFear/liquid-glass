const D = __dirname
module.exports = async ({ open, ok, settle }) => {
  const nogl = true
  const w = (p, n) => p.evaluate((n) => JSON.stringify(window[n] ?? []), n)
  const clear = (p) => p.evaluate(() => { for (const k of ['said', 'sent', 'ann', 'oBlur', 'oFocus']) delete window[k] })
  let p = await open('a/Tz', { nogl, zone: 'Asia/Tbilisi' })
  const inp = p.locator('input[role=combobox]')
  const set = async (o) => { await p.evaluate((o) => window.set(o), o); await settle(p, 200) }
  await inp.click(); await settle(p, 600); await inp.fill('tokyo'); await settle(p, 500)
  console.log('ann', (await w(p, 'ann')).slice(0, 400)); console.log('live', await p.evaluate(() => [...document.querySelectorAll('[aria-live],[role=status]')].map((e) => e.textContent)))
  await p.keyboard.press('Enter'); await settle(p, 400); ok('said', (await w(p, 'said')) === '[["Asia/Tokyo"]]', await w(p, 'said'))
  ok('ref+italic+ac', await p.evaluate(() => window.ref.current.getAttribute('role') === 'combobox' && getComputedStyle(window.ref.current).fontStyle === 'italic' && window.ref.current.autocomplete === 'off'))
  await p.getByText('Send').click(); ok('sent', (await w(p, 'sent')) === '[[[["zone","Asia/Tokyo"]]]]', await w(p, 'sent')); await clear(p)
  const heads = () => p.evaluate(() => [...document.querySelectorAll('[data-glass-popup][data-open] [role=group]')].map((g) => document.getElementById(g.getAttribute('aria-labelledby'))?.textContent + ':' + g.querySelectorAll('[role=option]').length))
  const rows = () => p.evaluate(() => [...document.querySelectorAll('[data-glass-popup][data-open] [role=option]')].slice(0, 4).map((r) => r.innerText.replace(/\s*\n\s*/g, '|')))
  for (const o of [{ value: null }, { value: 'Asia/Tokyo' }, { value: 'Asia/Tokyo', suggested: ['Asia/Tokyo', 'local'] }, { value: 'Asia/Tokyo', suggested: [], allLabel: 'X' }, { value: null, zones: ['UTC'] }, { value: 'Europe/Paris', zones: ['UTC', 'Asia/Tokyo'], suggested: ['UTC'], suggestedLabel: 'S', allLabel: 'A' }, { value: 'Asia/Tokyo', locale: 'de', date: '2026-07-01' }, { value: null, date: '2026-07-01T10:00:00Z', suggested: ['Europe/Berlin'] }, { value: null, date: '' }]) {
    await set(o); await inp.click(); await settle(p, 500); console.log(JSON.stringify(o), await inp.inputValue(), await heads(), await rows()); await p.keyboard.press('Escape'); await settle(p, 300) }
  await set({ readOnly: true }); await inp.click(); await settle(p, 300); await p.keyboard.type('x'); ok('readonly shut', !(await rows()).length, (await rows()).join())
  await set({ disabled: true }); ok('disabled', await inp.isDisabled()); await clear(p); await p.getByText('Send').click(); console.log('disabled sent', await w(p, 'sent'))
  await set({ tempo: 'quick' }); await inp.click(); await settle(p, 330); console.log('quick', (await heads())); await p.done()
  p = await open('a/TzOut', { nogl, zone: 'Asia/Tbilisi' }); await p.getByText('Send').click(); await settle(p, 300); ok('required holds', (await w(p, 'sent')) === '[]')
  await p.getByLabel('Two').fill('rome'); await settle(p, 200); await p.keyboard.press('Enter'); await settle(p, 200); await p.getByText('Send').click(); ok('form elsewhere', (await w(p, 'sent')) === '[[[["zone","Asia/Tbilisi"],["two","Europe/Rome"]]]]', await w(p, 'sent')); await p.done()
  p = await open('a/TzCombo', { nogl }); await p.locator('input[role=combobox]').click(); await settle(p, 600); console.log('combo', await p.locator('input[role=combobox]').inputValue(), await p.evaluate(() => document.querySelector('[data-glass-popup][data-open]')?.innerText)); await p.done()
  // card
  p = await open('a/Card', { nogl }); const at = (i) => p.locator('input:not([type=hidden])').nth(i); const set2 = async (o) => { await p.evaluate((o) => window.set(o), o); await settle(p, 200) }
  await at(0).click(); await p.keyboard.type('4242424242424242', { delay: 5 }); await p.keyboard.type('1234123', { delay: 5 }); await settle(p, 200)
  const said = JSON.parse(await w(p, 'said')); console.log('card', said.length, JSON.stringify(said[0]), JSON.stringify(said.at(-1))); console.log('focus', await p.evaluate(() => [window.oFocus?.length, window.oBlur?.length]))
  await p.getByText('Send').click(); ok('no name: none sent', (await w(p, 'sent')) === '[[[]]]', await w(p, 'sent')); await clear(p)
  await set2({ name: 'c' }); await p.getByText('Send').click(); console.log(await w(p, 'sent')); await clear(p)
  await set2({ name: 'c', brands: ['amex'] }); await p.getByText('Send').click(); await settle(p, 200); ok('brand refused', (await w(p, 'sent')) === '[]'); console.log(await at(0).evaluate((e) => e.validationMessage))
  await set2({ name: 'c', brands: ['amex'], labels: { wrongBrand: 'Nur Amex' } }); console.log(await at(0).evaluate((e) => e.validationMessage))
  await set2({ name: 'c', disabled: true }); await clear(p); await p.getByText('Send').click(); console.log('disabled', await w(p, 'sent'))
  await set2({ value: null }); console.log('null', await at(0).inputValue()); await set2({ value: { number: '378282246310005', expiry: '01/30' }, required: true }); await clear(p); console.log('amex', await at(0).inputValue(), await at(1).inputValue(), await at(2).inputValue()); await p.getByText('Send').click(); await settle(p, 200); console.log('focus idx', await p.evaluate(() => [...document.querySelectorAll('input:not([type=hidden])')].indexOf(document.activeElement)), await w(p, 'sent'))
  await p.keyboard.type('12345'); await settle(p, 500); console.log('controlled refused', await at(2).inputValue(), await w(p, 'said'))
  await set2({}); console.log('uncontrolled', await at(0).inputValue()); await p.getByText('Reset').click(); await settle(p, 200); console.log('reset', await at(0).inputValue()); ok('ref', await p.evaluate(() => window.ref.current === document.querySelector('input'))); await p.done()
  p = await open('a/CardUse', { nogl }); await p.getByText('Pay').click(); await settle(p, 500); console.log(await p.evaluate(() => document.querySelector('form').innerText)); await p.keyboard.type('55555555555544441229321'); await settle(p, 500); console.log(await p.evaluate(() => document.querySelector('form').innerText)); await p.done()
}
