module.exports = async (x) => { const { open, ok, settle } = x, D = '/home/user/liquid-glass/.work/out/hunt/r51-1/'
  const p = await open('shop/Shop', { width: 1000, height: 760, wait: 2500 })
  const b = (n, o = {}) => p.getByRole('button', { name: n, ...o })
  await b('Add to cart Enamel mug').click(); await b('Choose a size').click(); await settle(p, 2500); await p.screenshot({ path: D + 'g1.png' })
  await b('Add to cart', { exact: true }).click(); await settle(p, 800); await b(/^Cart/).click(); await settle(p, 1500); await b(/Apply/).last().click(); await settle(p, 2500); await p.screenshot({ path: D + 'g2.png' })
  await p.locator('[role=dialog]').getByRole('button', { name: /Check out/ }).click(); await settle(p, 1500); await b(/First payment/).click(); await settle(p, 2000); await p.screenshot({ path: D + 'g3.png' }); await b('This month').click(); await p.getByLabel('Name on the card').fill('Ana'); await b('Pay', { exact: true }).click(); await settle(p, 1500); await p.screenshot({ path: D + 'g4.png' }); await b('Done').click(); await settle(p, 1200)
  await p.getByRole('link', { name: 'Journal' }).click(); await settle(p, 800); await p.mouse.move(500, 400); await p.mouse.wheel(0, 900); await settle(p, 1500); await p.screenshot({ path: D + 'g5.png' }); await p.done() }
