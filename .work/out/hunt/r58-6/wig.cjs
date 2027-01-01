const D = '/home/user/liquid-glass/.work/out/hunt/r58-6'
module.exports = async (x) => {
  const { open, settle } = x
  const p = await open('wind/App', { theme: process.env.TH || 'light', width: 1000, height: 820 })
  const { pic, step, b } = require(D + '/lib.cjs')(x, p, 'wg')
  await settle(p, 2500); await step('S1', () => p.getByRole('row', { name: /Turbine S1/ }).getByText('Turbine S1').click(), 2000); await step('tick', () => p.getByRole('row', { name: /Yaw/ }).getByRole('checkbox').click(), 1200); await pic(1)
  await step('plan', () => b(/Plan a visit/).click(), 2500); await step('mark', () => b(/Mark/).click(), 2500); await pic(2); await step('esc', async () => { await p.keyboard.press('Escape'); await settle(p, 900); await p.keyboard.press('Escape') }, 1500)
  await step('notes', () => p.getByRole('link', { name: 'Notes' }).click(), 2500); await step('read', async () => { await p.locator('[role=slider]').focus(); await p.keyboard.press('ArrowRight') }, 1500); await pic(3)
  await step('rec', () => p.getByRole('link', { name: 'Recorder' }).click(), 1500); await step('calc', () => b('Work out').click(), 2000); await pic(4); await step('bell', async () => { await p.keyboard.press('Escape'); await settle(p, 900); await b(/Notif/).click() }, 2200); await pic(5)
  await step('files', async () => { await p.keyboard.press('Escape'); await settle(p, 900); await p.getByRole('link', { name: 'Files' }).click(); await settle(p, 800); await b(/Oil/).first().click() }, 2500); await pic(6)
  await p.done()
}
