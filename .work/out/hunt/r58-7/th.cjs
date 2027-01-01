module.exports = async (x) => {
  const { settle } = x, { p, step, b, hit, pic } = await require('/home/user/liquid-glass/.work/out/hunt/r58-7/lib.cjs').start(x, 'drive/App', 'th', { width: 800, height: 400 })
  await settle(p, 1500)
  await step('settings', () => hit(b('Settings')), 900, '0'); await step('dark', () => hit(p.getByRole('radio', { name: 'Dark' })), 2500, '1')
  await step('wait', () => settle(p, 4000), 10, '2'); await step('mouse away', () => p.mouse.move(500, 300), 2500, '3')
  await step('off and back', async () => { await hit(b('Theory')); await settle(p, 800); await hit(b('Settings')) }, 2500, '4')
  await step('light', () => hit(p.getByRole('radio', { name: 'Light' })), 5000, '5')
  await step('dark again', () => hit(p.getByRole('radio', { name: 'Dark' })), 5000, '6')
  await p.done()
}
