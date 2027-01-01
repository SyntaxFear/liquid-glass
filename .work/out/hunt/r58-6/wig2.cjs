const D = '/home/user/liquid-glass/.work/out/hunt/r58-6'
module.exports = async (x) => {
  const { open, settle } = x
  const p = await open('wind/App', { theme: process.env.TH || 'light', width: 1000, height: 820 })
  const { pic, step, b } = require(D + '/lib.cjs')(x, p, 'wg')
  await settle(p, 2500); await step('S1', () => p.getByRole('row', { name: /Turbine S1/ }).getByText('Turbine S1').click(), 2000); await step('tick', () => p.getByRole('row', { name: /Yaw/ }).getByRole('checkbox').click(), 1200); await pic(1)
  await step('plan', () => b(/Plan a visit/).click(), 2500); await pic(2); await step("dark in sheet", () => p.evaluate(() => { document.documentElement.dataset.theme = "dark" }), 2500); await pic(3); await step("esc", () => p.keyboard.press("Escape"), 1500)
  await step('notes', () => p.getByRole('link', { name: 'Notes' }).click(), 2500); await step('read', async () => { await p.locator('[role=slider]').focus(); await p.keyboard.press('ArrowRight') }, 1500); await pic(4); await step("year", () => p.getByText("This year").click(), 2600); await pic(5)
  await p.done()
}
