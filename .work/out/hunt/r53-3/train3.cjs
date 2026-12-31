const { said, F, shot } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('train/Train', { width: 1280, height: 860, wait: 6000 }), b = (n, e) => p.getByRole('button', { name: n, exact: e })
  const d = (n) => p.getByRole('toolbar', { name: 'Apps' }).getByRole('button', { name: new RegExp('^' + n) })
  await d('Trip').hover(); await settle(p, 2500); await shot(p, 'h1'); await b('Cabin', true).first().click(); await settle(p, 3500); await shot(p, 'h2'); await p.getByRole('dialog').getByRole('button', { name: /^Night/ }).click(); await settle(p, 4500); await shot(p, 'h3'); await p.keyboard.press('Escape'); await settle(p, 1500); await d('Trip').click(); await p.mouse.move(700, 300); await settle(p, 4000); await shot(p, 'h4'); await p.done()
}
