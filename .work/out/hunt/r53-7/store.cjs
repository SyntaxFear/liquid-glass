const D = '/home/user/liquid-glass/.work/out/hunt/r53-7'
module.exports = async (x) => {
  const { open, ok, settle } = x
  const p = await open('hall/App', { nogl: true, width: process.env.PHONE ? 390 : 1100, height: 900, touch: !!process.env.PHONE })
  const N = process.env.PHONE ? 'sm' : 'st', { pic, foc, step, b } = require(D + '/lib.cjs')(x, p, N)
  const go = (l) => process.env.PHONE ? l.tap() : l.click(), PH = process.env.PHONE
  await step('market', () => go(p.getByRole('radio', { name: 'Market' })), 1200)
  const c = p.getByRole('slider', { name: 'Price of a kilo' }), B = await c.boundingBox(), at = async (f) => { const q = [B.x + B.width * f, B.y + 100]; PH ? await p.touchscreen.tap(...q) : await p.mouse.move(...q) }
  await step('read last', () => at(.985), 700); await pic(1); await settle(p, 2200); await pic(2); console.log(await c.getAttribute('aria-valuetext'))
  await step('10 days', () => go(p.getByRole('radio', { name: '10 days' })), 1200); await pic(3)
  await step('read, keys', async () => { await c.focus(); await p.keyboard.press('End'); await settle(p, 300); await p.keyboard.press('ArrowLeft') }); console.log(await c.getAttribute('aria-valuetext')); await step('40', () => go(p.getByRole('radio', { name: '40 days' })), 1200); await pic(4)
  await step('empty', () => go(b('Empty the hall')), 1000); await pic(5)
  await step('store', () => go(p.getByRole('radio', { name: 'Store' })), 700)
  const row = (n) => p.getByRole('row', { name: n }), open_ = (n) => go(row(n).getByText(n, { exact: true }))
  await step('cellar fails', () => open_('Cellar'), 1200); await pic(6); await step('again', () => open_('Cellar'), 1300); await pic(7)
  await step('tick cellar', () => go(row(/^.*Cellar/).first().getByRole('checkbox'))); await step('loft', () => open_('Loft'), 700); await step('shelf', () => go(p.getByRole('checkbox', { name: /Shelf 1/ }))); await pic(8)
  await step('sell', () => go(b(/^Sell/)), 900); await pic(9)
  await p.done()
}
