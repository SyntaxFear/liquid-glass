const { pics } = require('./lib.js')
module.exports = async (x) => { const { settle } = x
  await pics(x, 'h/PdfTransition', async (p) => { await settle(p, 1500); for (let i = 0; i < 3; i++) { await p.getByRole('button', { name: 'Next page' }).click(); await settle(p, 200) } await p.locator('[aria-label=Guide]').first().focus(); await p.keyboard.press('-'); await settle(p, 1200); await p.mouse.move(2, 2) })
  await pics(x, 'h/ShareTransition', async (p) => { const T = p.getByRole('button', { name: 'Share', exact: true }); await T.click(); await settle(p, 250); await p.keyboard.press('Escape'); await settle(p, 250); await T.click({ force: true }); await settle(p, 1200) })
}
