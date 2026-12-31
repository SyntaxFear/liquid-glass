const { pic } = require('./lib.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('studio/Studio', { width: 1000, height: 760, wait: 2500 }), b = (n) => p.getByRole('button', { name: n, exact: true })
  await b('New').click(); await settle(p, 2500); const s = await p.getByRole('dialog').getByLabel('Sheet').first().boundingBox(); await p.mouse.move(s.x + 40, s.y + 60); await p.mouse.down(); await p.mouse.move(s.x + 200, s.y + 160, { steps: 10 }); await p.mouse.up(); await settle(p, 800); await pic(p, 'r1')
  await p.getByRole('radio', { name: 'Ground' }).click(); await settle(p, 1800); await pic(p, 'r2'); await p.getByRole('radio', { name: 'Drawing' }).click(); await p.keyboard.press('Escape'); await settle(p, 1500); await b('Leave').click(); await settle(p, 2000); await b('Theme').click(); await settle(p, 1500); await p.getByRole('tab', { name: 'Theme' }).click(); await settle(p, 1200); await p.locator('main form button').first().click(); await settle(p, 2500); await pic(p, 'r3'); await p.done()
}
