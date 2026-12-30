const fs = require('fs'), O = process.env.HOME38 + '/pics/four-'
module.exports = async ({ open, ok }) => {
  for (const [s, act] of [['InDialog', (p) => p.getByRole('button', { name: 'Open' }).click()], ['InTab', (p) => p.getByRole('tab', { name: 'Two' }).click()], ['InDetails', (p) => p.locator('summary').click()]]) {
    const p = await open('four/' + s, { width: 480, height: 640, theme: process.env.THEME ?? 'light' })
    await act(p); await p.waitForTimeout(2500); await p.evaluate(() => window.full(true)); await p.waitForTimeout(3500)
    fs.writeFileSync(`${O}${s}.png`, await p.screenshot()); await p.done()
  }
}
