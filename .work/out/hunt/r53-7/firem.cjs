const D = '/home/user/liquid-glass/.work/out/hunt/r53-7'
module.exports = async (x) => {
  const { open, ok, settle } = x
  const p = await open('fire/App', { nogl: true, width: 390, height: 780, touch: true, wait: 4000 })
  const { pic, foc, step, b } = require(D + '/lib.cjs')(x, p, 'fm')
  const d = () => p.getByRole('dialog').last()
  await pic(1)
  const disc = p.locator('button[data-glass-map-place], [aria-label="Calls in town"] ~ * button').first(); 
  await step('list smoke', () => p.getByRole('button', { name: /^Smoke in a kitchen/ }).last().tap(), 1200); await pic(2)
  await step('report', () => b('Report').tap(), 900); await pic(3)
  await step('note', () => p.getByRole('treeitem', { name: /note/ }).tap(), 600); await pic(4)
  await step('send', () => d().getByRole('button', { name: 'Send' }).tap(), 1300); await pic(5)
  await step('fails', () => d().getByRole('button', { name: /South/ }).tap(), 1200); await step('south', () => d().getByRole('button', { name: /South/ }).tap(), 1800); await pic(6)
  await step('hours', () => p.getByRole('tab', { name: 'Hours' }).tap(), 900); await pic(7)
  const h = await p.getByRole('slider', { name: 'Calls by the hour' }).boundingBox(); console.log(JSON.stringify(h))
  await step('cell', () => p.touchscreen.tap(h.x + h.width * .6, h.y + h.height * .8)); await pic(8); console.log(await p.getByTestId('read').textContent())
  await step('this week', () => p.getByRole('radio', { name: 'This week' }).tap(), 900); await pic(9); console.log(await p.getByTestId('read').textContent())
  await step('crews', () => p.getByRole('tab', { name: 'Crews' }).tap(), 900); await pic(10)
  await step('south wins', async () => { for (let i = 0; i < 4; i++) { await p.getByRole('button', { name: /South/ }).tap(); await settle(p, 250) } }, 1300); await pic(11)
  await step('back to map', () => p.getByRole('tab', { name: 'Calls' }).tap(), 900); await pic(12)
  await p.done()
}
