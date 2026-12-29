module.exports = async ({ open, ok, settle }) => {
  const val = (p) => p.evaluate(() => Object.fromEntries([...document.querySelectorAll('[data-address]')].map((f) => [f.dataset.address, f.querySelector('input').value])))
  const f = (p, n) => p.locator(`[data-address=${n}] input`).first()
  for (const [s, part, text, want] of [['Upper', 'postalCode', 'sw1a 1aa', 'SW1A 1AA'], ['Late', 'postalCode', 'sw1a 1aa', 'SW1A 1AA'], ['Trim', 'city', 'Lo9nd8on', 'London'], ['Refuse', 'postalCode', '12734', '1234']]) {
    const p = await open('up/' + s, { nogl: true, height: 1000 })
    await f(p, part).click(); await p.keyboard.type(text, { delay: 30 }); await settle(p, 600)
    const v = await val(p); console.log(s, JSON.stringify(await p.evaluate(() => window.said))); ok(s + ': ' + want, v[part] === want, v[part])
    // in the middle
    await f(p, part).evaluate((e) => e.setSelectionRange(2, 2)); await p.keyboard.type('x', { delay: 30 }); await settle(p, 500); console.log('  mid', (await val(p))[part], await f(p, part).evaluate((e) => e.selectionStart)); await p.done()
  }
  const p = await open('up/Plain', { nogl: true, height: 1000 })
  await p.click('text=Copy'); await settle(p, 500); console.log('copied', JSON.stringify(await val(p)), JSON.stringify(await p.evaluate(() => window.said)), await p.evaluate(() => document.querySelectorAll('[data-glass-popup][data-open]').length))
  await f(p, 'city').click(); await p.keyboard.press('End'); await p.keyboard.type(' 2'); await f(p, 'line1').click(); await p.keyboard.type('zz')
  await p.evaluate(() => window.set({ country: 'FR', line1: '1 rue', city: 'Lyon', postalCode: '69001' })); await settle(p, 500)
  await p.click('text=Save'); await settle(p, 200); console.log(JSON.stringify(await val(p)), JSON.stringify(await p.evaluate(() => [window.said, window.sent]))); await p.done()
}
