module.exports = async (x) => { const { open, ok, settle } = x, L = require('./lib.cjs')(x, 'fire1'), { step } = L
  const p = await open('fire/Fire', { nogl: true, width: 1280, height: 800, wait: 300 }), b = (n, o = {}) => p.getByRole('button', { name: n, ...o }), go = (n) => p.getByRole('link', { name: n }).click()
  await step(p, 'listening', 0); await settle(p, 800); await b(/Smoke/).or(p.getByText('Smoke in a kitchen')).first().click(); await step(p, 'sheet')
  await b('Send them').click(); await step(p, 'too early')
  await b(/Where/).first().click(); await step(p, 'cascader'); await p.getByRole('option', { name: 'Old Town' }).click(); await settle(p, 400); await p.getByRole('option', { name: 'Mill Street' }).click(); await step(p, 'fails', 900); await b('Retry').click(); await step(p, 'retry', 900); await p.getByRole('option', { name: 'Mill Street 9' }).click(); await step(p, 'chosen')
  const m = p.getByRole('listbox', { name: 'Minutes' }), r = await m.boundingBox(); await p.mouse.move(r.x + r.width / 2, r.y + r.height / 2); await p.mouse.wheel(0, 120); await step(p, 'wheel', 900); await p.mouse.down(); await p.mouse.move(r.x + r.width / 2, r.y + r.height / 2 - 70, { steps: 8 }); await p.mouse.up(); await step(p, 'drag', 1500)
  await b('Send them').click(); await step(p, 'sent', 1300); await go('Procedure'); await step(p, 'procedure', 900)
  await b('Fire out?').click(); await step(p, 'fire out', 900); await b(/No: Back/).click(); await step(p, 'back up', 900)
  await go('Crew'); await step(p, 'crew', 900); await p.getByRole('treeitem', { name: /Yuki/ }).click(); await step(p, 'yuki', 900)
  await p.getByRole('combobox', { name: 'Crew' }).or(b(/^Crew/)).last().click(); await settle(p, 500); await p.getByRole('option', { name: 'Crew B' }).click(); await step(p, 'moved', 1300)
  const h = b(/Hold to send/), hold = async () => { const q = await b(/Hold to send|No line/).boundingBox(); await p.mouse.move(q.x + 40, q.y + 12); await p.mouse.down(); await settle(p, 1500); await p.mouse.up() }
  await h.scrollIntoViewIfNeeded(); await hold(); await step(p, 'no line', 900); await hold(); await step(p, 'home', 1300); await b('Undo').click(); await step(p, 'undo', 1300)
  await p.getByText('Night').click(); await step(p, 'night'); await go('Log'); await step(p, 'log'); await go('Radios'); await step(p, 'radios'); await b('Charge Yuki Tanaka').click(); await step(p, 'charging'); await b('Take off Yuki Tanaka').click(); await step(p, 'off', 1200)
  L.sheet(5, 480); await p.done() }
