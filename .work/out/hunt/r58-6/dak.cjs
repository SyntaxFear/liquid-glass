const D = '/home/user/liquid-glass/.work/out/hunt/r58-6'
module.exports = async (x) => {
  const { open, settle } = x
  const p = await open('dance/App', { nogl: true, width: 1000, height: 860 })
  const { pic, step, b } = require(D + '/lib.cjs')(x, p, 'dk'), st = async () => console.log('    ', await p.evaluate(() => state()))
  const k = async (...ks) => { for (const q of ks) { await p.keyboard.press(q); await settle(p, 90) } }
  await settle(p, 900)
  await step('tabs', () => k('Tab', 'Tab', 'Tab'), 200); await step('play by k', () => k('k'), 600); await st(); await step('fwd', () => k('ArrowRight', 'ArrowRight', 'ArrowRight'), 300); await st()
  for (let i = 0; i < 5; i++) await step('tab', () => k('Tab'), 150)
  await step('song 2', async () => { await b(/Corner turn/).first().focus(); await k('Enter') }, 700); await step('song 2 stop', () => k('Space'), 300); await st(); await step('dots', () => k('Tab', 'Enter'), 800); await step('remove', () => k('Enter'), 1000); await st(); await pic(1)
  await step('play: what is on', () => p.keyboard.press('Shift+Tab'), 200); await step('room', async () => { await p.getByRole('combobox', { name: /Room/ }).or(b(/Room/)).first().focus(); await k('ArrowDown') }, 800); await step('end', () => k('End', 'Enter'), 900); await step('eq', () => k('Tab'), 200); await step('up right', () => k('ArrowUp', 'ArrowRight', 'PageDown', 'End'), 500); await pic(2)
  await step('wheel', () => k('Tab'), 200); await step('12', async () => p.keyboard.type('12'), 800); await st(); await pic(3)
  await step('bar', () => k('Tab'), 200); await step('term', () => k('ArrowRight'), 900); await step('tick', async () => { await p.getByRole('row', { name: /Lindy/ }).focus(); await k('Space') }, 400); await step('apply', () => k('Tab'), 200); await step('book', () => k('Enter'), 1000); await step('enter early', () => k('Enter'), 700); await pic(4)
  await step('172', async () => p.keyboard.type('172'), 800); await step('tab enter', () => k('Tab', 'Enter'), 1300); await pic(5); await step('esc', () => k('Escape'), 900); await step('again', () => k('Enter'), 1000); await pic(6); await step('172', async () => { await p.keyboard.type('172'); await settle(p, 700); await k('Tab', 'Enter') }, 2200); await step('esc', () => k('Escape'), 900); await pic(7)
  await step('me', async () => { await p.getByRole('tab', { name: 'Term' }).focus(); await k('End') }, 900); await step('panel', async () => { await p.getByRole('combobox').first().focus(); await k('ArrowDown', 'ArrowRight', 'Enter') }, 500); await step('bin', () => k('Tab', 'Enter'), 500); await pic(8); await step('notes', async () => { await b(/^Clear/).last().focus() }, 200); await step('clear', () => k('Enter'), 900); await pic(9)
  await p.done()
}
