module.exports = async (x) => { const { open, ok, settle } = x, L = require('./lib.cjs')(x, 'ca5'), { step } = L
  const p = await open('car/Car', { theme: 'light', width: 900, height: 760, wait: 1500 })
  const b = (n, o = {}) => p.getByRole('button', { name: n, ...o })
  await b(/^Drive to/).click(); await settle(p, 900); await p.getByRole('menuitem', { name: 'Snow' }).click(); await step(p, 'snow', 1800); await b(/^Drive to/).click(); await step(p, 'ring', 1300); await p.keyboard.press('Escape'); await p.getByRole('combobox', { name: 'Where to' }).click(); await step(p, 'keyboard', 1300); await p.keyboard.press('Escape')
  await p.getByRole('tab', { name: 'Car' }).click(); await step(p, 'car', 1500); await b('Quick settings').click(); await step(p, 'quick', 1500); await b('Night').click(); await p.keyboard.press('Escape'); await settle(p, 500); await p.keyboard.press('Escape'); await step(p, 'night', 1600)
  L.sheet(3, 680); await p.done() }
