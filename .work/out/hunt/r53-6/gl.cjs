const F='/home/user/liquid-glass/.work/out/hunt/r53-6/'
module.exports = async ({ open, ok, settle }) => {
  let p = await open('gl/Wed', { width: 1280, height: 860, theme: 'dark', wait: 2500, quiet: true, timeout: 20000 })
  await p.getByRole('button', { name: 'Put it in the cart' }).click(); await settle(p, 2500); await p.screenshot({ path: F + 'g1.png' }); await p.done()
  p = await open('gl/Flat', { width: 1280, height: 860, theme: 'light', wait: 2500, quiet: true, timeout: 20000 })
  await p.getByRole('button', { name: 'Hall' }).first().click(); await settle(p, 2500); await p.screenshot({ path: F + 'g2.png' }); await p.done()
  p = await open('gl/Choir', { width: 390, height: 844, theme: 'dark', wait: 2500, quiet: true, timeout: 20000 })
  await p.getByRole('tab', { name: 'Concert' }).click(); await settle(p, 2500); await p.screenshot({ path: F + 'g3.png' }); await p.done()
}
