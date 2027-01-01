const D = '/home/user/liquid-glass/.work/out/hunt/r58-6'
module.exports = async (x) => {
  const { open, settle } = x, T = !!process.env.TOUCH
  const p = await open('more/Desk', { nogl: true, width: T ? 390 : 900, height: 1000, touch: T }); const { pic, step, b } = require(D + '/lib.cjs')(x, p, 'mo'), go = (l) => T ? l.tap() : l.click()
  await pic(1); await step('bills', () => go(b(/Icon of Bills/)), 800); await step('moon', () => go(p.getByRole('gridcell', { name: 'moon' })), 800); await step('plans', () => go(b(/Icon of Plans/)), 800); await pic(2); await step('snow', async () => { const i = p.getByRole('combobox').last(); await go(i); await i.fill('snow fl'); await i.press('Enter') }, 800)
  for (const ks of [['7', 'Decimal point', '4', '5', 'Times', '2', 'Equals'], ['5', 'Divided by', '4']]) { await step(ks.join(), async () => { for (const k of ks) await go(b(k)) }, 400); await step('put', () => go(b('Put it on the bill')), 700) } await pic(3)
  await step('fresh start: 3 +', async () => { for (const k of ['3', 'Plus', '1', 'Equals', 'Equals']) await go(b(k)) }, 400)
  for (const d of ['Tue', 'Wed', 'Mon', 'Wed']) { await step(d, () => go(p.getByRole('radio', { name: d })), 1100); await pic(d) }
  await p.done()
}
