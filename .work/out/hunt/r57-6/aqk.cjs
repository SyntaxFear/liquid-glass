const D = '/home/user/liquid-glass/.work/out/hunt/r57-6'
module.exports = async (x) => {
  const { open, ok, settle } = x
  const p = await open('aqua/App', { nogl: true, width: 1200, height: 860 })
  const { pic, step, b, foc } = require(D + '/lib.cjs')(x, p, 'ak'); const k = async (...a) => { for (const s of a) { await p.keyboard.press(s); await settle(p, 130) } }
  const tabTo = async (re, max = 60) => { for (let i = 0; i < max; i++) { await p.keyboard.press('Tab'); await settle(p, 30); if (re.test(await foc())) return } throw new Error('never reached ' + re) }
  await step('otto', async () => { await tabTo(/Otto/); await k('ArrowRight', 'Enter') }, 1000); await step('space: waits', async () => { await k('Space'); await settle(p, 5500) }, 200); await pic(1); await step('button', async () => { await tabTo(/Come at three/, 12); await k('Enter') }, 1300); await pic(2)
  await step('to seats', async () => { await tabTo(/A 2/); await k('ArrowDown', 'ArrowRight', 'ArrowRight', 'Space', 'ArrowRight', 'Space') }, 600); await step('one is taken by another', () => p.evaluate(() => take('15B4')), 700); await pic(3); await step('more', () => k('ArrowDown', 'Space', 'ArrowRight', 'Space', 'ArrowRight', 'Space'), 600); await pic(4)
  await step('give back', async () => { await tabTo(/Give back/); await k('Enter') }, 700); await step('undo', async () => { await b('Undo').focus(); await k('Enter') }, 700); await step('take', async () => { await b('Take them').focus(); await k('Enter') }, 900); await step('esc', () => k('Escape'), 900); await step('take', () => k('Enter'), 900); await step('name', async () => { await tabTo(/Name/); await p.keyboard.type('Io'); await k('Enter') }, 1400); await step('once more', async () => { await tabTo(/Keep/); await k('Enter') }, 1600); await pic(5)
  await step('save', async () => { await b('Save').focus(); await k('Enter') }, 1300); await step('again', () => k('Enter'), 400); await step('away while it comes', async () => { await p.getByRole('link', { name: 'Tickets' }).first().focus(); await k('Enter') }, 1500); await pic(6)
  await step('class', async () => { await tabTo(/Ask for a day/); await k('Enter') }, 900); await step('month by keys', async () => { await k('ArrowDown'); await settle(p, 500); await p.keyboard.type('ap'); await k('Enter') }, 800); await pic(7); await step('esc', () => k('Escape'), 900); await pic(8)
  await p.done()
}
