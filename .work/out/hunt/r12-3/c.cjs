// the same on a phone, by finger
module.exports = async ({ open }) => { const h = await open('site', { gl: true, touch: true }), p = h.p; await h.wait(1500)
  const list = [], add = (n, f) => list.push([n, f]), R = process.env.ONLY && new RegExp(process.env.ONLY)
  const see = async (l, dy = 330) => { await l.evaluate((e, dy) => scrollTo(0, e.getBoundingClientRect().top + scrollY - dy), dy); await h.wait(1200) }
  const L = (s) => p.locator(s).first(), B = (n) => p.getByRole('button', { name: n, exact: true }).first()
  add('nav', async () => { await h.tap(p.locator('header button').filter({ visible: true }).last()) })
  add('nav2', async () => { await see(L('#stats'), 200); await h.tap(p.locator('header button').filter({ visible: true }).last()) })
  add('where', async () => { await see(L('#go'), 560); await h.tap(p.getByRole('combobox', { name: 'Where to' }).first()) })
  add('when', async () => { await see(L('#go'), 460); await h.tap(L('#hero [data-slot=input-group-button]')) })
  add('pop', async () => { await see(L('#go'), 360); await h.tap(B('Remind me')) })
  add('toc', async () => { await see(L('#text blockquote'), 360); await h.tap(p.locator('#article button').filter({ visible: true }).first()) })
  add('hover', async () => { await see(L('#people'), 420); await h.tap(p.getByRole('link', { name: 'Ana' }).first()) })
  add('chart', async () => { await see(L('#stats [aria-label="Nights booked"]'), 300); const b = await L('#stats [aria-label="Nights booked"]').boundingBox(); await h.T('touchStart', [{ x: b.x + 200, y: b.y + 90 }]); await h.wait(300); for (let i = 0; i < 6; i++) { await h.T('touchMove', [{ x: b.x + 200 + i * 6, y: b.y + 90 }]); await h.wait(40) } })
  add('row', async () => { await h.T('touchEnd', []).catch(() => {}); await see(L('#table table'), 250); await L('#table [data-slot*=scroll], #table table').evaluate((e) => { let b = e; while (b && b.scrollWidth <= b.clientWidth) b = b.parentElement; b?.scrollTo(999, 0) }); await h.wait(600); await h.tap(B('More for 3')) })
  add('rowsub', async () => { await h.tap(B('More for 3')); await h.wait(3000); await h.tap(p.getByRole('menuitem', { name: 'Move to' })) })
  add('dsel', async () => { await see(L('#dark h2'), 200); await h.tap(p.getByRole('combobox', { name: 'City' }).first()) })
  add('comb', async () => { await see(L('#tint'), 130); await h.tap(L('#tint [role=combobox]')) })
  add('day', async () => { await see(L('#tint'), 130); await h.tap(L('#tint button[aria-haspopup=dialog]')) })
  add('lang', async () => { await see(L('#foot'), 130); await h.tap(p.getByRole('combobox', { name: 'Language' }).first()) })
  add('fmenu', async () => { await see(L('#foot'), 130); await h.tap(B('More for foot')) })
  add('toast', async () => { await see(L('#people'), 420); await h.tap(p.getByRole('button', { name: 'Book', exact: true }).filter({ visible: true }).first()) })
  add('dlgsel', async () => { await see(L('#terms'), 420); await h.tap(B('Terms')); await h.wait(2500); await h.tap(p.getByRole('combobox', { name: 'In dialog' })) })
  for (const [n, f] of list) { if (R && !R.test(n)) continue; try { await f(); await h.wait(3800); await h.shot('c-' + n) } catch (e) { console.log('!!', n, e.message.split('\n')[0]) }
    for (let i = 0; i < 2; i++) { await p.keyboard.press('Escape'); await h.wait(500) } }
  console.log(h.errs.join('\n')); await h.close() }
