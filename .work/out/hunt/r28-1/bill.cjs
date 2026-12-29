const D = __dirname
module.exports = async ({ open, ok, settle }) => {
  const P = process.env.PART
  const st = (p) => p.evaluate(() => window.state)
  const foc = (p) => p.evaluate(() => { const a = document.activeElement; return `${a.tagName} ${a.getAttribute("aria-label") || a.labels?.[0]?.textContent || a.textContent.slice(0, 40)}` })
  const wide = (p) => p.evaluate(() => document.documentElement.scrollWidth - innerWidth)
  if (P === 'mouse') {
    const p = await open('bill/Billing', { nogl: true, width: 1280, height: 900 })
    await p.getByRole('tab', { name: /Yearly/ }).or(p.getByRole('radio', { name: /Yearly/ })).first().click(); await settle(p, 400)
    ok('yearly', (await st(p)).period === 'year')
    await p.evaluate(() => { window.down = true }); await p.getByRole('button', { name: /Choose Team/ }).click(); await settle(p, 800); ok('failed is said', /Did not work/.test(await p.locator('body').innerText()))
    await p.evaluate(() => { window.down = false }); await p.getByRole('button', { name: /Team/ }).first().click(); await settle(p, 800); ok('at the checkout', (await st(p)).step === 'pay', await foc(p))
    await p.screenshot({ path: D + '/bill-pay.png', fullPage: true })
    // Pay too early
    await p.getByRole('button', { name: /^Pay/ }).click(); await settle(p, 300); ok('asks', /Who is it for/.test(await p.locator('body').innerText()), await foc(p))
    await p.keyboard.type('Harbour'); await p.keyboard.press('Tab'); console.log('tab to', await foc(p))
    await p.getByLabel('Street address').click(); await p.keyboard.type('market'); await settle(p, 1000); console.log(await p.getByRole('option').allInnerTexts())
    await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter'); await settle(p, 500); let s = await st(p); ok('filled', s.address.city === 'San Francisco' && s.address.region === 'CA', JSON.stringify(s.address)); console.log('focus', await foc(p))
    console.log('invalid left', await p.evaluate(() => [...document.querySelectorAll('[aria-invalid=true]')].map((e) => e.name || e.id)))
    // coupons
    const apply = (t) => p.getByRole('button', { name: new RegExp(`(Apply|Applied|Not valid|Checking).*${t}`) })
    await apply('Your first order').click(); await settle(p, 900); ok('20 off', (await st(p)).coupon === 'HELLO20')
    await apply('For teams').click(); await settle(p, 900); s = await st(p); ok('5 off, the other lets go', s.coupon === 'TEAM5' && (await apply('Your first order').innerText()).includes('Apply'), await apply('Your first order').innerText())
    await settle(p, 1500); await apply('Your first order').click(); await settle(p, 900); ok('again 20', (await st(p)).coupon === 'HELLO20' && /Apply\b/.test(await apply('For teams').innerText()), await apply('For teams').innerText())
    // Mind changed: back and forth
    await p.getByRole('link', { name: 'Plan', exact: true }).or(p.getByText('Plan', { exact: true }).first()).first().click(); await settle(p, 500); console.log('back', await foc(p), (await st(p)).period)
    await p.getByRole('button', { name: /Choose Studio/ }).click(); await settle(p, 900); s = await st(p); ok('studio', s.chosen === 'studio' && s.step === 'pay')
    ok('the address stays', (await p.getByLabel('City').inputValue()) === 'San Francisco' && (await p.getByLabel('State').inputValue()) === 'California', await p.getByLabel('State').inputValue())
    await p.getByLabel('Company').fill('Harbour'); await p.getByLabel('City').fill('Atlantis'); await p.getByRole('button', { name: /^Pay/ }).click(); await settle(p, 900); ok('server word', /No letter/.test(await p.locator('body').innerText()), await foc(p))
    await p.getByLabel('City').fill('Boston'); ok('gone as one writes', !/No letter/.test(await p.locator('body').innerText()))
    await p.evaluate(() => { window.refuse = true }); await p.getByRole('button', { name: /^Pay/ }).click(); await settle(p, 900); console.log('result', await foc(p), JSON.stringify(await p.evaluate(() => window.sent)))
    await settle(p, 1200); ok('refused', /refused/.test(await foc(p)), await foc(p))
    await p.evaluate(() => { window.refuse = false }); await p.getByRole('button', { name: 'Try again' }).click(); await settle(p, 100); console.log('again', await foc(p)); await settle(p, 1500); ok('done', /You are on Studio/.test(await p.locator('body').innerText()), await foc(p))
    await p.getByRole('button', { name: /Send the receipt/ }).click(); await settle(p, 400); await p.getByRole('button', { name: 'Back to the plan' }).click(); await settle(p, 500); console.log(await p.getByRole('article').allInnerTexts(), await foc(p))
    ok('nothing wide', (await wide(p)) <= 0); await p.done()
  }
  if (P === 'keys') {
    const p = await open('bill/Billing', { nogl: true, width: 1280, height: 900 })
    const till = async (re, n = 40) => { for (let i = 0; i < n; i++) { await p.keyboard.press('Tab'); if (re.test(await foc(p))) return true } return false }
    ok('to the code', await till(/I have a code/)); await p.keyboard.press('Enter'); await settle(p, 600); console.log('in dialog', await foc(p)); ok('apply', await till(/Apply/, 6)); await p.keyboard.press('Enter'); await settle(p, 1500); ok('dialog shut by itself', !(await p.getByRole('dialog', { name: 'Your codes' }).isVisible()), await foc(p)); ok('focus back', /I have a code/.test(await foc(p)), await foc(p))
    ok('switch', await till(/Monthly/)); await p.keyboard.press('ArrowRight'); await settle(p, 400); ok('year', (await st(p)).period === 'year')
    ok('to team', await till(/Choose/)); await p.keyboard.press('Enter'); await settle(p, 1000); console.log('pay, focus', await foc(p))
    ok('company', await till(/^INPUT/)); await p.keyboard.type("Harbour"); ok("country", await till(/Country/, 4), await foc(p)); await p.keyboard.type("ger"); await settle(p, 300); await p.keyboard.press('Enter'); await settle(p, 300); console.log(JSON.stringify((await st(p)).address)); ok('street', await till(/Street/, 4), await foc(p)); await p.keyboard.type('markts'); await settle(p, 900); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter'); await settle(p, 300); const s = await st(p); ok('munich', s.address.city === 'München' && s.address.country === 'DE', JSON.stringify(s.address))
    await p.keyboard.press('Enter'); await settle(p, 900); ok('sent by Enter', (await st(p)).step === 'result', JSON.stringify(await p.evaluate(() => window.sent))); await settle(p, 1300); ok('focus on title', /You are on Team/.test(await foc(p)), await foc(p))
    await p.keyboard.press('Tab'); console.log(await foc(p)); await p.done()
  }
  if (P === 'finger') {
    const p = await open('bill/Billing', { width: 390, height: 844, touch: true, nogl: true })
    await p.screenshot({ path: D + '/bill-390.png', fullPage: true }); ok('no wider', (await wide(p)) <= 0, String(await wide(p)))
    await p.getByRole('button', { name: /Choose Team/ }).tap(); await settle(p, 1100); ok('no wider at pay', (await wide(p)) <= 0); await p.screenshot({ path: D + '/bill-390p.png', fullPage: true })
    await p.getByLabel('Company').fill('H'); await p.getByLabel('Street address').tap(); await p.keyboard.type('1200 market'); await settle(p, 900); await p.getByRole('option').first().tap(); await settle(p, 500); console.log(JSON.stringify((await st(p)).address))
    await p.getByRole('button', { name: /^Pay/ }).tap(); await settle(p, 2200); await p.screenshot({ path: D + '/bill-390r.png' }); console.log(await foc(p), await p.evaluate(() => scrollY)); await p.done()
  }
  if (P === 'glass') for (const theme of ['light', 'dark']) {
    const p = await open('bill/Billing', { width: 1280, height: 900, theme, wait: 2500 }); await p.screenshot({ path: `${D}/bill-g-${theme}.png` })
    await p.getByRole('button', { name: /Choose Team/ }).click(); await settle(p, 3000); await p.screenshot({ path: `${D}/bill-gp-${theme}.png` })
    await p.getByLabel('Company').fill('H'); await p.getByLabel('Street address').fill('1200 market'); await settle(p, 1500); await p.getByRole('option').first().click(); await settle(p, 800); await p.getByRole('button', { name: /^Pay/ }).click(); await settle(p, 5000); await p.screenshot({ path: `${D}/bill-gr-${theme}.png` }); await p.done()
  }
}
