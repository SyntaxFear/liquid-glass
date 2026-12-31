const { finger, shot, tree, said, foc, wide } = require('/home/user/liquid-glass/.work/out/hunt/r51-6/lib.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('w4/App', { width: 1100, height: 760, wait: 3000, theme: 'dark' }), nav = async (n) => { await p.getByRole('button', { name: n, exact: true }).click(); await settle(p, 1200) }
  await p.getByRole('slider', { name: 'The vineyard' }).focus(); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Space'); await p.keyboard.press('ArrowRight'); await settle(p, 2000); await shot(p, 'j1'); await p.keyboard.press('Escape')
  await nav('How it goes'); await p.getByRole('slider').focus(); await p.keyboard.press('ArrowDown'); await settle(p, 1500); await shot(p, 'j2')
  await p.evaluate(() => { document.documentElement.dataset.theme = 'light' }); await nav('Costs'); await p.getByRole('checkbox', { name: /cellar/ }).click(); await settle(p, 1000); await shot(p, 'j3')
  await nav('Coffee desk'); const b = await p.getByRole('slider', { name: 'Beans' }).boundingBox(); await p.mouse.click(b.x + b.width * .6, b.y + b.height * .5); const c = await p.getByRole('slider', { name: 'Price' }).boundingBox(); await p.mouse.move(c.x + c.width * .5, c.y + 90, { steps: 4 }); await settle(p, 2000); await shot(p, 'j4'); await p.done()
}
