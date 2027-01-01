const D = '/home/user/liquid-glass/.work/out/hunt/r56-6'
module.exports = async (x) => {
  const { open, ok, settle } = x, T = !!process.env.TOUCH, N = T ? 'lut' : 'lu'
  const p = await open('lost/App', { nogl: true, width: T ? 390 : 1280, height: T ? 844 : 800, touch: T })
  const { pic, step, b } = require(D + '/lib.cjs')(x, p, N), go = (l) => T ? l.tap() : l.click()
  const page = async (n) => { if (T) { await go(b(/sidebar|menu/i).first()); await settle(p, 700) } await go(p.getByRole('button', { name: new RegExp('^' + n) }).last()); await settle(p, 500) }
  await step('claims', () => page('Claims'), 600); await pic(1)
  await step('next', () => go(b('Next card')), 800); await pic(2)
  await step('hand out guitar', () => go(b('Hand out').last()), 900); await pic(3)
  await step('undo in toast', () => go(b('Undo').first()), 800)
  await step('no', () => go(b('Not theirs').last()), 900); await pic(4)
  await step('undo', () => go(b('Undo').first()), 900); await pic(5)
  await step('all', async () => { for (let i = 0; i < 2; i++) { await go(b('Not theirs').last()); await settle(p, 900) } }); await pic(6)
  await step('numbers', () => page('Numbers'), 700)
  await step('most', () => go(b('The most')), 700); await pic(7); console.log(await p.locator('#atw').textContent())
  await step('november', () => go(p.getByRole('radio', { name: 'November' })), 900); await step('most', () => go(b('The most')), 700); await pic(8); console.log(await p.locator('#atw').textContent())
  await step('dark', () => go(b(/Switch to dark/)), 600)
  await step('tile', async () => { const r = await p.getByRole('slider').boundingBox(); await (T ? p.touchscreen.tap(r.x + r.width * .8, r.y + r.height * .3) : p.mouse.move(r.x + r.width * .8, r.y + r.height * .3, { steps: 4 })) }, 700); await pic(9); console.log(await p.locator('#atw').textContent())
  await step('december', () => go(p.getByRole('radio', { name: 'December' })), 900); await pic(10)
  await step('october', () => go(p.getByRole('radio', { name: 'October' })), 300); await step('keys', async () => { await p.getByRole('slider').focus(); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight') }, 600); await pic(11); console.log(await p.locator('#atw').textContent(), await p.getByRole('slider').getAttribute('aria-valuetext'))
  await step('bell', () => go(b(/Notifications/).last()), 900); await pic(12)
  await step('clear group', () => go(b(/Clear Counter/)), 800); await pic(13)
  await p.done()
}
