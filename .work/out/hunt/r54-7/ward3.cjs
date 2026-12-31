const D = '/home/user/liquid-glass/.work/out/hunt/r54-7'
module.exports = async (x) => {
  const { open, ok, settle } = x
  const p = await open('ward/App', { nogl: true, width: 1280, height: 900, wait: 1300 })
  const { pic, step, foc } = require(D + '/lib.cjs')(x, p, 'k'), K = async (...k) => { for (const c of k) { await p.keyboard.press(c); await settle(p, 90) } }
  const to = async (re, k = 'Tab') => { for (let i = 0; i < 40; i++) { if (re.test(await foc())) return; await K(k) } throw new Error('not reached ' + re + ' at ' + await foc()) }
  await step('to list', () => to(/Ana Beridze/)); await step('down 5', () => K('ArrowDown', 'ArrowDown', 'ArrowDown')); await step('tab', () => K('Tab')); await step('enter', () => K('Enter'), 900)
  await step('write, send (fails)', async () => { await to(/Write a note/); await p.keyboard.type('One'); await K('Control+Enter') }, 900); await pic(1)
  await step('send again', () => K('Control+Enter'), 900)
  await step('Like', async () => { await to(/Like|^BUTTON 0/); await K('Space') }); await step('Reply', async () => { await to(/Reply/); await K('Enter'); await settle(p, 400); await p.keyboard.type('And two') }); await pic(2)
  await step('escape in reply', () => K('Escape'), 700); await pic(3); console.log('sheet open', await p.getByRole('dialog').count())
  await step('reply again: kept', async () => { await to(/Reply/); await K('Enter'); await settle(p, 400); console.log(await p.evaluate(() => document.activeElement.value)); await K('Control+Enter') }, 900); await pic(4)
  await step('edit', async () => { await to(/More/, 'Shift+Tab'); await K('Enter'); await settle(p, 500); await pic(5); await K('ArrowDown'); await settle(p, 100); await p.keyboard.type('E'); await settle(p, 100); await K('Enter'); await settle(p, 600); await p.keyboard.type(' more') }); await pic(6); await step('esc', () => K('Escape'), 600); console.log('sheet open', await p.getByRole('dialog').count())
  await step('esc: sheet', () => K('Escape'), 900); await pic(7)
  await step('dose by keys', async () => { await K('Enter'); await settle(p, 800); await to(/Work out/); await K('Enter'); await settle(p, 800); console.log(await foc()); await p.keyboard.type('*2+10%'); await K('Enter') }); await pic(8); await step('esc', () => K('Escape'), 600); await step('to foot', async () => { await to(/Goes home/); await K('Enter'); await settle(p, 700); await K('Tab', 'Enter') }, 1200); await pic(9)
  await step('checklist fold', async () => { await to(/First night/); await K('Enter') }); await pic(10); await step('open', () => K('Enter')); await step('tick', async () => { await to(/INPUT|checkbox/i); await K('Space') }, 700); await pic(11)
  await p.evaluate(() => { document.documentElement.dataset.theme = 'dark' }); await settle(p, 600); await pic(12)
  await p.done()
}
