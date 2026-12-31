const D = '/home/user/liquid-glass/.work/out/hunt/r54-7'
module.exports = async (x) => {
  const { open, ok, settle } = x, T = !!process.env.TOUCH
  const p = await open('pod/App', { nogl: !process.env.GL, width: T ? 390 : 1280, height: T ? 844 : 900, touch: T, wait: 1200, zone: 'Asia/Tbilisi' })
  const { pic, step, b } = require(D + '/lib.cjs')(x, p, T ? 'rt' : 'r'), go = (l) => T ? l.tap() : l.click()
  const dock = (n) => go(p.getByRole('toolbar', { name: 'Rooms' }).getByRole('button', { name: n }))
  const pick = async (label, o) => { await go(p.getByRole('combobox', { name: label })); await settle(p, 500); await go(p.getByRole('option', { name: o })) }
  const rows = () => p.getByRole('list', { name: 'The call' }).getByRole('listitem').evaluateAll((a) => a.map((e) => e.innerText.replace(/\s+/g, ' ').slice(0, 90)))
  await step('checklist: to the call', async () => { await go(p.getByRole('button', { name: /Add a guest/ })); await settle(p, 500); await go(b('To the call')) }, 900); await pic(1)
  await step('add Mumbai, Auckland', async () => { await pick('Add a place', 'Mumbai'); await settle(p, 600); await pick('Add a place', 'Auckland') }, 900); await pic(2); console.log(await rows())
  await step('slider to the end', async () => { await p.getByRole('slider').first().focus(); await p.keyboard.press('End') }, 700); console.log(await rows())
  await step('home', () => pick('You are in', 'Auckland'), 700); console.log(await rows()); await pic(3)
  await step('remove NY', async () => { await go(p.getByRole('button', { name: /More.*New York/ })); await settle(p, 500); await go(p.getByRole('menuitem', { name: 'Remove' })) }, 900); await pic(4)
  await step('undo', () => go(b('Undo')), 800); console.log((await rows()).length)
  await step('today', () => dock('Today'), 1300); await pic(5)
  await step('plan', () => go(b('Upgrade')), 1400); await pic(6)
  await step('yearly', () => go(p.getByRole('radio', { name: 'Yearly' })), 900); await step('Studio', () => go(b('Choose Studio').or(p.getByRole('button', { name: /Choose.*Studio/ })).first()), 900); await pic(7)
  await step('not now', () => go(b('Not now')), 900); await pic(8)
  await step('again, empty', async () => { await go(p.getByRole('button', { name: /Choose.*Studio/ })); await settle(p, 800); await go(b('Pay')) }, 900); await pic(9)
  const card = async (n) => { const f = p.getByRole('dialog').getByRole('textbox'); await go(f.nth(1)); await p.keyboard.type(n + '1230123') }
  await step('card refused', async () => { await go(p.getByRole('dialog').getByRole('textbox').first()); await p.keyboard.type('Ana'); await card('4000000000000002'); await go(b('Pay')) }, 1500); await pic(10)
  await step('other card', async () => { const f = p.getByRole('dialog').getByRole('textbox').nth(1); await go(f); await p.keyboard.press('Control+a'); await p.keyboard.type('5555555555554444') }); await pic(11)
  await step('pay', () => go(b('Pay')), 1700); await pic(12)
  await step('monthly now', () => go(p.getByRole('radio', { name: 'Monthly' })), 800); await pic(13)
  await step('free again', () => go(p.getByRole('button', { name: /Choose.*Free/ })), 900); await pic(14)
  await p.done()
}
