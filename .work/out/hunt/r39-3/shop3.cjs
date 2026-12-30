// phone: address with a finger, change of mind: country changed, street typed anew, Escape; again with loadOptions
const L = require('./lib39.cjs')
module.exports = async ({ open, ok, settle }) => {
  const theme = process.env.T ?? 'dark', o = { theme, width: 390, height: 844, touch: true, nogl: !process.env.GL }
  const p = await open('shop/Checkout&seed=' + encodeURIComponent(JSON.stringify({ coupons: 3 })), { ...o, wait: 1500 })
  const f = () => p.evaluate(() => [...document.querySelectorAll('fieldset input, [role=group] input')].filter((i) => i.offsetParent && i.type !== 'hidden').map((i) => `${i.getAttribute('aria-label') ?? i.labels?.[0]?.innerText ?? i.name}=${i.value}`).join(' | '))
  const box = (n) => p.getByRole('combobox', { name: n }).first()
  await box(/Country/).tap(); await settle(p, 900); await p.keyboard.type('Unit'); await settle(p, 500); await p.getByRole('option', { name: /United States/ }).first().tap(); await settle(p, 900); console.log(' ', await f())
  await box(/Street/).tap(); await p.keyboard.type('mark', { delay: 30 }); await settle(p, 900); await p.getByRole('option').nth(1).tap(); await settle(p, 900); console.log(' ', await f())
  // changes his mind: other street
  await box(/Street/).tap(); await p.keyboard.press('Control+A'); await p.keyboard.type('548', { delay: 30 }); await settle(p, 900); await p.getByRole('option').first().tap(); await settle(p, 900); console.log(' ', await f())
  await box(/Street/).tap(); await p.keyboard.press('Control+A'); await p.keyboard.type('Nowhere', { delay: 30 }); await settle(p, 900); console.log('  list', await p.locator('[role=listbox]').allInnerTexts()); await p.keyboard.press('Tab'); await settle(p, 700); console.log(' ', await f(), 'open', await p.getByRole('option').count())
  await box(/Country/).tap(); await settle(p, 600); await p.keyboard.press('Control+A'); await p.keyboard.type('Japan'); await settle(p, 500); await p.getByRole('option').first().tap(); await settle(p, 700); console.log(' ', await f())
  // month: open, year, back, choose, again
  const m = p.getByRole('button', { name: /month/i }).first(); await m.scrollIntoViewIfNeeded(); await m.tap(); await settle(p, 900)
  console.log('  dialog', (await p.getByRole('dialog').innerText()).replace(/\n/g, ' ')); await p.getByRole('dialog').getByRole('button', { name: /2026/ }).tap(); await settle(p, 700); console.log('  years', (await p.getByRole('dialog').innerText()).replace(/\n/g, ' '))
  await p.getByRole('dialog').getByText('2028', { exact: true }).tap(); await settle(p, 700); await p.getByRole('dialog').getByText('Mar', { exact: true }).tap(); await settle(p, 900); console.log('  month', await p.locator('[name=month]').inputValue(), 'dialogs', await p.getByRole('dialog').count())
  await p.screenshot({ path: __dirname + '/s3.png', fullPage: true })
  await p.getByRole('button', { name: 'Start over' }).tap(); await settle(p, 900); console.log(' ', await f(), 'month', JSON.stringify(await p.locator('[name=month]').inputValue()), 'errors', await p.locator('[data-slot=field-error]:visible').count(), 'wide', await p.evaluate(() => document.documentElement.scrollWidth))
  await m.tap(); await settle(p, 900); console.log('  opens again at', (await p.getByRole('dialog').innerText()).replace(/\n/g, ' ')); await p.keyboard.press('Escape'); await settle(p, 600); console.log('  focus', await p.evaluate(() => document.activeElement.getAttribute('aria-label') ?? document.activeElement.innerText))
  await p.done()
}
