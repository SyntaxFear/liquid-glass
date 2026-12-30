// a lens put down with the keys, over a picture that is changed, a box that changes, off and on; beside one put down afresh
const K = require('/home/user/liquid-glass/.work/out/hunt/r38-5/kit.cjs'), D = '/home/user/liquid-glass/.work/out/hunt/r38-5'
module.exports = async ({ open, ok, settle }) => { const p = await open('mag/Lab', { width: 720, height: 520 }), t0 = Date.now()
  const set = (o) => p.evaluate((o) => L(o), o), put = async () => { await p.getByRole('button', { name: 'Magnify' }).press('Enter') }
  const fresh = (P) => p.evaluate((P) => L((o) => ({ ...o, c: 'mag', p: P, width: 620, above: 0, k: o.k + 1 })), P)
  for (const [n, from, how] of [['another picture', { rest: 2 }, { p: { children: 1 } }], ['words', { rest: 2 }, { p: { children: 2 } }], ['narrower', { rest: 2 }, { width: 300 }], ['size and zoom', { rest: 2 }, { p: { size: 2, zoom: 1 } }], ['detail', { rest: 2 }, { p: { detail: 1 } }], ['pushed down', { rest: 2 }, { above: 60 }]]) { if (Date.now() - t0 > 85000) break
    await fresh(from); await settle(p, 1200); await put(); await K.rest(p, null, 1500); await set(how); await K.rest(p, D + '/a.png', 1800)
    await p.evaluate(() => L((o) => ({ ...o, k: o.k + 1 }))); await settle(p, 1200); await put(); await K.rest(p, D + '/b.png', 1800); const n1 = K.pic(D + '/a.png', D + '/b.png'); ok(n, +n1.split(' ')[0] < 60, n1); if (+n1.split(' ')[0] > 60) for (const x of 'ab') require('fs').copyFileSync(`${D}/${x}.png`, `${D}/m-${n.replace(/ /g, '')}-${x}.png`) } await p.done() }
