const D = '/home/user/liquid-glass/.work/out/hunt/r52-7'
module.exports = async (x) => {
  const { open, ok, settle } = x, T = process.env.TOUCH === '1', N = T ? 'coum' : 'cou'
  const p = await open('course/App', { nogl: true, ...(T ? { width: 390, height: 780, touch: true } : { width: 1280, height: 860, theme: 'dark' }) })
  const { pic, foc, step, b } = require(D + '/lib.cjs')(x, p, N)
  const press = (l) => (T ? l.tap() : l.click())
  const k = async (...a) => { for (const q of a) { await p.keyboard.press(q); await settle(p, 120) } }
  const nav = async (n) => { if (T) { await p.locator('[data-slot=sidebar-trigger], button[aria-label*="idebar"]').first().tap(); await settle(p, 800) } await press(b(n).last()) ; await settle(p, T ? 700 : 100) }
  await pic(1)
  await step('boat', async () => { await press(p.getByRole('textbox', { name: 'barca in English' })); await p.keyboard.type('Boat', { delay: 20 }); await p.keyboard.press('Enter') }, 900); await pic(2)
  await step('rain wrong', async () => { await press(p.getByRole('textbox', { name: 'pioggia in English' })); await p.keyboard.type('train'); await press(b('Check')) }, 800); await pic(3)
  await step('loop back', async () => { await press(b('Previous card')) }, 900); console.log(await p.locator('[lang=it]').allInnerTexts())
  await step('and on', () => press(b('Next card')), 900); console.log(await p.getByRole('textbox', { name: 'pioggia in English' }).inputValue())
  await step('plan', () => nav('My week'), 600); await pic(4)
  await step('speak', async () => { await p.getByRole('slider', { name: /Speak/ }).focus(); await k('PageUp', 'PageUp', 'ArrowUp', 'ArrowRight', 'End') }); await step('save early', () => press(b('Save')))
  await step('country', async () => { await p.getByRole('combobox', { name: 'You live in' }).focus(); await p.keyboard.type('ge'); await settle(p, 300); await pic(5); await k('Enter') })
  await step('save fails', () => press(b('Save')), 1200); await step('too much', () => press(b('Save')), 1200); await pic(6)
  await step('undo', () => press(b('Undo changes')), 600); await pic(7)
  console.log(await p.getByRole('slider').evaluateAll((a) => a.map((e) => e.getAttribute('aria-valuetext'))))
  await step('been', async () => { await p.getByRole('combobox', { name: 'Where you have been' }).click(); await settle(p, 500); await press(p.getByRole('option', { name: /Italy/ })); await press(p.getByRole('option', { name: /San Marino/ })); await p.keyboard.press('Escape') }); await pic(8)
  await step('country again, save', async () => { await p.getByRole('combobox', { name: 'You live in' }).focus(); await p.keyboard.type('japan'); await settle(p, 300); await k('Enter'); await press(b('Save')) }, 1300)
  await step('talks', () => nav('Talks'), 600); console.log((await p.getByRole('list', { name: 'Teachers' }).locator('li').allInnerTexts()).map((t) => t.split('\n').slice(0, 2).join(' ')).join(', ')); await pic(9)
  await step('switch person', async () => { if (T) { await p.locator('button[aria-label*="idebar"]').first().tap(); await settle(p, 800) } await press(p.getByRole('button', { name: /Ana Beridze/ })); await settle(p, 600); await pic(10); await press(p.getByRole('menuitemradio', { name: /Luka/ })) }, 1000); await pic(11)
  console.log((await p.getByRole('list', { name: 'Teachers' }).locator('li').allInnerTexts()).map((t) => t.split('\n').slice(0, 2).join(' ')).join(', '))
  if (T) await step('shut drawer', () => p.keyboard.press('Escape'), 700)
  await step('pay', () => press(b('Pay for a talk')), 800); await step('amex', async () => { await p.keyboard.type('37828224631000512341234', { delay: 15 }) }); await pic(12); await step('enter', () => p.keyboard.press('Enter'), 2600); await pic(13)
  await step('join', () => press(b('Join')), 900)
  await step('words', () => nav('Words'), 700); await step('last word', async () => { await press(p.getByRole('textbox', { name: 'pane in English' })); await p.keyboard.type('bread'); await p.keyboard.press('Enter') }, 1000); await pic(14); await step('more', () => press(b('Once more')), 1000); await pic(15)
  await p.done()
}
