module.exports = async ({ open, ok, settle }) => {
  const js = (x) => JSON.stringify(x)
  const data = (p) => p.evaluate(() => Object.fromEntries(new FormData(document.querySelector('form')).entries()))
  const out = (p) => p.locator('[data-out]').innerText()
  const tap = async (p, wheel, dy) => { const b = await p.locator('[data-wheel]').nth(wheel).boundingBox(); await p.mouse.click(b.x + b.width / 2, b.y + b.height / 2 + dy) }
  const flick = async (p, wheel, dy) => { const b = await p.locator('[data-wheel]').nth(wheel).boundingBox(); const x = b.x + b.width / 2, y = b.y + b.height / 2; await p.mouse.move(x, y); await p.mouse.down(); for (let i = 1; i <= 4; i++) await p.mouse.move(x, y + dy * i / 4); await p.mouse.up() }
  let p, s
  p = await open('a/Usage', { nogl: true, wait: 2200 })
  await tap(p, 0, 34); await tap(p, 1, 34); await settle(p, 900); await flick(p, 2, -34); await settle(p, 1200); await tap(p, 3, 34); await settle(p, 900)
  ok('usage: wheels tell', /Large 2:\d+ 105/.test(await out(p)), await out(p)); await p.done()

  p = await open('a/Order', { nogl: true, height: 1600, wait: 1500 })
  await p.getByRole('button', { name: 'Send' }).click(); await settle(p, 500)
  s = await p.evaluate(() => ['Choose a size.', 'Choose a length.', 'Choose a month.', 'Choose a time.'].map((t) => document.body.innerText.includes(t)))
  ok('order: every message stands', s.every(Boolean), js(s)); ok('order: nothing sent', !(await p.evaluate(() => window.sent)))
  await tap(p, 0, 34); await settle(p, 900); await tap(p, 1, 34); await settle(p, 900)
  await p.getByRole('button', { name: /Billing month/ }).click(); await settle(p, 900); await p.getByRole('gridcell', { name: /Dec/ }).click(); await settle(p, 900)
  await p.locator('[data-slot-time="2026-10-16T09:30"]').click(); await settle(p, 300)
  s = await p.evaluate(() => ['Choose a size.', 'Choose a length.', 'Choose a month.', 'Choose a time.'].filter((t) => [...document.querySelectorAll('[data-slot=field-error],[role=alert]')].some((e) => e.innerText.includes(t) && e.checkVisibility({ opacityProperty: true }))))
  ok('order: messages go as each is chosen', !s.length, js(s))
  console.log('   data', js(await data(p)))
  await p.getByRole('button', { name: 'Send' }).click(); await settle(p, 900)
  console.log('   sent', js(await p.evaluate(() => window.sent)))
  await settle(p, 2500)
  await p.getByRole('button', { name: 'Reset' }).click(); await settle(p, 700)
  console.log('   after reset', js(await data(p))); s = await p.evaluate(() => [...document.querySelectorAll('[aria-selected=true]')].map((e) => e.innerText)); ok('order: reset takes all away', s.filter((x) => /Medium|45|09:30|9:30/.test(x)).length === 0, js(s))
  await p.getByRole('button', { name: /Send|Sent/ }).click(); await settle(p, 500); s = await p.evaluate(() => window.sent.length); ok('order: after a reset it asks again', s === 1, s)
  await p.done()

  p = await open('a/Birthday', { nogl: true, wait: 2200 }); console.log('   birthday', js(await data(p)))
  await tap(p, 0, 34); await settle(p, 1200); console.log('   to Feb', js(await data(p)), await out(p), js(await p.evaluate(() => [...document.querySelectorAll('[data-wheel]')].map((w) => w.querySelector('[aria-selected=true]')?.textContent))))
  await p.screenshot({ path: __dirname + '/birthday.png' }); await p.done()

  p = await open('a/Fetched', { nogl: true }); await p.evaluate(() => come(['Small', 'Medium', 'Large'])); await settle(p, 1500); s = await data(p); ok('fetched: first / its default / none', js(s) === js({ own: 'Small', def: 'Medium' }), js(s)); await p.done()

  p = await open('a/Timer', { nogl: true, wait: 2200 }); await flick(p, 1, -34); await p.getByRole('button', { name: 'Start' }).click(); s = await out(p); ok('timer: a flick and Start at once', +s === 301000 || +s > 300000, s); await settle(p, 2300); await p.getByRole('button', { name: 'Stop' }).click(); await settle(p, 1500)
  s = await p.evaluate(() => [...document.querySelectorAll('[data-wheel]')].map((w) => w.querySelector('[aria-selected=true]')?.textContent)); ok('timer: comes back with what is left', /4 min|5 min/.test(s[0]), js(s)); await p.done()

  p = await open('a/Kept', { nogl: true, wait: 2200 }); await tap(p, 1, 34); await settle(p, 500); await tap(p, 1, 34); await settle(p, 2500); s = await data(p); ok('late: two taps come to two steps', +s.late === 70 * 60000, js(s))
  await tap(p, 3, 34); await settle(p, 1500); s = await p.evaluate(() => document.querySelectorAll('[data-wheel]')[3].querySelector('[aria-selected=true]')?.textContent); ok('rounds: turned back', /30/.test(s), s + js(await data(p)))
  await tap(p, 3, 68); await settle(p, 1500); s = await p.evaluate(() => document.querySelectorAll('[data-wheel]')[3].querySelector('[aria-selected=true]')?.textContent); console.log('   31→', s, js(await data(p)))
  await p.getByRole('button', { name: /Month/ }).click(); await settle(p, 800); await p.getByRole('gridcell', { name: /Dec/ }).click(); await settle(p, 1500); s = await data(p); ok('month late', s.month === '2026-12', js(s)); await p.done()

  p = await open('a/Units', { nogl: true, wait: 2000 }); await p.locator('[data-wheel]').first().focus(); await p.keyboard.press('Home'); await p.keyboard.press('PageUp'); s = await p.evaluate(() => document.querySelector('[data-wheel] [role=option]').getAttribute('aria-setsize')); console.log('   only minutes: entries', s); await p.done()

  p = await open('a/Visit', { nogl: true, width: 390, height: 780, touch: true }); await p.getByRole('button', { name: 'Book' }).tap(); await settle(p, 300); await p.screenshot({ path: __dirname + '/visit1.png' }); await settle(p, 1000)
  await p.getByRole('button', { name: 'Next' }).tap(); await settle(p, 1200); await p.screenshot({ path: __dirname + '/visit2.png' })
  await p.getByRole('gridcell', { name: /28/ }).locator('button').or(p.getByRole('gridcell', { name: /28/ })).first().tap(); await settle(p, 500); await p.locator('[data-slot-time="2026-11-28T15:00"]').tap(); await settle(p, 900); ok('visit: chosen', (await out(p)) === '2026-11-28T15:00', await out(p))
  await p.getByRole('button', { name: 'Book' }).tap(); await settle(p, 1200); await p.screenshot({ path: __dirname + '/visit3.png' }); s = await p.evaluate(() => [months, document.querySelector('[data-slot-time][aria-selected=true]')?.dataset.slotTime]); ok('visit: opened again at it', s[1] === '2026-11-28T15:00', js(s)); await p.done()

  p = await open('a/Zoned', { nogl: true }); await p.locator('[data-slot-time]').first().click(); await settle(p, 300); console.log('   zoned: what is told is one of mine', await out(p), await p.evaluate(() => document.querySelector('[data-slot-time][aria-selected=true]')?.dataset.slotTime)); await p.done()
  for (const theme of ['light', 'dark']) { p = await open('a/Beside', { theme, width: 820, height: 760, wait: 2500 }); await p.screenshot({ path: `${__dirname}/beside-${theme}.png` }); await p.done() }
}
