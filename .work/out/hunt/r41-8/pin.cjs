const { stale } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => { for (const s of (process.env.S ?? 'Faq Details Notice Panels Shop ShopFoot Late Wrapped Keyed KeyedFade KeyedPhoto Cover Theme').split(' ')) {
  const p = await open('pin/' + s, { width: +(process.env.W ?? 520), height: 620, theme: process.env.TH ?? 'light', wait: 1200, quiet: true }); await p.evaluate(() => window.act()); await settle(p, +(process.env.MS ?? 2000))
  const [n, m] = await stale(p, settle, process.env.PIC ? __dirname + '/pic-' + s : 0); ok(`${s}: at rest the glass shows what lies behind it`, n < 60, `${n} px off, most ${m}`); await p.done() } }
