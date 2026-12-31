module.exports = async (x) => { const { open, settle } = x, tag = 'g3', L = require('./lib.cjs')(x, tag), { step } = L
  let p = await open('food/Food', { nogl: true, width: 700, height: 560, wait: 1500 }); await step(p, 'plain'); await p.done()
  p = await open('food/Food', { width: 700, height: 560, wait: 2500 }); await p.getByRole('button', { name: 'Order something' }).click(); await settle(p, 1500); await p.getByRole('button', { name: 'Order something' }).click(); await step(p, 'glass', 2500); await p.getByRole('button', { name: /^Kitchen/ }).click(); await step(p, 'menu', 1500); await p.keyboard.press('Escape'); await settle(p, 800); await p.getByRole('button', { name: /^Dumplings/ }).click(); await step(p, 'open', 1800); await p.done()
  L.sheet(2, 700) }
