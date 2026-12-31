module.exports = async (x) => { const { open, ok, settle } = x, L = require('./lib.cjs')(x, 'st3'), { step } = L
  const p = await open('studio/Studio', { width: 700, height: 860, wait: 2500, theme: 'dark' })
  const b = (n, o = {}) => p.getByRole('button', { name: n, ...o }), tab = async (n) => { await p.getByRole('tab', { name: n }).click(); await settle(p, 1800) }
  const m = await p.getByRole('slider', { name: 'Camera' }).boundingBox(); const cx = m.x + m.width / 2, cy = m.y + m.height / 2; await p.mouse.move(cx, cy); await p.mouse.down(); await p.mouse.move(cx + 40, cy - 20, { steps: 4 }); await step(p, 'held', 1200); await p.mouse.up(); await p.getByText('Dark').click(); await step(p, 'light', 1200)
  await tab('Plan'); await step(p, 'plan'); await tab('Setup'); await b(/Kept until/).click(); await step(p, 'months', 1500); L.sheet(4, 700); await p.done() }
