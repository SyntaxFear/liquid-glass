module.exports = async (x) => {
  const { settle } = x, { p, step, b, hit, pic } = await require('/home/user/liquid-glass/.work/out/hunt/r58-7/lib.cjs').start(x, 'ski/App', process.env.DARK ? 'g1d' : 'g1')
  await settle(p, 2500); await pic('home')
  await step('accept', () => hit(b('Accept all')), 2000, 'acc')
  await step('passes', () => p.evaluate(() => document.getElementById('Passes').scrollIntoView()), 2000, 'pass')
  await step('race', async () => { await hit(b('Ski it')) }, 2500, 'race')
  await step('book', () => hit(b('Book a lesson')), 3500, 'book')
  await p.done()
}
