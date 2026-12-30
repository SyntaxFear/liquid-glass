module.exports = async ({ open, ok, settle }) => {
  const p = await open('gl/Page', { quiet: true, theme: process.env.TH || 'light', width: 1100, height: 900 }); const q = (f, a) => p.evaluate(f, a)
  const T = async () => { await q(() => { Object.assign(cnt, { raf: 0, mut: 0 }); window.muts = {} }); await settle(p, 3000); return q(() => [cnt.raf, cnt.mut, JSON.stringify(muts).slice(0, 200)]) }
  for (const [n, s] of [['island', { open: true }], ['transfer', {}], ['scatter', { open: true }], ['magrest', {}], ['pdf', {}]]) { await q(([n, s]) => put({ names: [n], s }), [n, s]); await settle(p, 7000); console.log('left alone in sight', n, await T()); await p.screenshot({ path: `${__dirname}/gl-${process.env.TH || 'light'}-${n}.png` }); await q(() => put({ names: [] })); await settle(p, 600) }
  await p.done()
}
