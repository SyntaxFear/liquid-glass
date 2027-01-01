const D = '/home/user/liquid-glass/.work/out/hunt/r56-6'
module.exports = async (x) => {
  const { open, ok, settle } = x
  const p = await open('lost/App', { nogl: true, width: 1100, height: 800 })
  const { pic, step, b, foc } = require(D + '/lib.cjs')(x, p, 'lk'), k = async (...s) => { for (const q of s) { await p.keyboard.press(q); await settle(p, 60) } }
  const to = async (re, max = 40, key = 'Tab') => { for (let i = 0; i < max; i++) { if (re.test(await foc())) return; await k(key) } throw new Error('not reached ' + re + ' at ' + await foc()) }
  await step('to icon', async () => { await to(/Toggle sidebar/); await k('Tab', 'Tab', 'Tab') }); await step('open', () => k('Enter'), 800)
  await step('down to guitar', async () => { await p.keyboard.type('mus'); await k('ArrowDown', 'ArrowRight', 'Enter') }, 800)
  await step('tab', () => k('Tab')); await step('select', async () => { await k('ArrowDown'); await settle(p, 500); await k('ArrowDown', 'Enter') }, 800)
  await step('tag', async () => { await k('Tab'); await p.keyboard.type('LP-5'); await k('Tab') }); await step('scan', () => k('Enter'), 400); await step('Escape while scanning', () => k('Escape'), 1800)
  await step('scan again', () => k('Enter'), 3000)
  await step('text', async () => { await k('Tab'); await p.keyboard.type('Flute') }); await step('board', async () => { await k('Tab', 'Enter', 'Tab') }); 
  await step('keys on the board', async () => { await k('ArrowRight', 'ArrowDown', 'Enter', 'Enter') }); await pic(1); console.log(await p.locator('textarea[name=what]').inputValue())
  await step('submit', async () => { await to(/Put on a shelf/); await k('Enter') }, 1200); await step('tag again', async () => { await p.keyboard.type('x'); await k('Enter') }, 1400); await pic(2)
  await step('shelves', async () => { for (let i = 0; i < 3; i++) await k('Tab'); await to(/Shelves/); await k('Enter') }, 700)
  await step('table', () => to(/^TR|INPUT Select/)); await step('walk', () => k('ArrowDown', 'ArrowRight', 'ArrowRight', 'Space')); await pic(3)
  await step('letters', async () => { await p.keyboard.type('room b'); await settle(p, 200); await k('ArrowRight', 'ArrowRight', 'Space') }); await pic(4)
  await step('left left', () => k('ArrowLeft', 'ArrowLeft'))
  await step('claims', async () => { await to(/Claims/, 30, 'Shift+Tab'); await k('Enter') }, 700); await step('stack', () => to(/Hand out/)); await step('arrow', () => k('ArrowRight'), 800); await step('hand', async () => { await to(/Hand out/); await k('Enter') }, 900); await pic(5)
  await step('numbers', async () => { await to(/Numbers/, 30, 'Shift+Tab'); await k('Enter') }, 700); await step('most', async () => { await to(/The most/); await k('Enter') }, 700); await pic(6); await step('back to map', () => k('Shift+Tab'), 500); await pic(7); await step('Escape', () => k('Escape')); await pic(8)
  await p.done()
}
