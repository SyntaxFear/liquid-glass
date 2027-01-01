const D = '/home/user/liquid-glass/.work/out/hunt/r56-6'
module.exports = async (x) => {
  const { open, ok, settle } = x, T = process.env.TOUCH !== '0', N = T ? 'et' : 'em'
  const p = await open('desk/App', { nogl: true, width: T ? 390 : 1100, height: T ? 844 : 860, touch: T, wait: 1200 })
  const { pic, step, b } = require(D + '/lib.cjs')(x, p, N), go = (l) => T ? l.tap() : l.click(), c = await p.context().newCDPSession(p)
  const drag = async (l, dx, dy) => { const r = await l.boundingBox(), X = r.x + r.width / 2, Y = r.y + r.height / 2; if (T) { const t = (type, x, y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] }); await t('touchStart', X, Y); for (let i = 1; i <= 8; i++) { await t('touchMove', X + dx * i / 8, Y + dy * i / 8); await settle(p, 16) } await t('touchEnd') } else { await p.mouse.move(X, Y); await p.mouse.down(); await p.mouse.move(X + dx, Y + dy, { steps: 8 }); await p.mouse.up() } }
  const tab = (n) => go(p.getByRole('tab', { name: n })), d = p.getByRole('dialog')

  await step('words', () => tab('Words'), 900); await pic(1)
  await step('turn', () => go(p.getByText('ზღვა')), 900); await pic(2)
  await step('swipe it, turned', () => drag(p.getByText('sea', { exact: true }), -220, 0), 1000); await pic(3)
  await step('turn boat', () => go(p.getByText('ნავი')), 900); await step('know', () => go(b('I know it').last()), 1000); await pic(4)
  await step('previous', () => go(b('Previous card')), 900); await pic(5)
  await step('add', () => go(b('Add a word')), 900); await step('add empty', () => go(d.getByRole('button', { name: 'Add' })), 700); await pic(6)
  await step('write', async () => { for (const k of ['ბ', 'ა', 'დ', 'ე']) await go(d.locator(`[data-glass-key="${k}"]`)) }, 300); await step('english', async () => { await go(d.getByRole('textbox', { name: 'English' })); await p.keyboard.type('net'); await go(d.getByRole('button', { name: 'Add' })) }, 1100); await pic(7)
  await step('shift letter', async () => { await go(d.getByRole('textbox', { name: 'Georgian' })); await go(d.getByRole('button', { name: /^Shift/ })); await go(d.locator('[data-glass-key="შ"]')) }, 300); await pic(8); await step('return', () => go(d.getByRole('button', { name: /return/i })), 1400); await pic(9)
  await step('shelf', () => tab('Shelf'), 800); await step('start', () => go(b(/start/i)), 3000); await pic(10); await step('leave while on', () => tab('Me'), 2200); await pic(11); await step('back', () => tab('Shelf'), 800); await pic(12); console.log(await p.locator('#books').textContent())
  await step('type', async () => { await go(p.getByRole('textbox')); await p.keyboard.type('111'); await p.keyboard.press('Enter') }, 600); await pic(13)
  await step('me', () => tab('Me'), 800); await step('dark', () => go(p.getByRole('radio', { name: 'Dark' })), 700); await step('sign', () => go(p.getByRole('gridcell', { name: 'fish' }).or(b('fish')).first()), 500); await pic(14); await step('system', () => go(p.getByRole('radio', { name: 'System' })), 600); await pic(15)
  await p.done()
}
