const { stale } = require('./h.cjs')
// The first question is pressed with the mouse; then the second; then it is closed.
module.exports = async ({ open, ok, settle }) => { for (const s of (process.env.S ?? 'Pills Tiled').split(' ')) {
  const p = await open('faq/' + s, { width: +(process.env.W ?? 520), height: 620, theme: process.env.TH ?? 'light', wait: 1200, quiet: true })
  for (const [i, step] of [['When do you open?', 'opened'], ['Where are you?', 'the next']].entries()) {
    await p.getByRole('button', { name: step[0] }).click(); await p.mouse.move(510, 610); await settle(p, 2500)
    const [n, m] = await stale(p, settle, process.env.PIC ? `${__dirname}/pic-${process.env.PIC}-${s}-${i}` : 0); ok(`${s}, ${step[1]}: no ghost in the glass at rest`, n < 60, `${n} px off, most ${m}`) }
  await p.done() } }
