const L = require('./lib.cjs')
module.exports = async ({ open, ok, settle }) => { const p = await open('n/Plain', { nogl: true, touch: true, width: 390, height: 760 }), f = await L.finger(p); const a = await f.mid('[data-d]'), r = await f.mid('[data-b]')
 for (const gap of [30, 100, 200, 300, 500]) { await f.drag([a[0], a[1] + 40], [a[0], a[1] - 40], { n: 4 }); await settle(p, gap); await f.tap(r[0], r[1]); await settle(p, 500); console.log(gap, await p.evaluate(() => [globalThis.N, scrollY])) } await p.done() }
