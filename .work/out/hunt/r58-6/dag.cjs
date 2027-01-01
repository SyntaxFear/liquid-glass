const D = '/home/user/liquid-glass/.work/out/hunt/r58-6'
module.exports = async (x) => {
  const { open, settle } = x
  const p = await open('dance/App', { theme: 'light', width: 1000, height: 860 })
  const { pic, step, b } = require(D + '/lib.cjs')(x, p, 'dg'), nav = (n) => p.getByRole('tab', { name: n, exact: true }).click(), flip = (t) => p.evaluate((t) => { document.documentElement.dataset.theme = t }, t)
  await settle(p, 2500); await step('song', () => b(/Corner turn/).first().click(), 1200)
  await step('hold a band', async () => { const q = await p.getByRole('group', { name: 'Sound of the room' }).boundingBox(); await p.mouse.move(q.x + q.width * 0.42, q.y + q.height * 0.5); await p.mouse.down(); await p.mouse.move(q.x + q.width * 0.42, q.y + q.height * 0.3, { steps: 6 }); await settle(p, 1200); await pic(1); await p.mouse.up() }, 500)
  await step('steps', () => nav('Steps'), 2500); await step('read', async () => { await p.locator('[role=slider]').last().focus(); await p.keyboard.press('ArrowRight') }, 1500); await pic(2); await step('look', () => b(/part 1/).click(), 3000); await pic(3); await step('dark', () => flip('dark'), 2200); await pic(4); await step('esc', () => p.keyboard.press('Escape'), 1200)
  await step('term', () => nav('Term'), 2500); await pic(5); await step('music', () => nav('Music'), 2500); await pic(6)
  await p.done()
}
