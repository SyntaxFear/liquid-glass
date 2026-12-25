// a press on the box before a row: does it tick?
const { mk } = require('./u.cjs')
module.exports = async ({ open }) => { const h = await open('mail', {}), { click, p } = mk(h)
  const cb = p.getByRole('checkbox', { name: 'Choose Mei Chen', exact: true }).first(); const q = await h.mid(cb)
  await click(cb); await h.wait(300); console.log('ticked', await p.locator('input:checked').count(), '| letter open:', await p.locator('h2').first().innerText(), '| under the pointer:', await p.evaluate(({ x, y }) => { const e = document.elementFromPoint(x, y); return e.tagName + ' ' + (e.innerText ?? '').slice(0, 12) }, q))
  await cb.focus(); await p.keyboard.press('Space'); await h.wait(300); console.log('by Space: ticked', await p.locator('input:checked').count()); await h.close() }
