const D = '/home/user/liquid-glass/.work/out/hunt/r58-6'
module.exports = async (x) => {
  const { open, ok, settle } = x, T = !!process.env.TOUCH, N = T ? 'wt' : 'wm'
  const p = await open('wind/App', { nogl: true, width: T ? 390 : 1280, height: T ? 844 : 860, touch: T })
  const { pic, step, b } = require(D + '/lib.cjs')(x, p, N), go = (l) => T ? l.tap() : l.click()
  const row = (n) => p.getByRole('row', { name: n })
  await settle(p, 900); await pic(1)
  await step('open S2 (fails)', () => go(row(/Turbine S2/).getByText('Turbine S2')), 1200); await pic(2)
  await step('S2 again', () => go(row(/Turbine S2/).getByText('Turbine S2')), 1300)
  await step('blades', () => go(row(/Blades/).getByText('Blades')), 700)
  await step('tick S2', () => go(row(/Turbine S2/).getByRole('checkbox')), 500); await pic(3)
  await step('untick blade 2', () => go(row(/Blade 2/).getByRole('checkbox')), 500)
  await step('plan', () => go(b(/Plan a visit/)), 1000); await step('early', () => go(b('Book the boat')), 800); await pic(4)
  await step('what', async () => { const i = p.getByRole('textbox', { name: 'What for' }); await go(i); await i.fill('Gearbox') })
  await step('mark', () => go(b(/Mark/)), 900); await pic(5); await step('cog', () => go(p.getByRole('gridcell', { name: /cog wheel/ }).first()), 900)
  await step('hour', async () => { const w = p.getByRole('listbox', { name: 'Hour' }); await w.focus(); await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowDown') }, 900); await pic(6)
  await step('book', () => go(b('Book the boat')), 1300); await pic(7); await step('again', () => go(b('Book the boat')), 1600); await pic(8)
  await step('bell', () => go(b(/Notifications/)), 900); await pic(9); await step('shut', () => p.keyboard.press('Escape'), 700)
  await step('listen', () => go(b(/Listen to/).or(p.getByRole('combobox', { name: /Listen/ })).first()), 800); await step('S2', () => go(p.getByRole('option', { name: 'S2' })), 1500); await pic(10)
  await step('find', async () => { const i = p.getByRole('searchbox').or(p.getByPlaceholder('Find a value')).first(); await go(i); await i.fill('warm') }, 700); await pic(11)
  await step('grow', () => p.evaluate(() => grow()), 500); await step('esc', () => p.keyboard.press('Escape'), 500); await pic(12)
  await p.done()
}
