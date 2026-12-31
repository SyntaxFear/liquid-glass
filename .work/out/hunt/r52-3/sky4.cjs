const { said, F, shot } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('sky/Sky', { width: 1100, height: 760, wait: 3000, timeout: 60000 }), L = console.log
  await p.mouse.move(200, 260); await settle(p, 1500); await shot(p, 'd1'); await p.mouse.click(200, 300); await settle(p, 2500); await p.getByRole('checkbox', { name: /^A 1/ }).click(); await p.locator('footer').last().getByRole('radio', { name: 'Dark' }).click(); await settle(p, 1500); await p.evaluate(() => scrollTo(0, 120)); await settle(p, 2500); await shot(p, 'd2'); L(await said(p))
  await p.evaluate(() => scrollTo(0, 0)); await settle(p, 500); await p.getByRole('button', { name: 'Put in the bag' }).click(); await settle(p, 3000); await shot(p, 'd3')
  await p.keyboard.press('Escape'); await settle(p, 1500); await p.locator('footer').last().getByRole('button', { name: 'Members' }).click(); await settle(p, 2500); await shot(p, 'd4')
  await p.done()
}
