module.exports = async (x) => { const { open, ok, settle } = x, L = require('./lib.cjs')(x, 'yardg'), { step } = L
  const p = await open('yard/Yard', { width: 1000, height: 760, wait: 1800, theme: process.env.T || 'dark' }), b = (n, o = {}) => p.getByRole('button', { name: n, ...o })
  await b('Try the pump').click(); await settle(p, 500); await b('Start it').click(); await step(p, 'pump', 1500); await b('Bilge pump').first().click(); await step(p, 'island', 1500); await p.keyboard.press('Escape'); await settle(p, 800); await b('Berth controls').click(); await step(p, 'popover', 1500); await p.keyboard.press('Escape'); await settle(p, 600); await b(/^Mia/).click(); await step(p, 'story', 2000)
  L.sheet(2, 1000); await p.done() }
