// real glass, both apps by NAME
module.exports = async ({ open, ok, settle }) => {
  const dark = !!process.env.DARK
  const L = require('/home/user/liquid-glass/.work/out/hunt/r55-7/lib.cjs')
  const p = await open('qso/App', { width: 820, height: 800, theme: dark ? 'dark' : 'light', wait: 2500 })
  const { step, b, pic } = L({ ok, settle }, p, 'g' + (dark ? 'd' : ''))
  await p.evaluate(() => window.spot(2))
  await step('new', () => b('New contact').click(), 2500); await pic('1')
  await step('esc', () => p.keyboard.press('Escape'), 800)
  await step('card', () => p.getByRole('tab', { name: 'Card' }).click(), 2000)
  await step('turn', () => b('Turn over').click(), 2500); await pic('2')
  await step('fonts', () => p.getByRole('combobox').first().click(), 2200); await pic('3')
  await step('esc', () => p.keyboard.press('Escape'), 500)
  await step('send', () => b('Send').click(), 2500); await pic('4')
  await step('esc', () => p.keyboard.press('Escape'), 1000)
  await step('mast', () => p.getByRole('tab', { name: 'Mast' }).click(), 3000); await pic('5')
  await step('apps', () => p.getByRole('button', { name: 'Apps' }).click(), 2500); await pic('6')
  await p.done()
}
