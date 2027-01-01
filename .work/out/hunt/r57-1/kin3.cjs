module.exports = async (x) => { const { open, settle } = x, L = require('./lib.cjs')(x, 'kin3'), { step } = L
  const p = await open('kin/Kin', { width: 1100, height: 800, wait: 2500 }), b = (n, o = {}) => p.getByRole('button', { name: n, ...o })
  await b(/^Mariam/).click(); await step(p, 'card', 1500); await b('Open the record').click(); await step(p, 'rec', 2500); await p.getByRole('button', { name: /Found in/ }).click(); await step(p, 'casc', 1800); await p.keyboard.press('Escape'); await b('Dark').click(); await p.evaluate(() => scrollTo(0, 260)); await step(p, 'dark', 2500)
  L.sheet(2, 1000); await p.done() }
