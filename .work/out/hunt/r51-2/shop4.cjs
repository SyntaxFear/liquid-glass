const { focus, pic, show, masonry } = require('./lib.cjs'), J = JSON.stringify
module.exports = async ({ open, ok, settle }) => {
  let p = await open('shop/Shop', { width: 1280, height: 800 })
  const b = (n) => p.getByRole('button', typeof n === 'string' ? { name: n, exact: true } : { name: n })
  await b(/^Apps/).click(); await settle(p, 1200); await pic(p, 'g1'); await b(/Journal/).click(); await settle(p, 1200); await b(/^Wool rug 5/).click(); await settle(p, 1200); await pic(p, 'g2'); await p.getByRole('dialog').getByRole('button', { name: 'Add to bag' }).click(); await settle(p, 500)
  await b(/^Account/).click(); await settle(p, 1000); await pic(p, 'g3'); await p.getByRole('menuitem', { name: 'Dark' }).click(); await settle(p, 1500); await pic(p, 'g4'); await b(/^Bag \d/).click(); await settle(p, 1500); await pic(p, 'g5')
  console.log(J(await show(p)))
}
