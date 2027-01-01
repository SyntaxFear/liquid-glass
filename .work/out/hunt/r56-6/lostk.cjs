const D = '/home/user/liquid-glass/.work/out/hunt/r56-6'
module.exports = async (x) => {
  const { open, ok, settle } = x
  const p = await open('lost/App', { nogl: true, width: 1100, height: 800 })
  const { pic, step, b, foc } = require(D + '/lib.cjs')(x, p, 'lt'), k = async (...s) => { for (const q of s) { await p.keyboard.press(q); await settle(p, 60) } }
  await b('Shelves').last().click(); await settle(p, 500)
  await step('select all', () => p.getByRole('checkbox', { name: 'Select all' }).focus(), 100); await step('tab', () => k('Tab')); await step('down', () => k('ArrowDown', 'ArrowRight', 'ArrowRight')); await step('tick', () => k('Space')); await pic(1)
  await step('store: load by key, fails', async () => { await k('End', 'ArrowRight') }, 1100); await step('again', () => k('Enter'), 1100); await pic(2); await step('down', () => k('ArrowDown', 'Space')); 
  await step('sell by keys', async () => { await k('Tab'); await k('Enter'); await settle(p, 700); await k('Tab', 'Enter') }, 1200); await pic(3)
  await step('undo', () => b('Undo').first().click(), 900); await pic(4)
  await step('bell', () => b(/Notifications/).last().click(), 900); await step('menu', async () => { await k('Tab'); await k('Tab'); await k('Tab') }); await pic(5); await step('esc', () => k('Escape'), 700)
  await p.done()
}
