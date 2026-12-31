module.exports = async (x) => { const { open, settle } = x, L = require('./lib.cjs')(x, 'gymg'), { step } = L
  const p = await open('gym/Gym', { width: 900, height: 700, wait: 2500, theme: process.env.T || 'dark' }), b = (n) => p.getByRole('button', { name: n })
  await b('Start').click(); await p.evaluate(() => pulse(151)); await settle(p, 1500); await b('Lap').click(); await step(p, 'today', 1500); await b('Change the rest').click(); await step(p, 'sheet', 2500); await p.keyboard.press('Escape'); await settle(p, 1200); await p.getByRole('link', { name: 'Music' }).click(); await settle(p, 900); await p.getByText('Cool Down').last().click(); await step(p, 'music', 1500)
  L.sheet(2, 900); await p.done() }
