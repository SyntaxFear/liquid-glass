const L = require('./lib.cjs')
// scatter and flow: the lens is held by the keys while the data behind it changes
module.exports = async ({ open, ok, settle }) => {
  const o = { theme: process.env.TH ?? 'light', width: 1280, height: 1100, wait: 1800, timeout: 40000 }
  const p = await open('dash3/Dash&s={"note":true}', o); const press = (n) => p.evaluate((n) => [...document.querySelectorAll('button')].find((b) => b.textContent === n).click(), n)
  const chart = (n) => p.locator('h2', { hasText: n }).locator('..'); const box = async (n) => { const b = await chart(n).boundingBox(); return { ...b, height: Math.min(b.height, 1090 - b.y) } }
  const stop = (n) => chart(n).locator('[tabindex="0"],input,[role=slider]').first()
  await stop('Prices').focus(); for (let i = 0; i < 4; i++) await p.keyboard.press('ArrowRight'); await settle(p, 1500); await p.screenshot({ path: `${__dirname}/k0.png`, clip: await box('Prices') })
  await press('Season'); await settle(p, 2500); await p.screenshot({ path: `${__dirname}/k1.png`, clip: await box('Prices') }); await press('Note'); await settle(p, 1500); await p.screenshot({ path: `${__dirname}/k2.png`, clip: await box('Prices') })
  await stop('Booking').focus(); for (let i = 0; i < 3; i++) await p.keyboard.press('ArrowDown'); await settle(p, 1500); await p.screenshot({ path: `${__dirname}/k3.png`, clip: await box('Booking') }); console.log(await p.locator('[data-at]').innerText())
  await press('Queue'); await settle(p, 2500); await p.screenshot({ path: `${__dirname}/k4.png`, clip: await box('Booking') }); await press('Note'); await settle(p, 1500); await p.screenshot({ path: `${__dirname}/k5.png`, clip: await box('Booking') }); console.log(await p.locator('[data-at]').innerText())
  await p.evaluate(() => document.activeElement.blur()); await L.quiet(p); await L.rest(p, ok, 'charts')
}
