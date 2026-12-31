// A finger that rests on a running Flip Clock in a layer: does the layer stay?
module.exports = async (x) => { const { ok, settle } = x, L = require('./lib.cjs')(x)
 for (const f of ['Sh', 'Di', 'Po']) for (const ms of [80, 500, 750]) { const p = await L.go(f + 'Clock'); let shut = 0, n = 0; const times = ms === 80 ? 8 : 3
  for (let i = 0; i < times; i++) { if (!(await L.layer(p))) { shut++; await p.getByRole('button', { name: 'Open' }).first().tap(); await settle(p, 900) } n++; const [X, Y] = await L.mid(p.locator('[data-flip-plate]').nth(2)); await L.hold(p, X, Y - 8, ms, 450 + i * 90) } if (!(await L.layer(p))) shut++
  ok(`${f} pressed ${ms} ms on the seconds: it stays open`, shut === 0, `${shut} of ${n} shut it`); await p.done() } }
