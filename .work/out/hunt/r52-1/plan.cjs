module.exports = async (x) => { const { open, settle } = x, L = require('./lib.cjs')(x, 'plan' + (process.env.PATCH ? 'P' : '')), { step } = L
  const p = await open('plan/Classes', { width: 700, height: 440, wait: 1200 }); const r = await p.getByRole('button').first().boundingBox()
  for (const [n, a, c] of [['ships', .29, .43], ['doors', .16, .72], ['blue', .7, .7]]) { await p.mouse.move(r.x + r.width * a - 9, r.y + r.height * c); await p.mouse.move(r.x + r.width * a, r.y + r.height * c, { steps: 4 }); await step(p, n, 1200) }
  const q = await open('plan/Under', { width: 700, height: 440, wait: 2500 }); await step(q, 'card', 300); L.sheet(2, 700); await p.done(); await q.done() }
