const D = '/home/user/liquid-glass/.work/out/hunt/r55-6'
module.exports = async (x) => {
  const { open, settle } = x
  const p = await open('radio/App', { nogl: process.env.GL !== '1', width: 1100, height: 860, wait: 2500 }), { step, b, pic } = require(D + '/lib.cjs')(x, p, 'rg')
  await pic(1)
  await step('stick', async () => { const r = await p.getByRole('slider', { name: 'Turn the antenna' }).boundingBox(); await p.mouse.move(r.x + r.width / 2, r.y + r.height / 2); await p.mouse.down(); await p.mouse.move(r.x + r.width, r.y + 60, { steps: 4 }); await settle(p, 900); await pic(2); await p.mouse.up() }, 900)
  await step('tab', () => p.getByRole('tab', { name: /Field/ }).click(), 1200)
  await step('heat', async () => { const r = await p.getByRole('slider', { name: /Contacts/ }).boundingBox(); await p.mouse.click(r.x + r.width * .3, r.y + r.height * .7) }, 1200); await pic(3)
  await step('dark, keys', async () => { await p.evaluate(() => { document.documentElement.dataset.theme = 'dark' }); await b('Keys').click(); await settle(p, 1500); await p.getByRole('button', { name: /^Next log/ }).click() }, 1500); await pic(4)
  await step('bare letter', () => p.keyboard.press('q'), 500); await pic(5)
  await step('tab out, done', async () => { await p.keyboard.press('Tab'); await settle(p, 300); await b('Done').click(); await p.evaluate(() => scrollTo(0, 1500)) }, 1500); await pic(6)
  await p.done()
}
