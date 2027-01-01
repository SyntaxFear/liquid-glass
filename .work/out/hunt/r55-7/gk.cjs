// real glass: a recipe (cook)
module.exports = async ({ open, ok, settle }) => {
  const dark = !!process.env.DARK
  const p = await open('cook/App', { width: 820, height: 800, theme: dark ? 'dark' : 'light', wait: 2500 })
  const { step, b, pic } = require('/home/user/liquid-glass/.work/out/hunt/r55-7/lib.cjs')({ ok, settle }, p, 'gk' + (dark ? 'd' : ''))
  await p.evaluate(() => window.news()); await settle(p, 1200); await pic('1')
  await step('next', () => b('Next card').click(), 1500)
  await step('cook', () => p.getByRole('button', { name: 'Cook it' }).first().click(), 2500)
  await step('turn', () => b('Turn over').click(), 2500); await pic('2')
  await step('buy', () => b('Buy the rest').click(), 800)
  await step('oven', () => p.getByRole('radio', { name: 'Oven' }).click(), 2500); await pic('3')
  await step('scroll', async () => { await p.getByRole('radio', { name: 'Card' }).click(); await settle(p, 500); await p.evaluate(() => scrollTo(0, 500)) }, 2500); await pic('4')
  await step('basket', () => p.getByRole('button', { name: /^Basket/ }).click(), 2500); await pic('5')
  await step('esc', () => p.keyboard.press('Escape'), 900)
  await step('share', () => b('Share').click(), 2500); await pic('6')
  await p.done()
}
