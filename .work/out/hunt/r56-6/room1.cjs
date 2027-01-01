const D = '/home/user/liquid-glass/.work/out/hunt/r56-6'
module.exports = async (x) => {
  const { open, ok, settle } = x, T = !!process.env.TOUCH, N = T ? 'rt' : 'rm'
  const p = await open('room/App', { nogl: true, width: T ? 390 : 1200, height: T ? 844 : 860, touch: T })
  const { pic, step, b } = require(D + '/lib.cjs')(x, p, N), go = (l) => T ? l.tap() : l.click(), c = await p.context().newCDPSession(p)
  const flick = async (l, dy) => { await l.scrollIntoViewIfNeeded(); const r = await l.boundingBox(), X = r.x + r.width / 2, Y = r.y + r.height / 2; if (T) { const t = (type, y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: X, y }] }); await t('touchStart', Y); for (let i = 1; i <= 8; i++) { await t('touchMove', Y + dy * i / 8); await settle(p, 16) } await settle(p, 120); await t('touchEnd') } else { await p.mouse.move(X, Y); await p.mouse.down(); await p.mouse.move(X, Y + dy, { steps: 8 }); await settle(p, 120); await p.mouse.up() } }
  const nav = async (n) => { const l = p.getByRole('link', { name: n, exact: true }); if (!(await l.isVisible().catch(() => 0))) { await go(b(/menu|sections|page/i).first()); await settle(p, 700) } await go(p.getByRole('link', { name: n, exact: true }).or(p.getByRole('menuitem', { name: n })).last()) }
  await pic(0); await step('apply', () => go(b('Apply Before noon')), 1100); await pic(1); await step('again', () => go(b(/Before noon/).last()), 1200); await pic(2)
  await step('people', () => flick(p.getByRole('listbox', { name: 'How many' }), -50), 1200); await step('hours', () => flick(p.getByRole('listbox', { name: /hour/i }), -40), 1200); await pic(3); console.log(await p.locator('#price').textContent())
  await step('early', () => go(b('Book')), 700); await pic(4)
  await step('name', async () => { await go(p.getByRole('textbox', { name: 'Name of the team' })); await p.keyboard.type('Us'); await p.keyboard.press('Enter') }, 1200); await pic(5); await step('book', () => go(b('Book')), 1500); await pic(6)
  await step('hint', () => go(p.getByText('The painting')), 1000); await step('back again', () => go(p.getByText('Count the birds')), 900); await step('hint by button', () => go(b('Turn over').first()), 900); await pic(7); console.log(await p.locator('#used').textContent())
  await step('open wrong', () => go(b('Open')), 600); await pic(8)
  const o = (i, n) => p.getByRole('listbox', { name: `Digit ${i}` })
  await step('digits', async () => { await o(1).focus(); await p.keyboard.type('7'); await flick(o(2), -36); await settle(p, 900); await flick(o(3), -144); await settle(p, 1200); await o(3).focus(); await p.keyboard.type('4') }, 1500); await pic(9)
  await step('open', () => go(b('Open')), 1600); await pic(10)
  await p.done()
}
