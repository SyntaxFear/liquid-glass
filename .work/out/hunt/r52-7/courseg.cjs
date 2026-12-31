const D = '/home/user/liquid-glass/.work/out/hunt/r52-7'
module.exports = async (x) => {
  const { open, ok, settle } = x
  const p = await open('course/App', { width: 900, height: 700, theme: 'dark' }); const { pic, step, b } = require(D + '/lib.cjs')(x, p, 'coug')
  await step('boat', async () => { await p.getByRole('textbox', { name: 'barca in English' }).click(); await p.keyboard.type('boat'); await p.keyboard.press('Enter') }, 1800); await pic(1)
  await step('who', () => b(/Ana Beridze/).click(), 1600); await pic(2); await p.keyboard.press('Escape'); await settle(p, 600); await step('plan', () => b('My week').click(), 1600); await step('list', () => p.getByRole('combobox', { name: 'You live in' }).click(), 1600); await pic(3); await p.done()
}
