module.exports = async ({ open, ok, settle }) => {
 const p = await open('app/App', { nogl: true, width: 1280, height: 900 }); let n = 0
 const ev = (f, a) => p.evaluate(f, a), go = async (s) => { await ev((s) => (location.hash = s), s); await settle(p, 900) }, srv = () => ev(() => JSON.stringify(window.srv.splice(0)))
 const st = async (name, f) => { try { await f() } catch (e) { ok(name, false, e.message.slice(0, 260)) } }
 await st('map', async () => { await go('/stays'); await p.getByRole('button', { name: 'Tea Garden Rooms' }).last().click(); await settle(p, 1200)
  const m = await ev(() => { const r = [...document.querySelectorAll('[aria-label=Houses]')].map((e) => [e.tagName, e.getAttribute('role'), JSON.stringify(e.getBoundingClientRect())]); return r }); console.log(m.join('\n'))
  const b = JSON.parse(m[0][2]); const v = () => ev(() => JSON.stringify(window.view)); const v0 = await v(); const at = await ev(([x, y]) => document.elementFromPoint(x, y).outerHTML.slice(0, 120), [b.x + 80, b.y + 330]); console.log(at)
  await p.mouse.move(b.x + 80, b.y + 330); await p.mouse.down(); await p.mouse.move(b.x + 200, b.y + 250, { steps: 8 }); await settle(p, 150); await p.mouse.up(); await settle(p, 1500); ok('dragged', (await v()) !== v0, `${v0} ${await v()}`)
  await p.screenshot({ path: process.env.DIR + '/map.png' })
  // leave with the card open and come back
  await p.getByLabel('Search').fill('pier'); await settle(p, 800); ok('no card for one filtered away', !(await p.getByText('€66 a night').count())); await p.getByLabel('Search').fill('zzz'); await settle(p, 600); await p.getByRole('button', { name: 'All houses' }).click(); await settle(p, 500); await p.getByLabel('Search').fill(''); await settle(p, 800); await p.screenshot({ path: process.env.DIR + '/map2.png' }) })
 await st('book', async () => { await go('/book/lantern'); await settle(p, 900); const slot = () => ev(() => window.slot)
  await p.getByRole('button', { name: 'Book', exact: true }).click(); await settle(p, 700); console.log('errors', await ev(() => [...document.querySelectorAll('[data-slot=field-error]')].map((e) => e.textContent).join('|')), await ev(() => document.activeElement.outerHTML.slice(0, 140)))
  await p.getByRole('option', { name: '9:00 AM' }).click(); await settle(p, 300); console.log('errors', await ev(() => [...document.querySelectorAll('[data-slot=field-error]')].map((e) => e.textContent).join('|')), await slot())
  await p.getByRole('button', { name: 'Next' }).click(); await settle(p, 1300); await p.getByRole('option', { name: '1:00 PM' }).click(); await settle(p, 300); console.log('nov', await slot())
  await p.getByRole('button', { name: 'Previous' }).click(); await settle(p, 700); console.log('oct shown', await ev(() => document.querySelector('[role=grid]').getAttribute('aria-label') ?? '') , await p.locator('[role=listbox]').first().innerText().then((x) => x.replace(/\n/g, ' ')))
  const pass = p.getByLabel('Passport'); await pass.click(); await p.keyboard.type('12 ab 345'); await p.keyboard.press('Tab'); await settle(p, 300); console.log('pass', await pass.inputValue(), await ev(() => [...document.querySelectorAll('[data-slot=field-error]')].map((e) => e.textContent).join('|')))
  await pass.click(); await p.keyboard.press('End'); await p.keyboard.type('67'); const car = p.getByLabel('Car'); await car.fill('ba-777-aa'); 
  const z = p.getByRole('combobox', { name: 'Your time zone' }); await z.click(); await settle(p, 400); await z.fill('tbil'); await settle(p, 400); await p.keyboard.press('Enter'); await settle(p, 400); console.log('zone', await z.inputValue())
  await srv(); await ev(() => (window.failNext = true)); await p.getByRole('button', { name: 'Book', exact: true }).click(); await settle(p, 1400); console.log('failed', await p.locator('form').innerText().then((t) => t.slice(-160).replace(/\n/g, '|')), await srv())
  await p.getByRole('button', { name: /Book/ }).last().click(); await settle(p, 1400); console.log('taken', await ev(() => [...document.querySelectorAll('[data-slot=field-error]')].map((e) => e.textContent).join('|')), await ev(() => document.activeElement.getAttribute('name') + document.activeElement.value), await srv())
  await car.fill('ab123cd'); await p.getByRole('button', { name: /Book/ }).last().click(); await settle(p, 1500); console.log('booked', await p.locator('[data-bookings]').innerText(), await srv(), 'slot', await slot())
  await p.reload(); await settle(p, 1500); console.log('after reload', await p.locator('[data-bookings]').innerText()) })
 await p.done() }
