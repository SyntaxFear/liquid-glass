const D = '/home/user/liquid-glass/.work/out/hunt/r56-6'
module.exports = async (x) => {
  const { open, ok, settle } = x, p = await open('lost/App', { width: 1000, height: 760, theme: 'dark' })
  const { pic, step, b } = require(D + '/lib.cjs')(x, p, 'lg'), go = (l) => l.click(), page = async (n) => { await go(p.getByRole('button', { name: new RegExp('^' + n) }).last()) }
  await step('icon', () => go(p.getByRole('button', { name: /^Kind/ })), 1500); await pic(1); await p.keyboard.press('Escape'); await settle(p, 600)
  await step('board', () => go(b('Show the keyboard')), 1500); await pic(2)
  await step('claims', () => page('Claims'), 1500); await pic(3); await step('no', () => go(b('Not theirs').last()), 1500); await pic(4)
  await step('numbers', () => page('Numbers'), 1000); await step('most', () => go(b('The most')), 1200); await pic(5)
  await step('light', () => go(b(/Switch to light/)), 1500); await pic(6)
  await step('scan', async () => { await page('Counter'); await settle(p, 500); await go(b('Scan')) }, 2400); await pic(7)
  await p.done()
}
