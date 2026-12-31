// The button of Coupon and Pricing Table in a layer: pressed again while it changes its word.
module.exports = async (x) => { const { ok, settle } = x, L = require('./lib.cjs')(x); const W = (process.env.W || 'ShCoupon,DiCoupon').split(',')
 for (const w of W) { const p = await L.go(w); const b = w.includes('Coupon') ? p.getByRole('button', { name: /Apply/ }) : p.getByRole('button', { name: /Choose Team/ }); await b.scrollIntoViewIfNeeded(); await settle(p, 300); const [X, Y] = await L.mid(b)
  await L.hold(p, X, Y, 60, 500); await L.hold(p, X, Y, 700, 900); ok(`${w}: held as the answer comes`, await L.layer(p) === 1, await L.heard(p) + (await b.innerText().catch(() => 'gone')).slice(0, 30))
  if (!(await L.layer(p))) { await p.getByRole('button', { name: 'Open' }).first().tap(); await settle(p, 900) }
  await L.hold(p, X, Y, 60, 1300); await L.pic(p, w + '-said'); await L.hold(p, X, Y, 60, 200); ok(`${w}: pressed as it says how it went`, await L.layer(p) === 1, await L.heard(p)); await p.done() } }
