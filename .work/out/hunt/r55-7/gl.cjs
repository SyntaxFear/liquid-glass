// real glass: the library
module.exports = async ({ open, ok, settle }) => {
  const dark = !!process.env.DARK
  const p = await open('lib2/App', { width: 1100, height: 760, theme: dark ? 'dark' : 'light', wait: 2500 })
  const { step, b, pic } = require('/home/user/liquid-glass/.work/out/hunt/r55-7/lib.cjs')({ ok, settle }, p, 'gl' + (dark ? 'd' : ''))
  await step('turn', () => b('Turn over').first().click(), 2500); await pic('1')
  await step('bell', () => b(/^News/).click(), 2500); await pic('2')
  await step('esc', () => p.keyboard.press('Escape'), 900)
  await step('bag', () => b(/^Bag/).click(), 2500); await pic('3')
  await step('esc', () => p.keyboard.press('Escape'), 900)
  await step('apps', () => b('Apps').click(), 2500); await pic('4')
  await p.done()
}
