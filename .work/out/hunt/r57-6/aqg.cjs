const D = '/home/user/liquid-glass/.work/out/hunt/r57-6'
module.exports = async (x) => {
  const { open, ok, settle } = x
  const p = await open('aqua/App', { width: 1000, height: 760, theme: process.env.TH || 'light', timeout: 40000, quiet: true })
  const { pic, step, b, foc } = require(D + '/lib.cjs')(x, p, 'ag' + (process.env.TH || 'light'))
  await pic(1); await step('otto', () => b(/Otto/).first().click(), 2500); await pic(2); await step('e', () => p.keyboard.press('Escape'), 1000)
  await step('show', () => b('Seats').click(), 1500); await step('s', async () => { await p.getByRole('checkbox', { name: /^B 4/ }).click() }, 1500); await pic(3); await step('pay', () => b('Take them').click(), 2000); await pic(4)
  await p.done()
}
