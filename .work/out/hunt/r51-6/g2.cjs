const { finger, shot, tree, said, foc, wide } = require('/home/user/liquid-glass/.work/out/hunt/r51-6/lib.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('g2/Two', { width: 1100, height: 760, wait: 2500, theme: 'light' }), btn = (n) => p.getByRole('button', { name: n })
  await btn('Show code').first().click(); await settle(p, 2500); await shot(p, 'h1'); await btn('Check in').click(); await settle(p, 1500); await btn('Start the camera').click(); await settle(p, 1100); await shot(p, 'h2'); await settle(p, 3500)
  await p.getByRole('radio', { name: 'Where' }).click(); await settle(p, 1500); await p.getByRole('option', { name: /North/ }).click(); await settle(p, 2500); await shot(p, 'h3')
  await p.evaluate(() => { document.documentElement.dataset.theme = 'dark' }); await settle(p, 1500); await btn('Buy').click(); await settle(p, 2500); await p.getByRole('textbox', { name: 'Card' }).fill('4242 4242 4242 4242'); await btn(/^Pay/).click(); await settle(p, 1500); await shot(p, 'h4'); await p.keyboard.press('Escape'); await settle(p, 1500); await shot(p, 'h5')
  await p.getByRole('radio', { name: 'News' }).click(); await settle(p, 800); await p.getByRole('slider', { name: 'How it goes' }).focus(); await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowDown'); await settle(p, 2500); await shot(p, 'h6'); await p.done()
}
