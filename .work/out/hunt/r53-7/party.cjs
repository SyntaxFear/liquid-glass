const D = '/home/user/liquid-glass/.work/out/hunt/r53-7'
module.exports = async (x) => {
  const { open, ok, settle } = x
  const p = await open('wedding/App', { nogl: true, width: 1280, height: 860 })
  const { pic, foc, step, b } = require(D + '/lib.cjs')(x, p, 'par')
  const tab = (n) => p.getByRole('radio', { name: n, exact: true }).click()
  const au = () => p.evaluate(() => { const a = document.querySelector('audio'); return a ? `${a.paused ? 'still' : 'plays'} ${a.currentTime.toFixed(1)}` : 'none' })
  const row = (n) => p.getByRole('button', { name: n, exact: true })
  await step('party', () => tab('Party')); await step('play aunt', () => row("Aunt Ketevan's Favourite").click(), 900); console.log(await au()); await pic(1)
  await step('late first', async () => { await b(/More.*Late|Late.*More/).click(); await settle(p, 400); await p.getByRole('menuitem', { name: 'First' }).click() }, 700); await pic(2); console.log(await au())
  await step('remove playing', async () => { await b(/More.*Aunt|Aunt.*More/).click(); await settle(p, 400); await p.getByRole('menuitem', { name: 'Remove' }).click() }, 900); await pic(3); console.log(await au())
   
  await step('undo', () => b('Undo').first().click(), 900); await pic(5); console.log(await au())
  await step('other tab', () => tab('Wishes')); await pic(6)
  await step('back', () => tab('Party'), 900); console.log(await au()); await pic(7)
  await step('wishes', () => tab('Wishes'))
  await step('early', () => b(/^Send/).click())
  await step('dog', async () => { await p.keyboard.type('Mia'); await p.keyboard.press('Tab'); await p.keyboard.type('And the dog'); await b(/^Send/).click() }, 1300); await pic(8)
  await step('nice', async () => { await p.keyboard.press('Control+A'); await p.keyboard.type('Much love, and a long letter that goes on for quite a while so that it needs more than the two lines it is given at first here.'); await b(/^Send/).click() }, 1500); await pic(9)
  await step('more', () => b('More').first().click()); await pic(10)
  await step('hide', () => b('Hide Levan').click()); await pic(11); await step('undo', () => b('Undo').click(), 900); await pic(12)
  await step('footer plan', () => p.getByRole('contentinfo').getByRole('button', { name: 'Plan' }).click()); await pic(13)
  await p.done()
}
