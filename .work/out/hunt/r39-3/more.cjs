const L = require('./lib39.cjs')
module.exports = async ({ open, ok, settle }) => {
  const theme = process.env.T ?? 'light', ph = process.env.PH, o = ph ? { theme, width: 390, height: 1100, touch: true } : { theme, width: 1280, height: 800 }
  const p = await open('more/Trip', { ...o, wait: 2500 }), hit = (l) => (ph ? l.tap() : l.click()), b = (n) => p.getByRole('button', { name: n, exact: true })
  await hit(b('Download')); await hit(b('Photo')); await settle(p, 900); if (!process.env.SAY) await hit(p.getByRole('button', { name: /Apply/ })); await hit(b('Notice')); await settle(p, 900); await hit(b('Part')); await settle(p, 1500)
  if (!process.env.SAY) { await hit(b('Part')); await settle(p, 1500) }
  await settle(p, 4000)
  await L.used(p, 'more/Trip', o, { photo: 1, notice: true, part: process.env.SAY ? 'say' : 'plan', took: !process.env.SAY }, `more-${theme}${ph ?? ''}${process.env.SAY ? '-say' : ''}`); await p.done()
}
