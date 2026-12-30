const L = require('./lib.cjs')
module.exports = async ({ open, ok, settle }) => {
  const theme = process.env.TH ?? 'light', touch = !!process.env.TOUCH, o = { theme, touch, width: touch ? 390 : 1280, height: touch ? 844 : 900, wait: 1500, timeout: 40000 }
  const B = (p, n) => p.getByRole('button', { name: n }), T = (l) => (touch ? l.tap() : l.click())
  const p = await open('shop2/Shop', o); await L.count(p); console.log('first rest', await L.quiet(p)); await L.shot(p, `s2-${theme}-0`, false)
  await T(B(p, 'Accept all')); await settle(p, 1500); await T(p.getByRole('button', { name: 'Keep Enamel mug' })); await settle(p, 600)
  await T(p.locator('li', { hasText: 'Iron pan' }).getByRole('button', { name: /add/i })); await settle(p, 2500)
  await T(B(p, 'Ground')); await settle(p, 1500); await T(B(p, 'Cookies')); await settle(p, 2500); await L.shot(p, `s2-${theme}-1`, false); await T(B(p, 'Accept all')); await settle(p, 1500)
  await p.evaluate(() => { scrollTo(0, 0); document.activeElement?.blur() }); await p.mouse.move(2, 2); console.log('rest', await L.quiet(p)); await settle(p, 1000)
  await L.rest(p, ok, 'shop'); const a = await p.screenshot({ fullPage: true }); require('fs').writeFileSync(`${__dirname}/s2-${theme}-live.png`, a)
  const f = await open('shop2/Shop&s=' + encodeURIComponent(JSON.stringify({ basket: ['pan'], kept: ['mug'], ground: 'b' })), o); await T(B(f, 'Accept all')); await f.evaluate(() => { scrollTo(0, 0); document.activeElement?.blur() }); await f.mouse.move(2, 2); await settle(f, 2500); await L.quiet(f); await settle(f, 800); const b = await f.screenshot({ fullPage: true }); require('fs').writeFileSync(`${__dirname}/s2-${theme}-fresh.png`, b)
  console.log('PIX', JSON.stringify(await L.pdiff(f, a, b, 3))); console.log('BOX', JSON.stringify(L.diff(await L.boxes(p), await L.boxes(f))))
}
