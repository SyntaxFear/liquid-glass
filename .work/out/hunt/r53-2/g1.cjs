// real glass, light and dark
module.exports = async (x) => { const { open, settle } = x, tag = 'g1', L = require('./lib.cjs')(x, tag), { step } = L
  const p = await open('fire/Station', { width: 1100, height: 760, wait: 2500 }), b = (n, o = {}) => p.getByRole('button', { name: n, ...o })
  await p.evaluate(() => { alarm('a1', 'Smoke', 'Quay 4', false); alarm('a2', 'Water', 'Mill Lane', false) }); await step(p, 'two', 2500)
  await b('Magnify the map').click({ position: { x: 300, y: 220 } }); await step(p, 'lens', 1500); await b('Night').click(); await step(p, 'dark', 1500); await b('Apps').click(); await step(p, 'apps', 1800); await p.keyboard.press('Escape'); await settle(p, 900); await b(/^Station/).click(); await step(p, 'stations', 1800)
  L.sheet(3, 760); await p.done() }
