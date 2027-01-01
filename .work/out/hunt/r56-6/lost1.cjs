const D = '/home/user/liquid-glass/.work/out/hunt/r56-6'
module.exports = async (x) => {
  const { open, ok, settle } = x, T = !!process.env.TOUCH, N = T ? 'lot' : 'lo'
  const p = await open('lost/App', { nogl: true, width: T ? 390 : 1280, height: T ? 844 : 900, touch: T })
  const { pic, step, b } = require(D + '/lib.cjs')(x, p, N), go = (l) => T ? l.tap() : l.click()
  const page = async (n) => { if (T) { await go(b(/sidebar|menu/i).first()); await settle(p, 700) } await go(p.getByRole('button', { name: new RegExp('^' + n) }).last()) }
  await step('send empty', () => go(b('Put on a shelf')), 900); await pic(1)
  await step('icon open', () => go(p.getByRole('button', { name: /^Kind/ })), 900); await pic(2)
  await step('search', async () => { if (T) await go(p.getByRole('combobox', { name: /search|icon/i }).last()); await p.keyboard.type('rain'); await settle(p, 300); await p.keyboard.press('Enter') }, 900)
  await step('keyboard', () => go(b('Show the keyboard')), 700)
  await step('field', () => go(p.getByRole('textbox', { name: 'What it looks like' })))
  await step('type', async () => { for (const k of ['a', 'ß', 'b']) await go(p.locator(`[role=group] button`, { hasText: new RegExp(`^${k}$`, 'i') }).first()) }); await pic(3)
  await step('scan', () => go(b('Scan')), 2600); await pic(4); await settle(p, 900)
  await step('send', () => go(b('Put on a shelf')), 1300); await pic(5)
  await step('typed scan', async () => { await go(b('Scan')); await settle(p, 800); const d = p.getByRole('dialog'); await go(d.getByRole('textbox')); await p.keyboard.type('LP-77'); await p.keyboard.press('Enter') }, 1400); await pic(6)
  await step('send again', () => go(b('Put on a shelf')), 1400); await pic(7)
  await step('bell', () => go(b(/Notifications/).last()), 900); await pic(8); await step('esc', () => p.keyboard.press('Escape'), 700)
  await step('shelves', () => page('Shelves'), 900); await pic(9)
  await step('open C', () => go(p.getByRole('row', { name: /old store/ }).getByText('The old store')), 1200); await pic(10)
  await step('open C again', () => go(p.getByRole('row', { name: /old store/ }).getByText('The old store')), 1200); await pic(11)
  await step('tick C', () => go(p.getByRole('row', { name: /old store/ }).getByRole('checkbox')), 400)
  await step('sell', () => go(b('Sell 2')), 800); await step('yes', () => go(b('Sell')), 1100); await pic(12)
  await step('undo', () => go(b('Undo')), 900); await pic(13)
  await p.done()
}
