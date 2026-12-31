const { said, F, shot } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('trip/Trip', { width: 1000, height: 800, wait: 3000, timeout: 60000 })
  await shot(p, 'q1'); await p.getByRole('button', { name: /School/ }).click(); await settle(p, 3000); await p.mouse.move(700, 330); await settle(p, 1200); await shot(p, 'q2'); await p.getByRole('radio', { name: 'Pack' }).click(); await settle(p, 1500); await p.getByRole('radio', { name: 'Dark' }).click(); await settle(p, 2500); await shot(p, 'q3'); await p.locator('footer').last().scrollIntoViewIfNeeded(); await settle(p, 2500); await shot(p, 'q4'); await p.done()
}
