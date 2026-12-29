const O = '/home/user/liquid-glass/.work/out/hunt/r26-7/'
module.exports = async ({ open, ok, settle }) => {
  for (const theme of ['dark', 'light']) { const p = await open('pb/Reader', { width: 390, height: 660, touch: true, theme, wait: 5000 }); await p.getByRole('button', { name: 'Next page' }).first().tap()
  for (let i = 0; i < 4; i++) { await settle(p, [2000, 4000, 6000, 6000][i]); await p.screenshot({ path: O + `g-${theme}${i}.png`, clip: { x: 0, y: 380, width: 390, height: 270 } }) } await p.done() }
}
