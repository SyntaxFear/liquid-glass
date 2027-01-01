const L = require('./lib.cjs')
module.exports = async ({ open, ok }) => { for (const ms of [60, 120, 180, 250, 300, 400]) { const p = await open('tl/List', { nogl: true, width: 390, height: 800, touch: true }); const F = await L.finger(p)
  const at = async (n) => { const b = await p.getByRole('option', { name: n }).boundingBox(); return [b.x + 60, b.y + b.height / 2] }
  const a = await at('City'), b = await at('Total'), c = await at('Date'); await F.tap(...a, 30); await p.waitForTimeout(ms); await F.tap(...b, 30); await p.waitForTimeout(ms); await F.tap(...c, 30); await p.waitForTimeout(700)
  const s = await L.said(p), n = await p.getByRole('option', { selected: true }).count(); ok(`three rows ticked one after the other, ${ms} ms apart`, !s && n === 3, `told "${s}", ticked ${n}`); await p.done() } }
