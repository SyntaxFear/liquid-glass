const R = require('./rig.cjs')
module.exports = async ({ open, ok, settle }) => {
  const W = process.env.W ? { width: 390, height: 844, touch: true } : { width: 1000, height: 800 }, theme = process.env.DARK ? 'dark' : 'light', N = (process.env.W ?? '') + (process.env.DARK ?? '')
  R.t('ready'); const p = await open('home/Home', { ...W, theme, nogl: !!process.env.NOGL, wait: 1500 }); await R.count(p); R.t('open')
  const hit = (l) => (process.env.W ? l.tap() : l.click()), b = (name, o) => p.getByRole('button', { name, ...o }), front = () => p.locator('[data-front]').innerText()
  const P = process.env.P
  if (P === 'call') {
    await hit(b('Let Mina call')); await settle(p, 1500); await p.screenshot({ path: R.D + `/home-ring${N}.png` })
    await hit(b('Answer', { exact: true })); await settle(p, 3000); await p.screenshot({ path: R.D + `/home-run${N}.png` })
    const said = await b(/Call with Mina/).first().getAttribute('aria-label'); console.log('name', said)
    await hit(b(/^Music/)); await settle(p, 2200); await p.screenshot({ path: R.D + `/home-two${N}.png` })
    await hit(b(/Now playing/)); await settle(p, 1500); await p.screenshot({ path: R.D + `/home-song${N}.png` })
    await hit(b('Stop the song')); await settle(p, 1500); ok('song gone', await b(/Now playing/).count() === 0)
    await hit(b(/Call with Mina/).first()); await settle(p, 1200); await hit(b('Hang up')); await settle(p, 1500); ok('all gone', await b(/Mina Okafor|Call with/).count() === 0)
    await R.fresh(p, ok, 'home-call' + N)
  } else {
    await hit(b('Add Mumbai')); await settle(p, 700)
    await R.gone(p, 'Tokyo', !!process.env.W); await settle(p, 1200)
    ok('bare clocks follow', await p.getByText('New York', { exact: true }).count() === 2, String(await p.getByText('New York', { exact: true }).count()))
    await hit(b(/^Notes/)); await settle(p, 700); await hit(b('Close Notes')); await settle(p, 700); ok('front', await front() === 'Nothing is open')
    await hit(b('Next wallpaper')); if (P === 'night') { await settle(p, 500); await hit(b('Next wallpaper')) } await settle(p, 1500); await R.fresh(p, ok, `home-${P}${N}`)
    console.log('idle draws, clocks ticking', await R.draws(p, 2500))
  }
  await p.done()
}
