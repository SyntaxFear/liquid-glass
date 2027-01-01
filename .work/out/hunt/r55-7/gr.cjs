// real glass: the running club
module.exports = async ({ open, ok, settle }) => {
  const dark = !!process.env.DARK
  const p = await open('run/App', { width: 390, height: 800, touch: true, theme: dark ? 'dark' : 'light', wait: 2500 })
  const { step, b, pic } = require('/home/user/liquid-glass/.work/out/hunt/r55-7/lib.cjs')({ ok, settle }, p, 'gr' + (dark ? 'd' : ''))
  const tab = (n) => p.getByRole('radio', { name: n }).or(p.getByRole('tab', { name: n })).first().tap()
  await step('turn', () => b('Turn over').first().tap(), 2500); await pic('1')
  await step('club', () => tab('Club'), 2500); await pic('2')
  await step('shop', () => tab('Shirts'), 2500); await pic('3')
  await step('pay', () => b('Check out').tap(), 3000); await pic('4')
  await step('runs', () => b('To the runs').tap(), 2000)
  await step('more', () => b('More').first().tap(), 2500); await pic('5')
  await p.done()
}
