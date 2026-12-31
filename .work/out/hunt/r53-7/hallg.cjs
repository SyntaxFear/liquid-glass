const D = '/home/user/liquid-glass/.work/out/hunt/r53-7'
module.exports = async (x) => {
  const { open, ok, settle } = x
  const p = await open('hall/App', { width: 900, height: 900, theme: 'dark', wait: 2500 })
  const { pic, foc, step, b } = require(D + '/lib.cjs')(x, p, 'hg')
  await step('zo', async () => { await p.getByRole('combobox', { name: 'Maker' }).click(); await b('z').click(); await b('o').click() }, 1500); await pic(1)
  await step('pick', () => p.getByRole('option', { name: 'Zoë Müller' }).click()); await step('on', () => b('Go on').click(), 1000)
  await step('name', async () => { await b('b').click(); await b('return').click() }, 1200); await pic(2)
  await step('market', () => p.getByRole('radio', { name: 'Market' }).click(), 1500)
  const c = await p.getByRole('slider', { name: 'Price of a kilo' }).boundingBox(); await p.mouse.move(c.x + 300, c.y + 100); await settle(p, 1500); await pic(3)
  await step('light', () => p.evaluate(() => { document.documentElement.dataset.theme = 'light' }), 1500); await pic(4)
  await p.done()
}
