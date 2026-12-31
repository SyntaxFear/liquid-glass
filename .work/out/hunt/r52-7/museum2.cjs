const D = '/home/user/liquid-glass/.work/out/hunt/r52-7'
module.exports = async (x) => {
  const { open, ok, settle } = x, T = process.env.TOUCH === '1', N = T ? 'musm' : 'musk'
  const p = await open('museum/App', { nogl: true, ...(T ? { width: 390, height: 780, touch: true, theme: 'dark' } : { width: 1280, height: 860 }) })
  const { pic, foc, step, b } = require(D + '/lib.cjs')(x, p, N)
  const press = (l) => (T ? l.tap() : l.click())
  const k = async (...a) => { for (const q of a) { await p.keyboard.press(q); await settle(p, 120) } }
  await pic(1)
  if (T) {
    await step('sail behind card', () => b('Sail').first().tap()); await pic(2)
    await step('accept', () => b('Accept all').tap(), 700); await step('hear', async () => { if (!(await b('Hear it').isVisible())) await b('Sail').first().tap(); await settle(p, 500); await b('Hear it').tap() }, 1000); await pic(3)
    await step('line', () => b(/Now down/).tap(), 900); await pic(4); await step('beside', () => p.touchscreen.tap(20, 60)); await step('tab away while it plays', () => p.getByRole('tab', { name: 'Quiz' }).tap(), 8000); await pic(5)
    await step('back', () => p.getByRole('tab', { name: 'Room' }).tap(), 800); await pic(6)
    await step('quiet', async () => { if (await b(/The guide speaks/).isVisible()) { await b(/The guide speaks/).tap(); await settle(p, 600); await b('Be quiet').tap() } }, 900)
  } else {
    await step('Tab first', () => k('Tab')); await step('t2', () => k('Tab')); await step('necessary', async () => { while (!/Choose/.test(await foc())) await k('Tab'); await k('Enter') }); await step('switch', () => k('Space'))
    await step('save', async () => { while (!/Save/.test(await foc())) await k('Tab'); await k('Enter') }, 800); await pic(2)
    await step('hotspot', async () => { let n = 0; while (!/Sail/.test(await foc()) && n++ < 12) await k('Tab'); await k('Enter') }, 700)
    await step('hear', () => k('Enter')); await step('escape', () => k('Escape')); await step('pause', async () => { let n = 0; while (!/Pause/.test(await foc()) && n++ < 12) await k('Tab'); await k('Enter') })
  }
  await step('visit', () => press(p.getByRole('tab', { name: 'Visit' })), 900); await pic(7)
  await step('hide New York', async () => { await press(p.getByRole('listitem').filter({ hasText: 'Harbor House' }).getByRole('button')); await settle(p, 500); await press(p.getByRole('menuitem', { name: 'Remove' })) }, 900)
  await step('add Georgia', async () => { await press(p.getByRole('combobox', { name: 'Where are you from' })); await settle(p, 600); await press(p.getByRole('option', { name: /Georgia/ })) }, 800); await pic(8)
  await step('undo', () => press(b('Undo').first()), 800)
  await step('forget', () => press(b('Forget me')), 900); await pic(9); await step('ok only', () => press(b('Only necessary')), 700)
  await step('buy', () => press(b('Buy a ticket')), 900); await step('early', () => press(b('Buy'))); await pic(10)
  await step('fill', async () => { await p.keyboard.type('Ana'); await p.keyboard.press('Tab'); await p.keyboard.press('Tab'); await p.keyboard.type('geo'); await settle(p, 400); await p.keyboard.press('Enter'); await k('Tab'); await k('Tab'); await p.keyboard.type('378282246310005', { delay: 10 }) }); await pic(11)
  await step('other card', async () => { await p.keyboard.press('Control+A'); await p.keyboard.type('55555555555544441234123', { delay: 10 }); await p.keyboard.press('Enter') }, 1200); await pic(12)
  await step('again', () => press(b('Buy')), 1500); await pic(13)
  await step('ticket', () => press(b(/Your ticket/)), 700); await pic(14); await step('give back', () => press(b('Give it back')), 900); await step('undo', () => press(b('Undo').first()), 900); await pic(15)
  await step('change ticket', () => press(b('Change the ticket')), 900); await pic(16); await step('esc', () => p.keyboard.press('Escape'), 700)
  await p.done()
}
