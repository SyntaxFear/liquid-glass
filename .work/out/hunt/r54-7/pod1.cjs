const D = '/home/user/liquid-glass/.work/out/hunt/r54-7'
module.exports = async (x) => {
  const { open, ok, settle } = x, T = !!process.env.TOUCH
  const p = await open('pod/App', { nogl: !process.env.GL, width: T ? 390 : 1280, height: T ? 844 : 900, touch: T, wait: 200, theme: process.env.GL ? 'light' : 'light' })
  const { pic, step, b } = require(D + '/lib.cjs')(x, p, T ? 'pt' : 'p'), go = (l) => T ? l.tap() : l.click()
  const dock = (n) => go(p.getByRole('toolbar', { name: 'Rooms' }).getByRole('button', { name: n }))
  const pick = async (label, o) => { await go(p.getByRole('combobox', { name: label })); await settle(p, 500); await go(p.getByRole('option', { name: o })) }
  await pic(0); await settle(p, 1200); await pic(1)
  const say = () => p.locator('h2').first().locator('xpath=..').textContent()
  await step('read a word', async () => { const c = p.getByRole('figure', { name: 'What is said' }).or(p.locator('[aria-label="What is said"]')).first(); const r = await c.boundingBox(); await (T ? p.touchscreen.tap(r.x + r.width / 2, r.y + r.height / 2) : p.mouse.move(r.x + r.width / 2, r.y + r.height / 2)) }); await pic(2); console.log(await p.getByText(/times$/).allTextContents())
  await step('other episode', () => pick('Episode', 'Boats at four'), 200); await pic(3); await settle(p, 1300); await pic(4); console.log(await p.getByText(/times$|words$/).allTextContents())
  await step('unwritten', () => pick('Episode', 'Not yet'), 1300); await pic(5); await step('bees again', () => pick('Episode', 'Bees'), 1500)
  await step('wider', () => go(b('Wider')), 1000); await pic(6)
  await step('play', () => go(b('Play')), 1200); await step('to transcript', () => dock('Transcript'), 1600); await pic(7)
  await settle(p, 4000); await pic(8); await step('press late line', async () => { await go(p.getByText('Then the hive went quiet')) }, 1500); await pic(9)
  await step('words, back', async () => { await go(p.getByRole('radio', { name: 'Words' })); await settle(p, 900); await pic(10); await go(p.getByRole('radio', { name: 'Lines' })) }, 900); await pic(11)
  await step('episode boats while playing', () => pick('Episode', 'Boats'), 1600); await pic(12)
  await p.done()
}
