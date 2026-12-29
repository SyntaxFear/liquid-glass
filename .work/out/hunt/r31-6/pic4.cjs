const D = __dirname
module.exports = async ({ open, ok, settle }) => { const theme = process.env.TH; const shot = (p, n) => p.screenshot({ path: `${D}/p-${n}-${theme}.png` })
  let p = await open('five/Call', { theme, width: 460, height: 460 }); await p.getByRole('combobox').click(); await p.keyboard.type('new'); await settle(p, 700); await shot(p, 'call'); await p.done()
  p = await open('five/Visa', { theme, width: 460, height: 460 }); await p.getByRole('combobox', { name: 'Country' }).click(); await settle(p, 700); await shot(p, 'visa'); await p.done()
  p = await open('five/Move', { theme, width: 460, height: 720 }); await p.getByRole('option', { name: '10:00' }).click(); await settle(p, 400); await shot(p, 'move'); await p.done()
  p = await open('five/Bill', { theme, width: 390, height: 720, touch: true }); for (const n of ['8', '4', '+', '1', '0', '%']) await p.locator(`[data-glass-key="${n}"]`).tap(); await settle(p, 400); await shot(p, 'bill'); await p.done()
  ok('shot', true) }
