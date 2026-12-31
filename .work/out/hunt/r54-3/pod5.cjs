const { focus, pic, wide } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => {
  let p = await open('podcast/App', { width: 1280, height: 900, theme: 'dark', wait: 3500 })
  const go = async (n) => { await p.getByRole('link', { name: n, exact: true }).click(); await settle(p, 1500) }
  const hm = p.getByRole('slider', { name: 'Plays by the hour' }), b = await hm.boundingBox(); await p.mouse.move(b.x + b.width * 0.5, b.y + 70, { steps: 4 }); await settle(p, 1200); await pic(p, 'p5a')
  const tm = p.getByRole('slider', { name: 'Listeners by country' }), t = await tm.boundingBox(); await p.mouse.move(t.x + 500, t.y + 100, { steps: 3 }); await settle(p, 1200); await pic(p, 'p5b')
  await go('Sound'); await pic(p, 'p5c'); await go('Cover'); await p.getByRole('button', { name: /^Choose a gradient/ }).click(); await settle(p, 2000); await pic(p, 'p5d'); await p.keyboard.press('Escape'); await settle(p, 700); await p.getByRole('button', { name: /^Icon/ }).click(); await settle(p, 2000); await pic(p, 'p5e'); await p.keyboard.press('Escape'); await p.keyboard.press('Escape'); await settle(p, 700); await p.getByRole('button', { name: 'Theme' }).click(); await go('Keys'); await pic(p, 'p5f')
  await p.done()
}
