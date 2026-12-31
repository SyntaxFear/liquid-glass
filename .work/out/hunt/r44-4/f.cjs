const { J, slow } = require('./lib.js')
module.exports = async ({ open, ok, settle }) => { for (const rate of [4]) for (const s of ['Transition', 'Deferred']) { const p = await open('a/Fol' + s, { nogl: true }); await slow(p, rate); const bx = await p.locator('[aria-pressed]').boundingBox(); let bad = 0, d = []
  for (let r = 0; r < 7; r++) for (const n of [2, 3]) { const was = await p.evaluate(() => window.on); await p.evaluate(() => (window.fol = [])); for (let i = 0; i < n; i++) { await p.mouse.click(bx.x + 20, bx.y + 15); await settle(p, 80) } await settle(p, 450); const e = await p.evaluate(() => [window.on, window.fol]); if (e[0] !== (n % 2 ? !was : was)) { bad++; d.push(e[1]) } }
  ok(`${s} ${rate}x: none of 20 lost`, !bad, bad + ' ' + J(d)); await p.done() } }
