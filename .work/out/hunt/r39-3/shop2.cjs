const L = require('./lib39.cjs')
module.exports = async ({ open, ok, settle }) => {
  const theme = process.env.T ?? 'light', ph = process.env.PH, o = ph ? { theme, width: 390, height: 1700, touch: true } : { theme, width: 1280, height: 1100 }
  const s = { coupons: 3, taken: 'SPRING5', address: { country: 'US', line1: '548 Market Street', line2: '', city: 'San Francisco', region: 'CA', postalCode: '94104' }, month: '2026-12' }
  const p = await open('shop/Checkout&seed=' + encodeURIComponent(JSON.stringify(s)), { ...o, wait: 2500 }); await L.count(p)
  const hit = (l) => (ph ? l.tap() : l.click())
  await hit(p.getByRole('button', { name: 'Place order' })); await settle(p, 1500)
  if (!process.env.ONLY) { const dl = p.locator('button').last()
  await hit(dl); await settle(p, 400); console.log('  dl', await dl.getAttribute('aria-label')); await hit(dl); await settle(p, 700); console.log('  stopped', await dl.getAttribute('aria-label'), JSON.stringify(await dl.innerText())); await hit(dl); await settle(p, 2300); console.log('  done', await dl.getAttribute('aria-label'), JSON.stringify(await dl.innerText()))
  await settle(p, 4000); for (let i = 0; i < 1; i++) console.log('  idle', await L.idle(p))
  await p.screenshot({ path: __dirname + `/shop-${theme}${ph ?? ''}-dl.png` })
  }
  await hit(p.getByRole('button', { name: 'Start over' })); await settle(p, 1200)
  await L.compare(open, p, 'shop/Checkout', o, { coupons: 3 }, `shop-${theme}${ph ?? ''}-reset`)
  await p.done()
}
