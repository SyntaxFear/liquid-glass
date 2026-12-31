module.exports = async (x) => { const { open, ok, settle } = x, L = require('./lib.cjs')(x, 'ca1'), { step } = L
  const p = await open('car/Car', { nogl: true, width: 1280, height: 800, wait: 900 })
  const b = (n, o = {}) => p.getByRole('button', { name: n, ...o }), key = async (k) => { await b(k, { exact: true }).click(); await settle(p, 60) }
  const undo = () => b('Undo').filter({ hasText: 'Undo' }).first().click(), T = (n) => p.getByRole('tab', { name: n }).click()
  await step(p, 'parked', 0); const c = p.getByRole('combobox', { name: 'Where to' }); await c.click(); await step(p, 'keyboard'); for (const k of 'ba') await key(k); await step(p, 'ba'); await key('go'); await step(p, 'go', 400); await step(p, 'weather', 900)
  await c.click(); await settle(p, 300); await b('Delete', { exact: true }).click(); await step(p, 'one letter less'); await b('Put the keyboard away').click(); await step(p, 'left as it was')
  await b(/^Drive to/).click(); await step(p, 'ring'); await p.getByRole('menuitem', { name: 'Charge' }).click(); await step(p, 'fails', 1200); await b('Ask again').click(); await step(p, 'again', 1100); await undo(); await step(p, 'undo', 1100)
  await b('Quick settings').click(); await step(p, 'quick', 900); await b('Aeroplane mode').click(); await step(p, 'plane'); const s = p.getByRole('slider', { name: 'Volume' }), r = await s.boundingBox(); await p.mouse.move(r.x + r.width / 2, r.y + r.height / 2); await p.mouse.down(); await p.mouse.move(r.x + r.width / 2, r.y + r.height / 2 - 40, { steps: 6 }); await p.mouse.up(); await step(p, 'louder')
  await b('Night').click(); await step(p, 'night'); await b(/^Call/).click(); await step(p, 'call', 900); await b('Not now').click(); await step(p, 'not now')
  await b(/^Drive to/).click(); await settle(p, 500); await step(p, 'ring, no blue'); await p.getByRole('menuitem', { name: 'Snow' }).click(); await step(p, 'offline', 1200)
  L.sheet(6, 380); await p.done() }
