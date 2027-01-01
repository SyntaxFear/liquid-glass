module.exports = async (x) => { const { open, ok, settle } = x, L = require('./lib.cjs')(x, 'pipg'), { step } = L
  const p = await open('pipes/App', { width: 900, height: 800, wait: 2500 })
  const j = await p.getByRole('slider', { name: 'Drive' }).boundingBox(), cx = j.x + j.width / 2, cy = j.y + j.height / 2
  await p.mouse.move(cx, cy); await p.mouse.down(); await p.mouse.move(cx - 35, cy + 30, { steps: 3 }); await step(p, 'held', 250); await p.mouse.up(); await settle(p, 1500)
  if (await p.getByRole('button', { name: 'Go on' }).count()) await p.getByRole('button', { name: 'Go on' }).click(); await settle(p, 1500)
  await p.getByRole('button', { name: 'Charge' }).click(); await step(p, 'charge', 2500)
  await p.getByRole('tab', { name: 'Crew' }).click(); await settle(p, 1500); await p.getByText('Tom Achterberg').click(); await step(p, 'tom', 2500)
  await p.getByRole('tab', { name: 'Shift' }).click(); await step(p, 'shift', 3500)
  L.sheet(2, 1000); await p.done() }
