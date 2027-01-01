module.exports = async (x) => {
  const { settle } = x, { p, step, tab, key, pic } = await require('/home/user/liquid-glass/.work/out/hunt/r56-7/lib.cjs').start(x, 'car/App', 'c4')
  await settle(p, 800)
  await step('offer', async () => { await tab(/Nissan/); await key('End', 'Enter') }, 800); await step('say', async () => { await p.keyboard.type('7000'); await key('Enter') }, 1100, 'offer')
  await step('money', async () => { await tab(/radio Car|tab Car/); await key('ArrowRight') }, 900)
  await step('chart', async () => { await tab(/What others/); await key('ArrowLeft', 'ArrowLeft', 'Home') }, 500)
  await step('before', async () => { await tab(/Month after/, true); await key('Enter') }, 600, 'm')
  await step('garage', async () => { await tab(/Dealer/); await key('ArrowDown', 'ArrowDown') }, 700)
  await step('sankey', async () => { await tab(/What it costs/); await key('ArrowRight', 'End') }, 600, 'sank')
  await step('zoe', async () => { await tab(/open/); await key('ArrowRight', 'Enter') }, 900, 'zoe')
  await p.done()
}
