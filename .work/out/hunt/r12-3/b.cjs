// real glass, light, desktop: each thing opened, pictured while open. ONLY=re
module.exports = async ({ open }) => { const h = await open('site', { gl: true }), p = h.p; await h.wait(1500)
  const list = [], add = (n, f) => list.push([n, f]), R = process.env.ONLY && new RegExp(process.env.ONLY)
  const see = async (l, dy = 330) => { await l.evaluate((e, dy) => scrollTo(0, e.getBoundingClientRect().top + scrollY - dy), dy); await h.wait(900) }
  const over = async (l) => { const q = await h.mid(l); await p.mouse.move(q.x - 3, q.y); await p.mouse.move(q.x, q.y, { steps: 3 }) }
  const press = async (l) => { const q = await h.mid(l); await p.mouse.move(q.x, q.y); await p.mouse.click(q.x, q.y) }
  const L = (s) => p.locator(s).first(), B = (n) => p.getByRole('button', { name: n, exact: true }).first()
  add('nav', async () => { await over(B('Travel')) })
  add('nav2', async () => { await over(B('Travel')); await h.wait(1500); await over(B('Help')) })
  add('navtip', async () => { await over(B('Search')) })
  add('where', async () => { await see(L('#share'), 520); await press(p.getByRole('combobox', { name: 'Where to' }).first()) })
  add('when', async () => { await see(L('#share'), 520); await press(L('#hero [data-slot=input-group-button]')) })
  add('pop', async () => { await see(L('#share'), 520); await press(B('Remind me')) })
  add('drop', async () => { await see(L('#share'), 520); await press(B('Options')) })
  add('tip', async () => { await over(B('Share')) })
  add('hover', async () => { await see(L('#people'), 420); await over(p.getByRole('link', { name: 'Ana' }).first()); await h.wait(1800) })
  add('hover2', async () => { await see(L('#people'), 420); await over(p.getByRole('link', { name: 'Ana' }).first()); await h.wait(2300); await over(p.getByRole('link', { name: 'Kofi' }).first()) })
  add('chart', async () => { await see(L('#stats [role=application], #stats svg'), 260); const b = await L('#stats figure, #stats [aria-label="Nights booked"]').boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + 120); await p.mouse.move(b.x + b.width / 2 + 30, b.y + 125, { steps: 5 }) })
  add('slide', async () => { await see(L('#slides'), 120); await press(B('More for slide 0')) })
  add('row', async () => { await see(L('#table table'), 200); await press(B('More for 3')) })
  add('rowsub', async () => { await see(L('#table table'), 200); await press(B('More for 3')); await h.wait(2000); await over(p.getByRole('menuitem', { name: 'Move to' })) })
  add('dsel', async () => { await see(L('#dark'), 130); await press(p.getByRole('combobox', { name: 'City' }).first()) })
  add('dmenu', async () => { await see(L('#dark'), 130); await press(B('More for dark')) })
  add('dtip', async () => { await see(L('#dark'), 130); await over(B('Save')) })
  add('comb', async () => { await see(L('#tint'), 130); await press(L('#tint [role=combobox]')) })
  add('day', async () => { await see(L('#tint'), 130); await press(L('#tint [data-slot=input-group] button[aria-label*=alendar], #tint button[aria-haspopup=dialog]')) })
  add('fab', async () => { await see(L('#tint'), 130); await press(B('Add')) })
  add('lang', async () => { await see(L('#foot'), 130); await press(p.getByRole('combobox', { name: 'Language' }).first()) })
  add('fmenu', async () => { await see(L('#foot'), 130); await press(B('More for foot')) })
  add('toast', async () => { await see(L('#people'), 420); await press(B('Book')) })
  add('dlg', async () => { await see(L('#terms'), 420); await press(B('Terms')); await h.wait(1500); await over(p.getByRole('link', { name: 'Ana in person' })) })
  add('dlgsel', async () => { await see(L('#terms'), 420); await press(B('Terms')); await h.wait(1500); await press(p.getByRole('combobox', { name: 'In dialog' })) })
  for (const [n, f] of list) { if (R && !R.test(n)) continue; try { await f(); await h.wait(+(process.env.W || 2300)); await h.shot('b-' + n) } catch (e) { console.log('!!', n, e.message.split('\n')[0]) }
    await p.mouse.move(5, 400); for (let i = 0; i < 2; i++) { await p.keyboard.press('Escape'); await h.wait(500) } }
  console.log(h.errs.join('\n')); await h.close() }
