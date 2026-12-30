const L = require('./lib.cjs')
module.exports = async ({ open, ok, settle }) => {
  const o = { theme: 'dark', width: 1280, height: 900, wait: 1500, timeout: 40000 }, B = (p, n) => p.getByRole('button', { name: n })
  const p = await open('shop3/Shop', o); await B(p, 'Only necessary').click(); await settle(p, 1500); await B(p, 'Ground').click(); await settle(p, 2500)
  await p.evaluate(() => scrollTo(0, 9999)); await settle(p, 2500); await L.shot(p, 's3-below', false)
  await p.evaluate(() => scrollTo(0, 0)); await settle(p, 500); await B(p, 'Ground').click(); await p.evaluate(() => scrollTo(0, 9999)); await settle(p, 2500); await L.shot(p, 's3-back', false)
  await B(p, 'Ground').click(); await settle(p, 2500); await L.shot(p, 's3-inview', false)
}
