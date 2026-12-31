const { focus, pic } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => {
  let p = await open('small/Booked', { nogl: true, width: 390, height: 844, touch: true })
  await p.getByRole('option', { name: '9:00' }).tap(); await settle(p, 200)
  await p.getByRole('button', { name: 'Book' }).tap(); await settle(p, 1700); await pic(p, 'phone' + (process.env.PATCH ? 'P' : ''))
  let f = await focus(p); ok('phone: focus in the field', f.includes('option'), f)
  ok('phone: the message is in sight', await p.evaluate(() => { const e = [...document.querySelectorAll('[data-slot=field-error]')].find((x) => x.textContent.includes('quicker')), r = e.getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight || r.top }) === true, String(await p.evaluate(() => scrollY)))
  await p.getByRole('button', { name: 'Book' }).focus(); await p.getByRole('button', { name: /When: Some/ }).click(); await settle(p, 500); f = await focus(p); ok('a press on the line of the summary', f.includes('option'), f)
  await p.done()
  for (const s of ['Seats', 'Cards']) { p = await open('small/' + s, { nogl: true }); await p.getByRole('button', { name: 'Book' }).click(); await settle(p, 1500); f = await focus(p); ok(s, !/Book|BODY/.test(f), f); await p.done() }
}
