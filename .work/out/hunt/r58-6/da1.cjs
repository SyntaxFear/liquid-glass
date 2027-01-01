const D = '/home/user/liquid-glass/.work/out/hunt/r58-6'
module.exports = async (x) => {
  const { open, ok, settle } = x, T = !!process.env.TOUCH, N = T ? 'dt' : 'dm'
  const p = await open('dance/App', { nogl: true, width: T ? 390 : 1280, height: T ? 844 : 900, touch: T })
  const { pic, step, b } = require(D + '/lib.cjs')(x, p, N), go = (l) => T ? l.tap() : l.click()
  const nav = (n) => go(p.getByRole('tab', { name: n, exact: true })), st = async () => console.log('    ', await p.evaluate(() => state()))
  const C = T ? await p.context().newCDPSession(p) : null
  const pull = async (a, c, dx, dy, mid) => { if (!T) { await p.mouse.move(a, c); await p.mouse.down(); await p.mouse.move(a + dx, c + dy, { steps: 8 }); await mid?.(); await p.mouse.up() } else { const t = (type, k) => C.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: a + dx * k, y: c + dy * k }] }); await t('touchStart', 0); for (let i = 1; i <= 8; i++) { await t('touchMove', i / 8); await settle(p, 16) } await mid?.(); await t('touchEnd') } }
  await settle(p, 900); await pic(1)
  await step('corner turn', () => go(b(/Corner turn/).first()), 1000); await st(); await step('hall', () => go(b(/Room/).or(p.getByRole('combobox', { name: /Room/ })).first()), 800); await step('hall', () => go(p.getByRole('option', { name: 'Hall' })), 900); await pic(2)
  await step('pull a band', async () => { const e = p.getByRole('slider', { name: /^1\s?k|1 kHz|1k/ }).first(); const r = await p.getByRole('group', { name: 'Sound of the room' }).boundingBox(); await p.evaluate((y) => scrollBy(0, y), r.y - 200); await settle(p, 300); const q = await p.getByRole('group', { name: 'Sound of the room' }).boundingBox(); await pull(q.x + q.width * 0.25, q.y + q.height * 0.42, 0, -40, () => pic(3)) }, 600); await pic(4); await st()
  await step('bpm', async () => { const w = p.getByRole('listbox', { name: /Beats/ }); await w.scrollIntoViewIfNeeded(); await settle(p, 200); const r = await w.boundingBox(); await pull(r.x + r.width / 2, r.y + r.height / 2, 0, -34) }, 1400); await st(); await pic(5)
  await step('lindy', async () => { await p.evaluate(() => scrollTo(0, 0)); await settle(p, 200); await go(p.getByText('Lindy', { exact: true }).first()) }, 900); await st(); await pic(6); await step('hop', () => go(b(/Hop along/).first()), 900); await step('lost', () => go(b(/A lost file/).first()), 1200); await pic(7); await st()
  await step('next', () => go(b('Next')), 1200); await st(); await pic(8)
  await step('term while it plays', () => nav('Term'), 900); await st(); await pic(9); await step('pick', () => go(p.getByRole('row', { name: /first steps/ }).getByRole('checkbox')), 500); await step('coupon', () => go(b(/Apply/)), 900); await step('coupon', () => go(b(/Apply|Not valid/)), 900); await pic(10)
  await step('book', () => go(b('Waltz, first steps')), 1000); await step('pay early', () => go(b(/^Pay/)), 800); await pic(11); await step('one more came', () => p.evaluate(() => full()), 300)
  await step('height', async () => { const w = p.getByRole('dialog').getByRole('listbox'); await w.focus(); await p.keyboard.type('172') }, 900); await step('pay', () => go(b(/^Pay/)), 1300); await pic(12); await step('pay', () => go(b(/^Pay/)), 2300); await pic(13); await step('good', () => go(b('Good')), 900); await pic(14)
  await p.done()
}
