module.exports = async (x) => { const { open, ok, settle } = x, L = require('./lib.cjs')(x, 're3'), { step } = L
  const p = await open('repair/Repair', { nogl: true, width: 1280, height: 860, wait: 900 })
  const b = (n, o = {}) => p.getByRole('button', { name: n, ...o })
  const pick = async (l, n) => { await p.getByRole('combobox', { name: l }).click(); await settle(p, 700); await p.getByRole('option', { name: n, exact: true }).click() }
  await b(/Nino/).click(); await settle(p, 500)
  await b('Start', { exact: true }).click(); await settle(p, 1100); await b('Lap').click(); await settle(p, 600); await b('Lap').click(); await step(p, 'laps')
  await b('All jobs').click(); await step(p, 'left running', 1200); await b(/Nino/).click(); await step(p, 'back')
  await b('Stop').click(); await step(p, 'stopped'); const shown = await p.getByRole('timer').textContent(); console.log('shown', shown)
  await b('Start', { exact: true }).click(); await settle(p, 300); await p.evaluate(() => { const s = document.querySelector('[role=switch]'); s.click() }); await step(p, 'dark while running'); await b('Stop').click(); await b('Reset').click(); await step(p, 'reset')
  await pick('Where it is', 'Fetched'); await step(p, 'asked'); await b('No', { exact: true }).click(); await step(p, 'no'); await pick('Where it is', 'Ready'); await step(p, 'ready'); await pick('Where it is', 'Fetched'); await step(p, 'fetched')
  await b('Undo').filter({ hasText: 'Undo' }).first().click(); await step(p, 'undone')
  await b('Note.md').click(); await step(p, 'note', 900); await b(/Next/).click(); await step(p, 'csv', 900); await b(/Delete Bill/).click(); await step(p, 'deleted last', 900); await b(/Delete Note/).click(); await step(p, 'deleted', 900); await b('Undo').filter({ hasText: 'Undo' }).first().click().catch((e) => console.log('undo not reached')); await step(p, 'undo'); 
  await p.keyboard.press('Escape'); await step(p, 'shut', 900)
  const s = p.locator('main svg[aria-label^="A bicycle"]'); await s.scrollIntoViewIfNeeded(); const r = await s.boundingBox(); const line = async (dx) => { await p.mouse.move(r.x + dx, r.y + 40); await p.mouse.down(); for (let i = 0; i < 12; i++) await p.mouse.move(r.x + dx + i * 4, r.y + 40 + i * 8); await p.mouse.up(); await settle(p, 150) }
  await line(40); await line(120); await line(200); await step(p, 'three lines'); await p.locator('main').getByRole('button', { name: 'Undo', exact: true }).first().click(); await step(p, 'two'); await b('Put with the files').click(); await step(p, 'put'); await b(/^Mark.png/).click(); await step(p, 'mark', 900); await p.keyboard.press('Space'); await step(p, 'shut again', 900)
  await p.getByRole('link', { name: 'Numbers' }).click(); await step(p, 'numbers', 900); const c = p.locator('[role=slider]').first(); const q = await c.boundingBox(); console.log('chart', q)
  await p.mouse.move(q.x + q.width / 2, q.y + q.height * .4); await step(p, 'over'); await p.getByRole('tab', { name: 'Month' }).or(p.getByRole('radio', { name: 'Month' })).first().click(); await step(p, 'month', 900); await p.getByRole('radio', { name: 'Today' }).or(p.getByRole('tab', { name: 'Today' })).first().click(); await step(p, 'today', 900)
  await p.getByRole('link', { name: 'Jobs' }).click(); await b(/Nino/).click(); await step(p, 'the drawing is back')
  L.sheet(6, 360); await p.done() }
