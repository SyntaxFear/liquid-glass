const { focus, pic, wide } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('roast/App', { theme: 'dark', width: 1100, height: 860, wait: 3000 })
  const tab = async (n) => { await p.getByRole('tab', { name: n }).click(); await settle(p, 2500) }
  const ch = p.getByRole('slider', { name: 'Santos, price' }), b = await ch.boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + 100, { steps: 3 }); await settle(p, 1500); await pic(p, 'g1')
  await tab('Blends'); await p.mouse.move(5, 5); await settle(p, 1500); await pic(p, 'g2'); await p.getByRole('button', { name: 'Taste of Noon' }).click(); await settle(p, 3000); await pic(p, 'g3')
  await p.getByRole('button', { name: 'Theme' }).click(); await settle(p, 3500); await pic(p, 'g4'); await tab('Tasting'); await pic(p, 'g5'); await tab('Stock'); await p.getByRole('button', { name: 'Start the camera' }).click(); await settle(p, 1200); await p.evaluate(() => (window.codes = ['4006381333931'])); await settle(p, 2500); await pic(p, 'g6')
  await p.done()
}
