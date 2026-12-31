const D = '/home/user/liquid-glass/.work/out/hunt/r54-7'
module.exports = async (x) => {
  const { open, settle } = x
  const p = await open('pod/App', { width: 1100, height: 900, wait: 2500 }), { step, b } = require(D + '/lib.cjs')(x, p, 'pg')
  const pic = (n) => p.screenshot({ path: `${D}/pg-${n}.png` })
  await step('word', async () => { await p.mouse.move(275, 390) }, 1500); await pic(1)
  await step('dock grown', async () => { const r = await p.getByRole('toolbar', { name: 'Rooms' }).getByRole('button').nth(1).boundingBox(); await p.mouse.move(r.x + 20, r.y + 20, { steps: 4 }) }, 1500); await pic(2)
  await step('plan', () => b('Plan, New').click(), 3000); await pic(3)
  await step('dark, call', async () => { await p.evaluate(() => { document.documentElement.dataset.theme = 'dark' }); await b('Transcript').click() }, 3000); await pic(4)
  await p.done()
}
