const R = require('./rig.cjs')
module.exports = async ({ open, ok, settle }) => {
  const W = process.env.W ? { width: 390, height: 844, touch: true } : { width: 1000, height: 800 }, theme = process.env.DARK ? 'dark' : 'light', N = (process.env.W ?? '') + (process.env.DARK ?? '')
  const p = await open('shop/Shop', { ...W, theme, wait: 1200 }); await R.count(p); const hit = (l) => (process.env.W ? l.tap() : l.click()), b = (name, o) => p.getByRole('button', { name, ...o })
  if (process.env.P === 'cart') { await p.getByRole('textbox', { name: 'Code' }).fill('hello'); await hit(b('Apply')); await settle(p, 900); await hit(b(/increase|more|plus|add/i).first()); await settle(p, 900); await hit(b(/remove.*programme/i)); await settle(p, 1500); await p.screenshot({ path: R.D + `/cart${N}.png` }); await R.fresh(p, ok, 'cart' + N) }
  else if (process.env.P === 'use') { await p.evaluate(() => { localStorage.step = '"done"'; localStorage.tries = '2' }); await p.reload(); await settle(p, 1500); await R.count(p); await hit(b('Use it')); await settle(p, 900); await p.evaluate(() => scrollTo(0, 9999)); await R.fresh(p, ok, 'use' + N) }
  else { await hit(b(/check ?out/i)); await settle(p, 1500); await p.screenshot({ path: R.D + `/pend${N}.png` }); await settle(p, 1500); await hit(b('Try again')); await settle(p, 3200); await hit(b('Use it')); await settle(p, 900); await hit(b('Not used after all')); await settle(p, 900); await p.evaluate(() => scrollTo(0, 9999)); await R.fresh(p, ok, 'done' + N); await R.t('end') }
  await p.done()
}
