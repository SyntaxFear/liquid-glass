const D = '/home/user/liquid-glass/.work/out/hunt/r57-6'
module.exports = async (x) => {
  const { open, ok, settle } = x
  const p = await open('power/App', { width: 1100, height: 800, theme: process.env.TH || 'light', timeout: 40000 })
  const { pic, step, b, foc } = require(D + '/lib.cjs')(x, p, 'pg' + (process.env.TH || 'light'))
  await step('charge', () => b('Charge').click(), 1500); await step('island', () => b(/The car is charging/).click(), 2000); await pic(1); await step('e', () => p.keyboard.press('Escape'), 1500)
  await step('use', () => p.getByRole('link', { name: 'Your use' }).first().click(), 2500); await step('car', () => b('Where is the car?').click(), 1500); await step('m', () => b(/^Month/).click(), 2500); await pic(2); await step('e', () => p.keyboard.press('Escape'), 1000)
  await step('how', () => p.getByRole('link', { name: 'How it works' }).first().click(), 1500); await step('s', () => p.evaluate(() => scrollTo({ top: 300, behavior: 'instant' })), 1500); await pic(3)
  await step('bills', () => p.getByRole('link', { name: 'Bills' }).first().click(), 4000); await pic(4)
  await p.done()
}
