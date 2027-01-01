const D = '/home/user/liquid-glass/.work/out/hunt/r56-6'
module.exports = async (x) => {
  const { open, ok, settle } = x
  const p = await open('room/App', { nogl: true, width: 1100, height: 860 })
  const { pic, step, b, foc } = require(D + '/lib.cjs')(x, p, 'rk'), k = async (...s) => { for (const q of s) { await p.keyboard.press(q); await settle(p, 70) } }
  const to = async (re, max = 40, key = 'Tab') => { for (let i = 0; i < max; i++) { if (re.test(await foc())) return; await k(key) } throw new Error('not reached ' + re + ' at ' + await foc()) }
  await step('to team', () => to(/Name of the team/)); await p.keyboard.type('Keys'); await step('wheel', async () => { await k('Tab', 'ArrowDown', 'ArrowDown', 'ArrowDown') }); await step('long', async () => { await k('Tab', 'End', 'ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'ArrowRight', 'PageDown') }, 900); await pic(1); console.log(await p.locator('#price').textContent())
  await step('reset', async () => { await to(/^BUTTON Reset/); await k('Enter') }, 1000); await pic(2)
  await step('coupon', async () => { await to(/Apply/); await k('Enter') }, 1000); await step('again', () => k('Enter'), 1000); await step('pile', async () => { await k('Tab'); await to(/^(?!.*(EARLY|HINT1|Copy|Without)).*$/) }); await step('next', () => k('ArrowRight', 'ArrowRight', 'ArrowRight'), 900); await step('end', () => k('End'), 700); await pic(3)
  await step('book', async () => { await to(/Name of the team/, 30, 'Shift+Tab'); await p.keyboard.type('Keys'); await k('Enter') }, 1300); await step('book', async () => { await k('Enter') }, 1500); await pic(4)
  await step('hint', async () => { await to(/Turn over/); await k('Enter') }, 800); await step('back', () => k('Space'), 800); await pic(5)
  await step('lock', async () => { await to(/listbox/); await p.keyboard.type('7'); await k('ArrowRight', 'ArrowDown', 'ArrowRight'); await p.keyboard.type('4') }, 700); await step('open', async () => { await to(/^BUTTON Open/); await k('Enter') }, 1500); await pic(6)
  await step('mine', async () => { await to(/Us|Keys/); await k('Enter') }, 1000); await step('much slower', () => k('End'), 900); await pic(7); await step('esc', () => k('Escape'), 1000); await pic(8)
  await step('words', async () => { await to(/A Times|A Words/, 30, 'Shift+Tab'); await to(/A Words/); await k('Enter') }, 1300); await step('word', async () => { await to(/Your word/); await p.keyboard.type('late'); await k('Enter') }, 900); await step('cloud', () => k('Shift+Tab')); await step('arrows', () => k('ArrowRight', 'ArrowRight', 'End')); await pic(9); await step('bell esc', () => k('Escape'))
  await p.done()
}
