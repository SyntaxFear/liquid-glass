module.exports = async (x) => { const { open, ok, settle } = x, theme = process.env.TH ?? 'light', L = require('./lib.cjs')(x, 'wedg' + theme), { step } = L
  const p = await open('wed/Wed', { theme, width: 900, height: 700, wait: 1500 }), b = (n, o = {}) => p.getByRole('button', { name: n, ...o })
  await p.mouse.move(560, 200); await b(/Language/).click(); await step(p, 'menu', 1200); await p.keyboard.press('Escape'); await settle(p, 500); await p.evaluate(() => document.querySelector('figure').scrollIntoView({ block: 'center' })); await step(p, 'said', 1500); await b('Come in').click(); await step(p, 'door', 1200)
  L.sheet(3, 660); await p.done() }
