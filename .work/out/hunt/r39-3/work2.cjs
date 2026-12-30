const L = require('./lib39.cjs')
module.exports = async ({ open, ok, settle }) => {
  const theme = process.env.T ?? 'light', ph = process.env.PH, o = ph ? { theme, width: 390, height: 1500, touch: true } : { theme, width: 1280, height: 860 }
  const p = await open('work/Work', { ...o, wait: 2500 }); await L.count(p)
  const hit = (l) => (ph ? l.tap() : l.click()), name = (x) => p.getByRole('button', { name: x }), T = Date.now(), log = (...a) => console.log(`  ${((Date.now() - T) / 1000).toFixed(0)}s`, ...a)
  if (process.env.WS) { await hit(name(/^Workspace/)); await settle(p, 900); await hit(p.getByRole('menuitemradio', { name: /North/ })); await settle(p, 1500) }
  await hit(p.getByRole('button', { name: /^Month/ })); await settle(p, 900); await hit(p.getByRole('dialog').getByText('Mar', { exact: true })); await settle(p, 900)
  await hit(name(/^Reply/).last()); await p.keyboard.type('Good news'); await hit(name('Send').last()); await settle(p, 1300)
  await hit(name(/1 reply/).first()); await settle(p, 700)
  if (process.env.TH) await hit(name(/Switch to/))
  await settle(p, 3500); log('idle', await L.idle(p)); await hit(name('Keep')); const st = JSON.parse(await p.evaluate(() => window.state)); await hit(name(/1 reply/).first()); await settle(p, 1000)
  await L.used(p, 'work/Work', process.env.TH ? { ...o, theme: theme === 'light' ? 'dark' : 'light' } : o, st, `work2-${theme}${ph ?? ''}-end`)
  await p.done()
}
