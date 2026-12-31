const D = '/home/user/liquid-glass/.work/out/hunt/r54-7'
module.exports = async (x) => {
  const { open, ok, settle } = x
  const p = await open('pod/App', { nogl: true, width: 1280, height: 900, wait: 1300 })
  const { pic, step, foc, b } = require(D + '/lib.cjs')(x, p, 'j'), K = async (...k) => { for (const c of k) { await p.keyboard.press(c); await settle(p, 90) } }
  const to = async (re, k = 'Tab') => { for (let i = 0; i < 40; i++) { if (re.test(await foc())) return; await K(k) } throw new Error('not reached ' + re + ' at ' + await foc()) }
  await step('cloud keys', async () => { await to(/What is said/); await K('ArrowRight', 'ArrowRight') }); await pic(1); await step('dark', () => p.evaluate(() => { document.documentElement.dataset.theme = 'dark' })); await pic(2)
  await step('play', async () => { await to(/BUTTON Play/); await K('Enter') })
  await step('dock', async () => { await to(/Today, open/); await K('ArrowRight', 'Enter', 'ArrowRight', 'Enter') }, 1500); await pic(3); await step('dock back', () => K('ArrowLeft', 'Enter'), 900)
  await step('line by keys', async () => { await to(/BUTTON (Today the|Bees like|Welcome|And honey|Music|So how|The bees)/, 'Shift+Tab'); await K('End', 'Enter') }, 1200); await pic(4)
  await step('checklist off by its cross', async () => { await to(/Dismiss/); await K('Enter') }, 800); await step('on by dock', async () => { await to(/Checklist|Today, open|Transcript, open/); await K('End', 'Enter') }, 800); await pic(5)
  await step('plan', async () => { await K('ArrowLeft', 'Enter') }, 1500)
  await step('year, network', async () => { await to(/radio/, 'Shift+Tab'); await K('ArrowRight'); await to(/Choose/); await K('Tab', 'Enter') }, 900); await pic(6)
  await step('esc', () => K('Escape'), 900); await step('enter again, fill', async () => { await K('Enter'); await settle(p, 900); await p.keyboard.type('Ana'); await to(/number/i); await p.keyboard.type('4242 4242 4242 4242 1230 123'); await K('Enter') }, 1500); await pic(7)
  await step('enter again', () => K('Enter'), 1700); await pic(8)
  await step('compare table, back home', async () => { await b('Today, open').click() }, 1000); await pic(9)
  await p.done()
}
