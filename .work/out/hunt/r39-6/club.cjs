const R = require('./rig.cjs')
module.exports = async ({ open, ok, settle }) => {
  const W = process.env.W ? { width: 390, height: 844, touch: true } : { width: 1000, height: 800 }, theme = process.env.DARK ? 'dark' : 'light', N = (process.env.W ?? '') + (process.env.DARK ?? '')
  const p = await open('club/Club', { ...W, theme, wait: 1500 }); await R.count(p); const hit = (l) => (process.env.W ? l.tap() : l.click()), b = (name, o) => p.getByRole('button', { name, ...o }), P = process.env.P
  if (P === 'photos') {
    await hit(b('Follow Harbour walkers')); await settle(p, 500); await hit(b(/^Like Kazbegi/)); await settle(p, 300); await hit(b(/^Like Batumi/)); await settle(p, 900); await hit(b('Add a photo')); await settle(p, 900); await hit(b('Add a photo')); await settle(p, 500); await hit(b('Remove the first')); await settle(p, 900); await p.evaluate(() => scrollTo(0, 260)); await R.fresh(p, ok, 'photos' + N)
  } else if (P === 'share') {
    await hit(b('Share')); await settle(p, 1500); await p.screenshot({ path: R.D + `/share${N}.png` }); await hit(b(/Omar Haddad/)); await settle(p, 2000); await p.screenshot({ path: R.D + `/omar${N}.png` }); await hit(b(/Copy link/)); await settle(p, 900); await hit(b(/Ana Beridze/)); await settle(p, 3000); ok('sent and shut', await p.getByRole('dialog').count() === 0); await R.fresh(p, ok, 'shared' + N)
  } else {
    await hit(p.getByText('Walkers', { exact: true }).last()); await settle(p, 900); await hit(b('I walked 20 km')); await settle(p, 900); await hit(b('I walked 20 km')); await settle(p, 1500); await hit(b('Yuki leaves')); await settle(p, 2000); await R.fresh(p, ok, 'walkers' + N)
  }
  await p.done()
}
