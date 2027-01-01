// real glass, dark and light, and a few steps the others did not take
module.exports = async (x) => {
  const { settle } = x, { p, step, b, hit, tab, key, pic } = await require('/home/user/liquid-glass/.work/out/hunt/r57-7/lib.cjs').start(x, 'hall/App', 'g1')
  await settle(p, 2500)
  await step('plot', async () => { const r = await p.getByRole('slider', { name: /Routes by/ }).boundingBox(); await p.mouse.move(r.x + r.width * .6, r.y + 120, { steps: 4 }) }, 1200, 'plot')
  await step('me', () => hit(p.getByRole('link', { name: 'Me' })), 1500)
  await step('radar', async () => { const r = await p.getByRole('slider', { name: /Strength/ }).boundingBox(); await p.mouse.move(r.x + r.width * .7, r.y + 120, { steps: 4 }) }, 1200, 'radar')
  await step('tilt', async () => { const r = await p.getByText('Nino Lomidze').boundingBox(); await p.mouse.move(r.x + 250, r.y - 60, { steps: 6 }) }, 1000, 'tilt')
  await step('tab to its button', async () => { await tab(/Rent shoes/) }, 500); await step('enter', () => key('Enter'), 1500, 'shoes')
  await p.done()
}
