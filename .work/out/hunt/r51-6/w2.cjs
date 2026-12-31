const { finger, shot, tree, said, foc, wide } = require('/home/user/liquid-glass/.work/out/hunt/r51-6/lib.cjs')
module.exports = async ({ open, ok, settle }) => {
  const O = process.env.ONLY ?? 'mouse'; let i = 0
  const step = async (p, n, f, ms = 700) => { try { await f() } catch (e) { ok('step ' + n, false, e.message.slice(0, 300)) } await settle(p, ms); await shot(p, 'w' + ++i); console.log('#', i, n, '|', await foc(p), '| said', await said(p), '| wide', await wide(p)) }
  const phone = O === 'phone', p = await open('w2/App', { width: phone ? 390 : 1280, height: phone ? 844 : 860, touch: phone, wait: 1800, quiet: true, nogl: true, theme: phone ? 'dark' : 'light' }), f = phone ? await finger(p) : null
  const press = (l) => phone ? f.on(l) : l.click(), btn = (name, exact) => p.getByRole('button', { name, exact })
  const go = async (name) => { if (phone) { await press(btn('Toggle sidebar').first()); await settle(p, 900) } await press(btn(name, true).last()) }
  const g = () => p.getByRole('slider', { name: 'The vineyard' }); const val = async (n) => p.getByRole('slider', { name: n }).getAttribute('aria-valuetext').catch(() => 'none')

  const bars = async () => p.evaluate(() => { const all = [...document.querySelectorAll('[role=slider]')].find((e) => e.getAttribute('aria-label') === 'The vineyard')?.parentElement; if (!all) return {}; const t = [...all.querySelectorAll('span.truncate')].map((e) => e.textContent), o = {}; all.querySelectorAll('[data-mark=bar],[data-mark=day]').forEach((e) => { const r = e.getBoundingClientRect(); o[t[+e.dataset.one]] = { x: r.x, y: r.y, w: r.width, h: r.height } }); return o })
  const drag = async (name, by) => { await g().scrollIntoViewIfNeeded(); const b = (await bars())[name], x = b.x + b.w / 2, y = b.y + b.h / 2; if (phone) return f.drag([x, y], [x + by, y], { before: 500, rest: 100, n: 12 }); await p.mouse.move(x, y); await p.mouse.down(); for (let k = 1; k <= 8; k++) { await p.mouse.move(x + by * k / 8, y); await settle(p, 16) } await p.mouse.up() }
  const at = async (name) => { await g().scrollIntoViewIfNeeded(); const b = (await bars())[name]; phone ? await f.tap(b.x + b.w / 2, b.y + b.h / 2) : await p.mouse.click(b.x + b.w / 2, b.y + b.h / 2) }
  const news = async () => console.log('bell', await p.getByRole('button', { name: /^Notifications/ }).first().getAttribute('aria-label'))
  const rows = async () => console.log(await p.locator('[role=treegrid] [role=row]').evaluateAll((a) => a.map((e) => e.innerText.replace(/\s+/g, ' ') + (e.querySelector('[role=checkbox][aria-checked=true],input:checked') ? '*' : '')).join(' | ')))
  await step(p, 'read harvest', () => at('Harvest')); console.log(await val('The vineyard'))
  const u = (await bars())['Pruning'].w / 5
  await step(p, 'move tying +2', () => drag('Tying the vines', 2 * u)); await settle(p, 800); console.log(JSON.stringify(await bars())); await news()
  await step(p, 'costs', () => go('Costs')); await rows()
  await step(p, 'plan', () => go('Plan')); console.log(await val('The vineyard'))
  await step(p, 'move harvest +3 (refused)', () => drag('Harvest', 3 * u), 300); await settle(p, 1000); await shot(p, 'w-ref'); console.log(await val('The vineyard'), JSON.stringify(await bars())); await news()
  await step(p, 'edit', async () => { await at('Pressing'); await settle(p, 300); await press(btn(/^Edit/)) }, 1000)
  await step(p, 'rename to No', async () => { await p.getByRole('textbox', { name: 'Name' }).fill('No'); await press(btn('Save')) }, 1000)
  await step(p, 'rename', async () => { await p.getByRole('textbox', { name: 'Name' }).fill('Pressing and rest'); await press(btn('Increase').or(btn(/ncre|plus|more/i)).last()); await press(btn('Save')) }, 1500)
  await step(p, 'how', () => go('How it goes'), 1000); console.log(await val('What waits for what'))
  await step(p, 'flow keys', async () => { await p.getByRole('slider', { name: 'What waits for what' }).focus(); await p.keyboard.press('Home'); await p.keyboard.press('ArrowDown') }, 900); console.log(await val('What waits for what'))
  await step(p, 'plan', () => go('Plan')); console.log(await val('The vineyard'))
  await step(p, 'drop', () => press(btn('Drop pressing')), 900); console.log(await val('The vineyard'), Object.keys(await bars()).join())
  await step(p, 'costs', () => go('Costs')); await rows()
  await step(p, 'tick', async () => { await press(p.getByRole('checkbox', { name: /Pruning/ })); await press(p.getByRole('checkbox', { name: /cellar/ })) }); await rows()
  await step(p, 'take out', () => press(btn(/^Take out/)), 900)
  await step(p, 'yes', () => press(btn('Take out', true).last()), 1200); await rows()
  await step(p, 'undo', () => press(btn('Undo').first()), 1000); await rows()
  await step(p, 'desk', () => go('Coffee desk'), 1300)
  await step(p, 'bean', async () => { const b = await p.getByRole('slider', { name: 'Beans' }).boundingBox(); phone ? await f.tap(b.x + b.width * 0.6, b.y + b.height * 0.5) : await p.mouse.click(b.x + b.width * 0.6, b.y + b.height * 0.5) }, 900); console.log(await val('Beans'), await p.locator('h2').innerText())
  await step(p, 'range', () => press(p.getByRole('radio', { name: '7 days' })), 900)
  await step(p, 'day', async () => { await p.getByRole('slider', { name: 'Price' }).scrollIntoViewIfNeeded(); const b = await p.getByRole('slider', { name: 'Price' }).boundingBox(); phone ? await f.drag([b.x + 60, b.y + 90], [b.x + 200, b.y + 95]) : await p.mouse.move(b.x + b.width * 0.8, b.y + 90) }, 900); console.log(await val('Price'))
  await step(p, 'range 30', () => press(p.getByRole('radio', { name: '30 days' })), 900); console.log(await val('Price'))
  await step(p, 'kind', async () => { await press(btn(/^Kind/).or(p.getByRole('combobox')).first()); await settle(p, 900); await press(p.getByRole('option', { name: 'Washed' })) }, 1200); console.log(await val('Beans'), await p.locator('h2').innerText())
  await step(p, 'buy', () => press(btn('Buy a sack')), 900)
  await step(p, 'bell', () => press(p.getByRole('button', { name: /^Notifications/ }).first()), 900)
  await p.done()
}
