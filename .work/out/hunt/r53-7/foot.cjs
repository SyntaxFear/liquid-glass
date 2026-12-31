const D = '/home/user/liquid-glass/.work/out/hunt/r53-7'
module.exports = async (x) => {
  const { open, ok, settle } = x
  const p = await open('wedding/App', { nogl: true, width: 390, height: 780, touch: true })
  const { pic, foc, step, b } = require(D + '/lib.cjs')(x, p, 'ft')
  console.log(await p.locator('footer').last().ariaSnapshot())
  const F = p.locator('footer').last()
  await step('footer', () => F.locator('button', { hasText: 'The day' }).first().tap(), 700); await pic(8)
  await step('footer 2', () => F.locator('button', { hasText: 'For guests' }).first().tap(), 700); await pic(9)
  await step('wishes', () => F.locator('button', { hasText: 'Wishes' }).tap(), 900); await pic(10)
  await step('type', async () => { await p.locator('input').first().tap(); await p.keyboard.type('Mia'); await p.locator('textarea').first().tap(); await p.keyboard.type('The dog'); await b(/^Send/).tap() }, 1200); await pic(11)
  await step('better', async () => { await p.keyboard.press('Control+A'); await p.keyboard.type('All the best to you two'); await b(/^Send/).tap() }, 1300)
  await step('hide', () => b('Hide Mia').first().tap()); await step('undo', () => b('Undo').tap(), 900); await pic(12)
  await p.done()
}
