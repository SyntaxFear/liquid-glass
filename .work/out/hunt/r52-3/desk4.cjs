const { said, F, shot } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('desk/Desk', { width: 1100, height: 760, wait: 3000, timeout: 60000 }), L = console.log
  const r = await p.locator('rect[data-one="1"][data-mark=bar]').first().boundingBox(); await p.mouse.move(r.x + 20, r.y + 8); await settle(p, 1500); await p.mouse.down(); await p.mouse.move(r.x + 60, r.y + 8, { steps: 6 }); await p.mouse.move(r.x + 140, r.y + 8, { steps: 6 }); await settle(p, 1500); await shot(p, 'h1'); await p.mouse.up(); await settle(p, 1200); await p.getByRole('radio', { name: 'Dark' }).click(); await settle(p, 1500); await p.mouse.move(r.x + 90, r.y + 8); await settle(p, 1500); await shot(p, 'h2')
  await p.getByRole('button', { name: 'Gazelle, new chain' }).last().click(); await settle(p, 1200); await p.getByRole('button', { name: 'Work out' }).click(); await settle(p, 2000); await p.keyboard.type('12*7'); await p.keyboard.press('Enter'); await settle(p, 1000); await shot(p, 'h3'); await p.keyboard.press('Escape'); await settle(p, 1200)
  await p.getByRole('button', { name: 'Settings', exact: true }).first().click(); await settle(p, 1200); await p.getByRole('button', { name: /Turn the light/ }).last().click(); await p.keyboard.down('Control'); await p.keyboard.down('Shift'); await settle(p, 1200); await shot(p, 'h4'); await p.keyboard.up('Shift'); await p.keyboard.up('Control')
  await p.done()
}
