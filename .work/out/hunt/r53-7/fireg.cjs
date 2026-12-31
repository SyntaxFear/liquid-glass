const D = '/home/user/liquid-glass/.work/out/hunt/r53-7'
module.exports = async (x) => {
  const { open, ok, settle } = x
  const p = await open('fire/App', { width: 1000, height: 760, theme: 'light', wait: 4500 })
  const { pic, foc, step, b } = require(D + '/lib.cjs')(x, p, 'fg')
  await step('cat', () => p.getByRole('button', { name: /^Cat on a roof/ }).last().click(), 1800); await pic(1)
  await step('report', () => b('Report').click(), 1800); await pic(2)
  await p.evaluate(() => { document.documentElement.dataset.theme = 'dark' }); await settle(p, 1200); await pic(3)
  await step('send', () => p.getByRole('dialog').getByRole('button', { name: 'Send' }).click(), 2200); await pic(4)
  await step('cancel', () => b('Cancel').click(), 1000)
  await step('hours', () => p.getByRole('tab', { name: 'Hours' }).click(), 1200)
  const h = await p.getByRole('slider', { name: 'Calls by the hour' }).boundingBox(); await p.mouse.move(h.x + 300, h.y + 100); await settle(p, 1500); await pic(5)
  await step('crews', () => p.getByRole('tab', { name: 'Crews' }).click(), 1200)
  await step('hill', async () => { for (let i = 0; i < 3; i++) await p.getByRole('button', { name: /Hill/ }).click() }, 1500); await pic(6)
  await p.done()
}
