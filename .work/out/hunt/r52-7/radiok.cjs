const D = '/home/user/liquid-glass/.work/out/hunt/r52-7'
module.exports = async (x) => {
  const { open, ok, settle } = x
  const p = await open('radio/App', { nogl: process.env.GL !== '1', width: 1280, height: 900, theme: process.env.GL === '1' ? 'dark' : 'light' })
  const { pic, foc, step, b } = require(D + '/lib.cjs')(x, p, process.env.GL === '1' ? 'radiog' : 'radiok')
  const k = async (...a) => { for (const q of a) { await p.keyboard.press(q); await settle(p, 120) } }
  if (process.env.GL === '1') {
    await step('line', () => b(/Rain writes/).click(), 1500); await step('ring', () => b('Open the lines').click(), 2500); await pic(1)
    await step('answer', () => b('Answer').click(), 2000); await pic(2)
    await step('requests', () => p.getByRole('radio', { name: /Requests/ }).click(), 1500); await step('next', () => b('Next card').click(), 1500); await pic(3)
    await step('sound', () => p.getByRole('radio', { name: 'Sound' }).click(), 1500); await step('band', async () => { const e = await p.getByRole('slider').nth(1).boundingBox(); await p.mouse.move(e.x + e.width / 2, e.y + e.height / 2); await p.mouse.down(); await p.mouse.move(e.x + e.width / 2, e.y + 30, { steps: 6 }) }, 800); await pic(4); await p.mouse.up()
    return p.done()
  }
  await step('tab to menu', () => k('Tab', 'Tab')); await step('tab', () => k('Tab')); await step('tab2', () => k('Tab'))
  await step('play', async () => { while (!/Play/.test(await foc())) await k('Tab'); await k('Enter') })
  await step('lyrics', () => k('Tab')); await step('down down enter', () => k('ArrowDown', 'ArrowDown', 'ArrowDown', 'Enter'), 700)
  await step('song 2', async () => { await k('Tab', 'Tab', 'Enter') }, 800); await pic(1)
  await step('lines', async () => { while (!/Open the/.test(await foc())) await k('Tab'); await k('Enter') }, 1600)
  await step('back to island', async () => { let n = 0; while (!/Answer|Decline/.test(await foc()) && n++ < 25) await k('Shift+Tab') }); await pic(2)
  await step('answer', async () => { let n = 0; while (!/Answer/.test(await foc()) && n++ < 9) await k('Tab'); await k('Enter') }, 1000); await pic(3)
  await step('requests', async () => { await p.getByRole('radio', { name: 'On air' }).focus(); await k('ArrowRight') })
  await step('to play it', async () => { while (!/Play it/.test(await foc())) await k('Tab'); await k('Enter') }, 1200)
  await step('right', () => k('ArrowRight')); await step('tab', () => k('Tab')); await step('enter', () => k('Tab', 'Enter'), 900)
  await step('last', async () => { await k('Tab', 'Tab', 'Enter') }, 900); await pic(4)
  await step('back tab', async () => { await p.getByRole('radio', { name: /Requests/ }).focus(); await k('ArrowRight', 'ArrowRight') }); 
  await step('confetti away while thrown', async () => { await p.getByRole('radio', { name: 'Sound' }).focus(); await settle(p, 200) })
  await step('eq keys', async () => { await k('Tab', 'Tab', 'End', 'ArrowRight', 'PageDown', 'Home') }); await step('Escape', () => k('Escape'))
  await step('menu by keys', async () => { await b(/Account/).focus(); await k('Enter'); await settle(p, 500); await k('End', 'Enter') }, 800); await pic(5)
  await step('Escape', () => k('Escape'), 700); 
  await step('again, out', async () => { await k('Enter'); await settle(p, 500); await k('End', 'Enter'); await settle(p, 700); await k('Tab', 'Enter') }, 900); await pic(6)
  await p.done()
}
