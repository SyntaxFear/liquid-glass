const { finger, shot, tree, said, foc, wide } = require('/home/user/liquid-glass/.work/out/hunt/r51-6/lib.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('m3/App', { width: 1280, height: 900, wait: 3000, theme: 'dark' })
  await p.getByRole('button', { name: 'Next' }).click(); await p.getByRole('button', { name: 'The Long Way Home Along the River', exact: true }).click(); await settle(p, 1500)
  await p.getByRole('button', { name: 'Turn over' }).click(); await settle(p, 2500); await shot(p, 'g1')
  await p.evaluate(() => { document.documentElement.dataset.theme = 'light' }); await settle(p, 2000); await shot(p, 'g2')
  await p.getByRole('button', { name: 'Turn over' }).click(); await p.getByRole('tab', { name: 'Listeners' }).click(); await settle(p, 2500); await shot(p, 'g3')
  await p.getByRole('button', { name: /Yuki/ }).click(); await settle(p, 2500); await p.mouse.move(560, 790); await settle(p, 800); await shot(p, 'g4')
  await p.evaluate(() => { document.documentElement.dataset.theme = 'dark' }); await settle(p, 2000); await shot(p, 'g5'); await p.keyboard.press('Escape'); await settle(p, 1500)
  await p.getByRole('tab', { name: 'Devices' }).click(); await settle(p, 2500); await p.getByRole('button', { name: 'Put in' }).click(); await settle(p, 2000); await shot(p, 'g6'); console.log(p.errs); await p.done()
}
