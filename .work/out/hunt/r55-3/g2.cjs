const { focus, pic, wide } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('recipes/App', { width: 1100, height: 800 }); const B = (n) => p.getByRole('button', { name: n, exact: true })
  const q = await p.context().newPage(); await q.goto(p.url()); await q.waitForTimeout(1500); await q.getByRole('button', { name: 'Choose', exact: true }).click(); await settle(q, 600); await B('Accept all').click(); await settle(p, 700); console.log('other tab asks still', await q.getByRole('dialog').count()); await q.close(); await p.bringToFront()
  await B('Cook Barley soup').click(); await settle(p, 1800); await pic(p, 'g2a')
  await p.getByRole('link', { name: 'Markets' }).first().click(); await settle(p, 1800); await p.getByRole('button', { name: 'Market hall' }).first().click(); await settle(p, 1000); await pic(p, 'g2b'); await p.evaluate(() => scrollTo(0, 9999)); await settle(p, 900); await B('Cookies').click(); await settle(p, 1400); await p.getByRole('switch', { name: /Maps/ }).click(); await B('Save choice').click(); await settle(p, 1200); await pic(p, 'g2c'); console.log(await focus(p))
  await p.done()
}
