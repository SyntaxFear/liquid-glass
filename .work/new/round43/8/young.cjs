const { stale } = require('./h.cjs')
// (Any of these moments may be the one: the glass must be right after each.)
module.exports = async ({ open, ok, settle }) => { for (const s of (process.env.S ?? 'Card').split(' ')) for (const at of (process.env.AT ?? '50,60').split(',').map(Number)) {
  const p = await open('young/' + s, { width: 520, height: 620, wait: 2500, quiet: true }); await p.evaluate((at) => { window.AT = at; window.act() }, at); await settle(p, 3000)
  const [n, m] = await stale(p, settle, process.env.PIC ? __dirname + '/pic-' + s : 0); ok(`${s}, told again after ${at} ms`, n < 60, `${n} px off, most ${m}`); await p.done() } }
