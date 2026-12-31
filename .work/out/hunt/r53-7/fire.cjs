const D = '/home/user/liquid-glass/.work/out/hunt/r53-7'
module.exports = async (x) => {
  const { open, ok, settle } = x
  const p = await open('fire/App', { nogl: true, width: 1280, height: 860, wait: 1500 })
  const { pic, foc, step, b } = require(D + '/lib.cjs')(x, p, 'fi')
  const d = () => p.getByRole('dialog').last()
  await pic(1); await settle(p, 1800); await pic(2)
  await step('list cat', () => b(/^Cat on a roof/).last().click(), 1200); await pic(3)
  await step('report', () => b('Report').click(), 900); await pic(4)
  await step('search', async () => { await p.getByPlaceholder('Find').click(); await p.keyboard.type('cat') }, 700); await pic(5)
  await step('clear', () => p.keyboard.press('Escape'), 600); await step('fold heard', async () => { await p.getByRole('treeitem', { name: /heard/ }).click() }, 600); await pic(6)
  await step('send from sheet', () => d().getByRole('button', { name: 'Send' }).click(), 1300); await pic(7)
  await step('north, fails', () => d().getByRole('button', { name: /North/ }).click(), 1200); await pic(8)
  await step('hill', () => d().getByRole('button', { name: /Hill/ }).click(), 1800); await pic(9)
  await step('close', () => b('Close', {}).first().click(), 1200); await pic(10)
  await step('undo', () => b('Undo').click(), 1200); await pic(11)
  await step('all', () => b('All calls').click(), 1200); await pic(12)
  await p.done()
}
