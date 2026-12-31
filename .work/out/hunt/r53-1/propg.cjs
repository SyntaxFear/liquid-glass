module.exports = async (x) => { const { open, ok, settle } = x, L = require('./lib.cjs')(x, 'propg'), { step } = L
  const p = await open('prop/Prop', { theme: 'light', width: 800, height: 800, wait: 1800 }), b = (n) => p.getByRole('button', { name: n })
  await b('The last one').click(); await step(p, 'last', 2000); await b(/^House/).last().click(); await step(p, 'house', 5000); await p.keyboard.press('Escape'); await settle(p, 1500); await p.getByRole('radio', { name: 'team' }).click(); await step(p, 'team', 2500)
  L.sheet(3, 660); await p.done() }
