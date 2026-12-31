const D = '/home/user/liquid-glass/.work/out/hunt/r52-7'
module.exports = async (x) => {
  const { open, ok, settle } = x
  const p = await open('game/App', { width: 900, height: 760 }); const { pic, step, b } = require(D + '/lib.cjs')(x, p, 'gamg')
  await settle(p, 5000); await step('yes', () => b('Yes').click(), 1600); await pic(1); await step('won', () => settle(p, 4500)); await pic(2); await step('good', () => b('Good').click(), 1200)
  await step('coins', async () => { await b(/Account/).click(); await settle(p, 900); await p.getByRole('menuitem', { name: 'Coins' }).click() }, 1800); await pic(3); await p.done()
}
