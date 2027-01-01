const S = require('./step.cjs'), L = require('./lib.cjs'), PART = process.env.PART ?? 'a', PHONE = !!process.env.PHONE
module.exports = async ({ open, ok }) => {
  const p = await open('stamps/App', { nogl: !process.env.GL, theme: process.env.DARK ? 'dark' : 'light', ...(PHONE ? { width: 390, height: 800, touch: true } : { width: 1280, height: 860 }) })
  const st = S(p, 'st' + (PHONE ? 'p' : 'm') + PART), B = (name, x = true) => p.getByRole('button', { name, exact: x }), go = (l) => (PHONE ? l.tap() : l.click())
  const nav = async (n) => { if (PHONE) { await go(p.getByRole('button', { name: /menu/i }).first()); await p.waitForTimeout(600) } await go(p.getByRole('link', { name: n, exact: true })) }
  if (PART === 'a') {
    await st('lens on a card', async () => { const b = await B('Magnify Two skilling blue').boundingBox(); PHONE ? await p.touchscreen.tap(b.x + 100, b.y + 100) : await p.mouse.move(b.x + 150, b.y + 150, { steps: 4 }) })
    await st('look', () => go(B('Look at Two skilling blue')), 400)
    await st('prices there', null, 1400)
    await st('year', () => go(p.getByRole('tab', { name: 'Year' }).or(p.getByRole('radio', { name: 'Year' })).first()), 1900)
    await st('chart read', async () => { const c = p.getByRole('slider', { name: 'Prices' }); await c.scrollIntoViewIfNeeded(); const b = await c.boundingBox(); PHONE ? await p.touchscreen.tap(b.x + b.width / 2, b.y + 90) : await p.mouse.move(b.x + b.width / 2, b.y + 90, { steps: 4 }) })
    await st('month while read', () => go(p.getByRole('tab', { name: 'Month' }).or(p.getByRole('radio', { name: 'Month' })).first()), 1900)
    await st('bid refused', () => go(B('Bid')), 1300)
    await st('bid again', () => go(B('Bid')), 1500)
    await st('papers', () => go(p.getByRole('button', { name: /Certificate/ })), 1200)
    await st('next ×2', async () => { await go(p.getByRole('dialog').getByRole('button', { name: /Next/ })); await p.waitForTimeout(700); await go(p.getByRole('dialog').getByRole('button', { name: /Next/ })) }, 1000)
    await st('put away', () => go(B('Put away')), 1000)
    await st('put away all', async () => { for (let i = 0; i < 3; i++) { await go(B('Put away')); await p.waitForTimeout(700) } }, 1200)
  }
  if (PART === 'b') {
    await go(B('Look at Harbour red, no perforation')); await p.waitForTimeout(1500)
    await st('buy', () => go(B('Buy at once')))
    await st('too early', () => go(p.getByRole('button', { name: /^Pay/ })))
    const street = p.getByRole('combobox', { name: /Street|Address/i }).first()
    await st('street, offline', async () => { await go(street); await street.pressSequentially('market', { delay: 40 }) }, 1500)
    await st('retry', () => go(B('Retry')), 1200)
    await st('choose, fill fails', async () => { await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter') }, 1300)
    await st('again', async () => { await street.fill('1200 mar'); await p.waitForTimeout(1200); await go(p.getByRole('option').first()) }, 1400)
    await st('refused', () => go(p.getByRole('button', { name: /^Pay/ })), 1500)
    await st('country changed', async () => { const c = p.getByRole('combobox', { name: 'Country' }); await go(c); await c.fill('ger'); await p.waitForTimeout(500); await p.keyboard.press('Enter') }, 900)
    await st('german street', async () => { await street.fill('markt'); await p.waitForTimeout(1200); await go(p.getByRole('option').first()) }, 1400)
    await st('paid', () => go(p.getByRole('button', { name: /^Pay/ })), 1800)
    await st('mine', () => nav('Mine'))
  }
  if (PART === 'c') {
    await st('sell', () => nav('Sell'))
    await st('yearly', () => go(p.getByRole('tab', { name: 'Yearly' }).or(p.getByRole('radio', { name: 'Yearly' })).first()))
    const album = p.getByRole('article', { name: /Album/ }).getByRole('button')
    await st('choose', () => go(album))
    await st('thought better', () => p.keyboard.press('Escape'), 1300)
    await st('choose again', () => go(album))
    await st('phone fails', () => go(B('With a phone')), 1300)
    await st('email', () => go(B('With email')), 1500)
    await st('done', null, 2600)
    await st('monthly', () => go(p.getByRole('tab', { name: 'Monthly' }).or(p.getByRole('radio', { name: 'Monthly' })).first()))
    await st('mine', () => nav('Mine'))
    await st('clear group', () => go(p.getByRole('button', { name: /Clear House|House/ }).first()))
    console.log(await p.locator('button', { hasText: 'Clear' }).evaluateAll((l) => l.map((e) => e.outerHTML.slice(0, 60) + e.getAttribute('aria-label') + JSON.stringify(e.getBoundingClientRect()) + e.closest('li,div[role]')?.outerHTML.slice(0, 200)))); await st('clear', () => go(B('Clear').first()))
  }
  await p.done()
}
