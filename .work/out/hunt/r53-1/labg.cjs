module.exports = async (x) => { const { open, ok, settle } = x, L = require('./lib.cjs')(x, 'labg'), { step } = L
  const p = await open('lab/Lab', { theme: 'dark', width: 860, height: 760, wait: 2000 }), b = (n, o = {}) => p.getByRole('button', { name: n, ...o })
  await step(p, 'door', 0); await b(/Card/).click(); await settle(p, 2200); const r = await p.getByRole('slider', { name: /Growth/ }).boundingBox(); await p.mouse.move(r.x + 300, r.y + 120, { steps: 3 }); await step(p, 'plot', 1500)
  await p.getByText('Dish 2', { exact: true }).last().click(); await settle(p, 900); const q = await p.locator('[data-drawer-no-drag]').first().boundingBox(); await p.mouse.move(q.x + 100, q.y + 80); await p.mouse.down(); await p.mouse.move(q.x + 170, q.y + 50, { steps: 4 }); await step(p, 'held', 900); await p.mouse.up(); await b('20°').click(); await step(p, 'heat', 2500)
  L.sheet(2, 860); await p.done() }
