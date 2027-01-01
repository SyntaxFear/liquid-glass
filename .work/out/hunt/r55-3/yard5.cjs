const { focus, pic, wide } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('yard/App', { width: 1100, height: 760, theme: 'dark' }); const B = (n, o = {}) => p.getByRole('button', { name: n, exact: true, ...o })
  const g = await p.getByRole('slider', { name: /winter/ }).boundingBox(); await p.mouse.move(g.x + g.width * .45, g.y + 116); await settle(p, 1200); await pic(p, 'y5a')
  await B('Who asked').click(); await settle(p, 1200); const s = await p.getByRole('slider').first().boundingBox(); await p.mouse.move(s.x + s.width / 2, s.y + 84); await settle(p, 1200); await pic(p, 'y5b')
  await B('Costs').click(); await settle(p, 900); await p.getByRole('checkbox').nth(1).click(); await settle(p, 900); await pic(p, 'y5c')
  await p.getByRole('button', { name: /^Account/ }).click(); await settle(p, 1000); await pic(p, 'y5d')
  await p.done()
}
