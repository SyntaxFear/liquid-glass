const D = '/home/user/liquid-glass/.work/out/hunt/r56-6'
module.exports = async (x) => {
  const { open, ok, settle } = x, p = await open('room/App', { width: 1000, height: 760, theme: process.env.DARK ? 'dark' : 'light', wait: 2000 })
  const { pic, step, b } = require(D + '/lib.cjs')(x, p, 'rg' + (process.env.DARK ?? '')), go = (l) => l.click()
  await pic(1); await step('next', () => go(b('Next card')), 1200); await pic(2)
  await step('words', () => go(p.getByRole('link', { name: 'Words' })), 2200); await step('over', async () => { const r = await p.getByRole('slider').boundingBox(); await p.mouse.move(r.x + r.width / 2, r.y + r.height / 2, { steps: 3 }) }, 1200); await pic(3)
  await step('play', async () => { await go(p.getByRole('link', { name: 'Book' })); await settle(p, 800); await p.getByRole('textbox', { name: 'Name of the team' }).fill('Us'); await go(b('Book')); await settle(p, 1500); await go(b('Book')) }, 2200); await step('hint', () => go(p.getByText('The painting')), 250); await pic(4); await settle(p, 1200); await pic(5)
  await step('times', () => go(p.getByRole('link', { name: 'Times' })), 1800); await pic(6)
  await p.done()
}
