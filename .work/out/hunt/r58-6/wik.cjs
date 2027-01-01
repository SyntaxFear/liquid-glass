const D = '/home/user/liquid-glass/.work/out/hunt/r58-6'
module.exports = async (x) => {
  const { open, ok, settle } = x, N = 'wk'
  const p = await open('wind/App', { nogl: true, width: 1280, height: 860 })
  const { pic, step, b } = require(D + '/lib.cjs')(x, p, N)
  const k = async (...ks) => { for (const q of ks) { await p.keyboard.press(q); await settle(p, 90) } }
  await settle(p, 900)
  await step('tab to table', () => k('Tab', 'Tab', 'Tab', 'Tab', 'Tab', 'Tab', 'Tab'), 300)
  await step('to rows', async () => { for (let i = 0; i < 8; i++) { if (await p.evaluate(() => !!document.activeElement.closest('tbody tr, [role=row]') && !document.activeElement.closest('thead'))) break; await k('Tab') } }, 300)
  await step('end up', () => k('End', 'ArrowUp'), 300); await step('right: load fails', () => k('ArrowRight'), 1200); await step('right', () => k('ArrowRight'), 1200); await step('in', () => k('ArrowRight', 'ArrowDown', 'ArrowRight'), 400); await step('space', () => k('Space'), 400); await pic(1)
  await step('out out', () => k('ArrowLeft', 'ArrowLeft', 'ArrowLeft'), 500); await step('tab', () => k('Tab'), 300); await step('tab', () => k('Tab'), 300); await pic(2)
  await step('plan', () => k('Enter'), 1100); await step('enter early', () => k('Enter'), 900); await step('type', async () => { await p.keyboard.type('Look'); await k('Tab') }, 400); await step('tab', () => k('Tab'), 300); await pic(3)
  await step('open pick', () => k('Enter'), 900); await step('bo', async () => { await p.keyboard.type('book') }, 500); await pic(4); await step('down enter', () => k('ArrowDown', 'Enter'), 900)
  await step('tab wheel', () => k('Tab'), 200); await step('1 0', async () => { await p.keyboard.type('10') }, 900); await step('right', () => k('ArrowRight', 'ArrowDown', 'ArrowDown'), 800); await pic(5)
  await step('book', () => k('Tab', 'Enter'), 1400); await pic(6); await step('book', () => k('Enter'), 1800); await pic(7)
  await step('select S2', () => k('Enter'), 900); await step('end', () => k('End', 'Enter'), 1500); await step('tab', () => k('Tab'), 200); await step('tab', () => k('Tab'), 200); await step('tab', () => k('Tab'), 200); await pic(8)
  await step('find pitch', async () => { await p.keyboard.type('pitch') }, 500); await step('down', () => k('ArrowDown'), 300); await step('right down', () => k('ArrowDown', 'ArrowDown'), 300); await pic(9); await step('esc', () => k('Shift+Tab', 'Escape'), 500)
  await step('notes', async () => { await p.getByRole('link', { name: 'Notes' }).focus(); await k('Enter') }, 1700)
  await step('to cloud', async () => { await p.locator('[role=slider]').focus(); await k('ArrowRight', 'ArrowRight') }, 500); await pic(10)
  await step('tab: send', () => k('Tab'), 300); await step('send', () => k('Enter'), 700)
  await step('files', async () => { await p.getByRole('link', { name: 'Files' }).focus(); await k('Enter') }, 900)
  await step('space', async () => { await b(/Oil/).first().focus(); await k('Space') }, 1100); await step('right', () => k('ArrowRight'), 900); await step('left left', () => k('ArrowLeft', 'ArrowLeft'), 900); await pic(11); await step('space', () => k('Space'), 900); await pic(12)
  await p.done()
}
