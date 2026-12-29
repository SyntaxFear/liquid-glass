const { look } = require('./h.cjs')
module.exports = async ({ open, ok }) => { for (const phone of [true]) {
  const p = await open('glass-flip-clock-wall', { theme: 'dark', phone }); const said = () => p.locator('[data-stage] time').textContent()
  const a = await said(); if (phone) await p.getByRole('radio', { name: 'Tokyo' }).tap(); else { await p.keyboard.press('Tab'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('Enter') }
  await p.waitForTimeout(250); await p.locator('[data-stage]').screenshot({ path: `${__dirname}/s-mid${phone ? 'p' : ''}.png` }); await p.waitForTimeout(1500); const b = await said(); ok('went to Tokyo', a !== b, a + ' ' + b); await p.locator('[data-stage]').screenshot({ path: `${__dirname}/s-end${phone ? 'p' : ''}.png` }); console.log(await p.evaluate(() => document.activeElement.textContent)); await p.context().close() } }
