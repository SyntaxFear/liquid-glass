const D = '/home/user/liquid-glass/.work/out/hunt/r56-6'
module.exports = async (x) => { const { open, ok, settle } = x, p = await open('desk/App', { width: 390, height: 844, touch: true, wait: 2200 })
  const { pic, step, b } = require(D + '/lib.cjs')(x, p, 'dg'), go = (l) => l.tap(), tab = (n) => go(p.getByRole('tab', { name: n }))
  await step('job', () => go(p.getByText('Subtitles, part two')), 1800); await pic(1); await step('sign', () => go(p.getByRole('button', { name: /Sign of the job/ })), 1500); await pic(2); await p.keyboard.press('Escape'); await settle(p, 900); await p.keyboard.press('Escape'); await settle(p, 1200)
  await step('words', () => tab('Words'), 1800); await pic(3); await step('turn', () => go(p.getByText('ზღვა')), 1500); await pic(4); await step('next', () => go(b('Next card')), 1500); await pic(5)
  await step('me', () => tab('Me'), 1500); await step('dark', () => go(p.getByRole('radio', { name: 'Dark' })), 1500); await pic(6); await step('words', () => tab('Words'), 1800); await pic(7); await step('shelf', async () => { await tab('Shelf'); await settle(p, 600); await go(b(/start/i)) }, 2600); await pic(8)
  await p.done() }
