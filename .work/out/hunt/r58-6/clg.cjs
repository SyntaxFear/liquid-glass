const D = '/home/user/liquid-glass/.work/out/hunt/r58-6'
module.exports = async (x) => {
  const { open, settle } = x
  const p = await open('clay/App', { theme: process.env.TH || 'light', width: 1000, height: 900 })
  const { pic, step, b } = require(D + '/lib.cjs')(x, p, 'cg'), flip = (t) => p.evaluate((t) => { document.documentElement.dataset.theme = t }, t)
  await settle(p, 2500); await step('hover', () => b(/Magnify/).hover(), 2000); await pic(1)
  await step('ash', () => p.getByText('Ash').click(), 1800); await step('hover', () => b(/Magnify/).hover(), 1500); await step('dark', () => flip('dark'), 2000); await pic(2); await step('bell', () => b(/Notifications/).first().click(), 2500); await pic(3)
  await step('order', async () => { await p.keyboard.press('Escape'); await settle(p, 1200); await b(/Order for/).click() }, 3000); await pic(4); await step('esc', () => p.keyboard.press('Escape'), 1500)
  await step('glazes', () => p.getByRole('link', { name: 'Glazes' }).click(), 2500); await pic(5); await step('light', () => flip('light'), 1200); await step('shelf', () => p.getByRole('link', { name: 'My shelf' }).click(), 2500); await pic(6)
  await p.done()
}
