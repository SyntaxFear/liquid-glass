const { stale } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => { for (const s of (process.env.S ?? 'Shell Deep Order Sorted Class FadeIn FadeFirst Cross CrossKeys Track Later Frames Instant Srcset Poster SvgImage Nested').split(' ')) {
  const p = await open('gap/' + s, { width: 520, height: 620, theme: process.env.TH ?? 'light', wait: 1200 }); await p.evaluate(() => window.act()); await settle(p, 2000)
  const [n, m] = await stale(p, settle, process.env.PIC ? __dirname + '/pic-' + s : 0); ok(`${s}: at rest the glass shows what lies behind it`, n < 60, `${n} px off, most ${m}`); await p.done() } }
