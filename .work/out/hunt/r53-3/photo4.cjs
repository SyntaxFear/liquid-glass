const { shot } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('photo/Photo', { width: 1280, height: 860, wait: 6000, theme: 'dark' }), b = (n, e) => p.getByRole('button', { name: n, exact: e })
  await shot(p, 'g1'); await b('Only necessary').click(); await settle(p, 1500); await p.mouse.move(490, 220); await settle(p, 1500); await p.mouse.wheel(0, 420); await settle(p, 3000); await shot(p, 'g2'); await b('Light', true).click(); await settle(p, 3000); await p.getByRole('link', { name: 'Your album' }).click(); await settle(p, 3500); await shot(p, 'g3'); await p.getByRole('link', { name: 'Contract' }).click(); await settle(p, 5000); await shot(p, 'g4')
  await p.done()
}
