const D = '/home/user/liquid-glass/.work/out/hunt/r57-6'
module.exports = async (x) => {
  const { open, ok, settle } = x, T = !!process.env.TOUCH, N = T ? 'at' : 'am'
  const p = await open('aqua/App', { nogl: true, width: T ? 390 : 1200, height: T ? 844 : 860, touch: T, quiet: true })
  const { pic, step, b } = require(D + '/lib.cjs')(x, p, N), go = (l) => T ? l.tap() : l.click()
  const nav = async (n) => { const l = p.getByRole('navigation').first().getByRole('link', { name: n, exact: true }); if (!(await l.isVisible().catch(() => 0))) { await go(b(/menu|sections/i).first()); await settle(p, 700) } await go((T ? p.getByRole('dialog') : p).getByRole('link', { name: n, exact: true }).first()) }
  const tapAt = (fx) => { const v = p.viewportSize(); return T ? p.touchscreen.tap(v.width * fx, v.height * .45) : p.mouse.click(v.width / 2 + (fx - .5) * 300, v.height * .45) }
  await pic(1); await step('otto', () => go(b(/Otto/).first()), 1200); await pic(2); await step('on', () => tapAt(.8), 900); await step('on: rays', () => tapAt(.8), 1200); await pic(3); await step('on: eel, no picture', () => tapAt(.8), 1500); await pic(4); await step('write', async () => { const i = p.getByRole('textbox'); await go(i); await i.fill('hello'); await settle(p, 6000) }, 200); await pic(5); await step('send', () => p.keyboard.press('Enter'), 1200); await pic(6); await step('back', () => tapAt(.2), 900); await step('back', () => tapAt(.2), 900); await step('esc', () => T ? go(p.getByRole('dialog', { name: 'Stories' }).getByRole('button', { name: 'Close' })) : p.keyboard.press('Escape'), 1000); await pic(7); console.log(await p.locator('#new').textContent())
  await step('rays', () => go(b(/rays/i).first()), 1000); await step('come', () => go(b('Come at three')), 1400); await pic(8)
  const s = (n) => p.getByRole('checkbox', { name: n })
  await step('seats', async () => { await go(s(/^B 4/)); await go(s(/^B 5/)); await go(p.getByRole('tab', { name: '11:00' }).or(p.getByRole('radio', { name: '11:00' })).first()); await settle(p, 700); await go(s(/^A 1/)); await go(s(/^A 2/)) }, 300); await pic(9); await settle(p, 500); console.log(await p.locator('#sum').textContent())
  await step('give back', () => go(b('Give back')), 800); await step('undo', () => go(b('Undo')), 900); console.log(await p.locator('#sum').textContent()); await step('15', () => go(p.getByRole('tab', { name: '15:00' }).or(p.getByRole('radio', { name: '15:00' })).first()), 800)
  await step('pay', () => go(b('Take them')), 1000); await step('early', () => go(b('Keep them')), 800); await pic(10); await step('name', async () => { const i = p.getByRole('textbox'); await go(i); await i.fill('Nia'); await i.press('Enter') }, 1500); await pic(11); await step('again', () => go(b('Keep them')), 1800); await pic(12)
  await step('save', () => go(b('Save')), 1400); await pic(13); await step('save again', () => go(b(/Save|Try/)), 2000); await pic(14)
  await p.done()
}
