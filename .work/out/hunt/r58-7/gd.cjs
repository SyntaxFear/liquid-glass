module.exports = async (x) => {
  const { settle } = x, { p, step, b, hit, pic, key } = await require('/home/user/liquid-glass/.work/out/hunt/r58-7/lib.cjs').start(x, 'drive/App', 'gd', { width: 1000, height: 760 })
  await settle(p, 1500)
  await step('settings', () => hit(b('Settings')), 900); await step('dark', () => hit(p.getByRole('radio', { name: 'Dark' })), 2500, 'dark')
  await step('theory', () => hit(b('Theory')), 2000, 'cards')
  await step('points', () => hit(b('Points')), 1800); await step('more', () => hit(b('Answer three more')), 2500, 'points')
  await step('start', () => hit(b('Start')), 1500)
  await step('call', () => hit(b('Call Petra')), 2000, 'call')
  await step('answer', () => hit(b('Answer')), 1800); await step('answer', () => hit(b('Answer')), 2800, 'on')
  await step('leave', () => hit(b('Leave')), 2000)
  await step('book', () => hit(b('Book')), 3000, 'book')
  await p.done()
}
