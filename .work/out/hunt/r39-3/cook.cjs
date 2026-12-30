const L = require('./lib39.cjs')
module.exports = async ({ open, ok, settle }) => {
  const theme = process.env.T ?? 'light', ph = process.env.PH, o = ph ? { theme, width: 390, height: 1300, touch: true } : { theme, width: 1280, height: 900 }
  const p = await open('cook/Cook', { ...o, wait: 2800 }); await L.count(p)
  const hit = (l) => (ph ? l.tap() : l.click()), out = async () => p.evaluate(() => [document.querySelector('[data-time]').textContent, document.querySelector('[data-dish]').textContent, ...[...document.querySelectorAll('[role=spinbutton],[role=slider],[role=listbox]')].map((e) => `${e.getAttribute('aria-label')}=${e.getAttribute('aria-valuetext') ?? e.getAttribute('aria-valuenow') ?? e.getAttribute('aria-activedescendant')}`)].join(' | '))
  console.log('  arrived', await out())
  const wheel = async (name, dy) => { const w = p.locator(`[role=listbox][aria-label^="${name}"]`), b = await w.boundingBox(); if (ph) { const c = await p.context().newCDPSession(p), x = b.x + b.width / 2, y = b.y + b.height / 2; await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] }); for (let i = 1; i <= 6; i++) { await c.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x, y: y + (dy * i) / 6 }] }); await settle(p, 16) } await settle(p, 120); await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }) } else { await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await p.mouse.down(); for (let i = 1; i <= 6; i++) await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2 + (dy * i) / 6); await settle(p, 120); await p.mouse.up() } await settle(p, 1800) }
  await wheel('Dish', -44); console.log('  dish turned', await out())
  await wheel('People', -44); console.log('  people', await out())
  await p.screenshot({ path: __dirname + `/cook-${theme}${ph ?? ''}-a.png` })
  const spins = p.getByRole('spinbutton'); console.log('  spin', await spins.count())
  await hit(p.getByRole('button', { name: 'Start', exact: true })); await settle(p, 6500); console.log('  left', await p.locator('[data-left]').innerText())
  await hit(p.getByRole('button', { name: 'Keep it' })); await hit(p.getByRole('button', { name: 'Keep it' })); await settle(p, 500); await hit(p.getByRole('button', { name: 'Remove' }).first()); await settle(p, 600)
  await hit(p.getByRole('radio', { name: theme === 'light' ? 'Dark' : 'Light' }).or(p.getByRole('tab', { name: theme === 'light' ? 'Dark' : 'Light' })).or(p.getByRole('button', { name: theme === 'light' ? 'Dark' : 'Light', exact: true })).first()); await settle(p, 2500)
  console.log('  idle', await L.idle(p)); const [d, t] = await p.evaluate(() => [document.querySelector('[data-dish]').textContent, document.querySelector('[data-time]').textContent]), [, dish, n] = d.match(/(\w+) for (\d)/), time = parseInt(t) * 60000
  const other = { ...o, theme: theme === 'light' ? 'dark' : 'light' }
  await L.compare(open, p, 'cook/Cook', other, { time, dishes: ['Eggs', 'Bread', 'Roast'], dish, people: +n, left: 0, night: theme === 'light', mine: [{ n: `${dish} for ${n}`, t: time }] }, `cook-${theme}${ph ?? ''}-done`, async (q) => { await settle(q, 1000); await hit(q.getByRole('radio', { name: theme === 'light' ? 'Dark' : 'Light' }).first()).catch(() => 0); await settle(q, 4000) })
  await p.done()
}
