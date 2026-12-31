const D = '/home/user/liquid-glass/.work/out/hunt/r54-7'
module.exports = async (x) => {
  const { open, settle } = x
  const p = await open('chess/App', { width: 1000, height: 860, wait: 6000, quiet: true, theme: 'dark' }), { step } = require(D + '/lib.cjs')(x, p, 'cg')
  const pic = (n) => p.screenshot({ path: `${D}/cg-${n}.png` }), tab = (n) => p.getByRole('tab', { name: n }).click()
  await step('open', () => p.getByRole('list', { name: 'Games' }).getByRole('button').nth(1).click(), 2500); await p.getByRole('button', { name: /^Reply/ }).nth(1).click(); await settle(p, 1500); await pic(1)
  await p.keyboard.press('Escape'); await settle(p, 500); await p.keyboard.press('Escape'); await settle(p, 1500)
  await step('club, light', async () => { await tab('Club'); await p.evaluate(() => { document.documentElement.dataset.theme = 'light' }); await settle(p, 1500); await p.mouse.move(420, 200) }, 1500); await pic(2)
  await step('dues', async () => { await tab('Dues'); await settle(p, 800); await p.locator('form input:visible').first().click(); await p.keyboard.type('4000056655665556') }, 1500); await pic(3)
  await step('song', async () => { await tab('Song'); await settle(p, 800); await p.getByText('Black thinks twice').click() }, 1500); await pic(4)
  await p.done()
}
