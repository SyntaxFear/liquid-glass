// what is open while the page scrolls by; banner shut; window made narrower
module.exports = async ({ open }) => { const h = await open('site', { gl: true }), p = h.p; await h.wait(1500)
  const L = (s) => p.locator(s).first(), B = (n) => p.getByRole('button', { name: n, exact: true }).first(), R = process.env.ONLY && new RegExp(process.env.ONLY)
  const see = async (l, dy = 330) => { await l.evaluate((e, dy) => scrollTo(0, e.getBoundingClientRect().top + scrollY - dy), dy); await h.wait(900) }
  const over = async (l) => { const q = await h.mid(l); await p.mouse.move(q.x - 3, q.y); await p.mouse.move(q.x, q.y, { steps: 3 }) }, press = async (l) => { const q = await h.mid(l); await p.mouse.move(q.x, q.y); await p.mouse.click(q.x, q.y) }
  const wheel = async (n, dy = 40) => { for (let i = 0; i < n; i++) { await p.mouse.wheel(0, dy); await h.wait(30) } }
  const y = () => p.evaluate(() => scrollY)
  const S = { nav: async () => { await press(B('Travel')); await h.wait(2500); await wheel(9) }, where: async () => { await see(L('#share'), 520); await press(p.getByRole('combobox', { name: 'Where to' }).first()); await h.wait(2500); await wheel(8) },
    wherepage: async () => { await see(L('#share'), 520); await press(p.getByRole('combobox', { name: 'Where to' }).first()); await h.wait(2500); await p.mouse.move(1200, 600); await wheel(6) },
    pop: async () => { await see(L('#share'), 520); await press(B('Remind me')); await h.wait(2500); await p.mouse.move(1200, 600); await wheel(6) }, menu: async () => { await see(L('#table table'), 260); await press(B('More for 1')); await h.wait(2500); await p.mouse.move(200, 760); await wheel(5) },
    menubox: async () => { await see(L('#table table'), 260); await press(B('More for 5')); await h.wait(2500); await p.mouse.move(300, 500); await wheel(6) }, day: async () => { await see(L('#tint'), 330); await press(L('#tint button[aria-haspopup=dialog]')); await h.wait(3500); await p.mouse.move(1200, 600); await wheel(6) },
    fab: async () => { await see(L('#table table'), 260); await press(B('Add')); await h.wait(2500); await p.mouse.move(200, 760); await wheel(10) }, hover: async () => { await see(L('#people'), 500); await over(p.getByRole('link', { name: 'Ana' }).first()); await h.wait(3500); await wheel(3, 30) },
    toast: async () => { await see(L('#slides'), 300); await press(B('Book')); await h.wait(1500); await p.mouse.move(200, 500); await wheel(10, 60) }, acc: async () => { await see(L('#faq'), 200); await press(B('What do I bring?')) },
    toc: async () => { await see(L('#people'), 420); await press(p.getByRole('link', { name: 'When it rains' }).filter({ visible: true }).first()) }, shut: async () => { await see(L('#slides'), 300); await press(p.locator('[data-slot=banner-close], button[aria-label*=ismiss], button[aria-label*=lose]').first()) }, narrow: async () => { await see(L('#dark'), 200); await p.setViewportSize({ width: 820, height: 840 }) } }
  for (const [n, f] of Object.entries(S)) { if (R && !R.test(n)) continue; try { await f(); const a = await y(); await h.wait(3500); await h.shot('e-' + n); console.log(n, 'scrolled to', a, await h.menus()) } catch (e) { console.log('!!', n, e.message.split('\n')[0]) }
    await p.mouse.move(5, 400); for (let i = 0; i < 2; i++) { await p.keyboard.press('Escape'); await h.wait(500) } }
  console.log(h.errs.join('\n')); await h.close() }
