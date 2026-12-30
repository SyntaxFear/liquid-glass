const R = require('./rig.cjs')
module.exports = async ({ open, ok, settle }) => {
  for (const [S, store] of [['Home', { song: 'true' }], ['Desk', { seen: '"plan"' }], ['Club', { tab: '"walkers"' }], ['Shop', { step: '"done"', tries: '2' }], ['Shop', {}]]) for (const w of [1000, 390]) {
    const n = `turn-${S}${store.step ? 2 : ''}-${w}`, get = async (dir) => { const p = await open('turn/' + S, { width: w, height: 844, touch: w < 500, nogl: true, dir, wait: 0 }); await p.evaluate((o) => Object.assign(localStorage, o), store); await p.reload(); await settle(p, 1700); return p }
    const p = await get('ltr'); await p.evaluate(() => { document.documentElement.dir = 'rtl' }); await settle(p, 1200); const a = await R.boxes(p); await p.screenshot({ path: R.D + `/${n}.L.png` }); await p.done()
    const q = await get('rtl'), b = await R.boxes(q); await q.screenshot({ path: R.D + `/${n}.F.png` }); await q.done()
    const key = (x) => JSON.stringify([x.k, x.t, x.s]), rest = [...b], out = []; for (const x of a) { const i = rest.findIndex((y) => key(y) === key(x) && y.b.every((m, j) => Math.abs(m - x.b[j]) <= 1)); if (i < 0) out.push(key(x) + x.b); else rest.splice(i, 1) }
    ok(n + ' alike', !out.length, out.slice(0, 5).join(' ') + ' <> ' + rest.slice(0, 5).map((x) => key(x) + x.b).join(' '))
  }
}
