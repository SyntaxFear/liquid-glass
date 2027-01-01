const D = '/home/user/liquid-glass/.work/out/hunt/r57-6'
module.exports = async (x) => {
  const { open, ok, settle } = x
  const p = await open('tram/App', { width: 900, height: 700, theme: process.env.TH || 'light', timeout: 50000, quiet: true })
  const { pic, step, b } = require(D + '/lib.cjs')(x, p, 'tg' + (process.env.TH || 'light'))
  await step('call', () => p.evaluate(() => { late(4); ring() }), 2500); await pic(1); await step('answer', () => b('Answer').click(), 2500); await pic(2)
  await step('news', () => b('Look').click(), 2500); await pic(3); await step('lock', () => p.evaluate(() => lock()), 2500); await pic(4); await step('code', async () => { await p.getByRole('slider').locator('visible=true').last().focus(); await p.keyboard.press('End'); await settle(p, 1500); await p.keyboard.type('77') }, 1000); await pic(5)
  await p.done()
}
