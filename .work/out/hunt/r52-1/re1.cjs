module.exports = async (x) => { const { open, ok, settle } = x, L = require('./lib.cjs')(x, 're1'), { step } = L
  const p = await open('repair/Repair', { nogl: true, width: 1280, height: 860, wait: 200 })
  const b = (n, o = {}) => p.getByRole('button', { name: n, ...o })
  await step(p, 'loading', 0); await step(p, 'jobs', 900)
  await b('Take one in').click(); await step(p, 'sheet', 900)
  await b('Take in', { exact: true }).click(); await step(p, 'sent early', 900)
  const key = async (k) => { await p.locator('[role=dialog]').getByRole('button', { name: k, exact: true }).click(); await settle(p, 40) }
  await p.getByRole('textbox', { name: 'Name' }).click(); for (const c of ['v', 'e', 'r', 'a']) await key(c); await step(p, 'typed')
  await p.getByRole('textbox', { name: 'Phone' }).click(); await b(/^(123|More|Numbers|\?123|.*[Ss]igns.*)$/).first().click().catch((e) => console.log('no more key')); await settle(p, 300); for (const c of '555222') await key(c); await step(p, 'phone half')
  await b('Take in', { exact: true }).click(); await step(p, 'half sent', 900)
  for (const c of '3344') await key(c); await step(p, 'phone')
  await p.getByRole('textbox', { name: 'Serial number' }).click(); for (const c of '01112222') await key(c); await step(p, 'serial')
  await b(/What it is/).or(p.getByRole('combobox', { name: 'What it is' })).first().click(); await settle(p, 700); await p.getByRole('option', { name: 'Frame' }).click(); await step(p, 'frame')
  const s = p.locator('[role=dialog] svg[aria-label^="A bicycle"]'); await s.scrollIntoViewIfNeeded(); const r = await s.boundingBox(); await p.mouse.move(r.x + 100, r.y + 80); await p.mouse.down(); for (let i = 0; i < 20; i++) await p.mouse.move(r.x + 100 + i * 5, r.y + 80 + Math.sin(i) * 20); await p.mouse.up(); await step(p, 'drawn')
  await b('Take in', { exact: true }).click(); await step(p, 'refused', 1500)
  await p.getByRole('textbox', { name: 'Serial number' }).fill('SN-2111-2222'); await step(p, 'serial right'); await b('Take in', { exact: true }).click(); await step(p, 'in', 1700)
  await b(/vera/i).first().click(); await step(p, 'job'); await b('Mark.png').click(); await step(p, 'look', 900); await p.keyboard.press('Escape'); await step(p, 'closed')
  L.sheet(5, 420); await p.done() }
