const D = '/home/user/liquid-glass/.work/out/hunt/r54-7'
module.exports = async (x) => {
  const { open, ok, settle } = x, T = !!process.env.TOUCH
  const p = await open('ward/App', { nogl: true, width: T ? 390 : 1280, height: T ? 844 : 900, touch: T, wait: 300, theme: 'light' })
  const { pic, step, b } = require(D + '/lib.cjs')(x, p, T ? 'wt' : 'w'), go = (l) => T ? l.tap() : l.click()
  const rows = () => p.getByRole('list', { name: 'Patients' }).getByRole('button').allTextContents()
  const nav = async (n) => { if (T) { await go(b('Toggle sidebar').first()); await settle(p, 600) } await go(p.getByRole('link', { name: n })) }
  await pic('0'); await settle(p, 900); await pic(1); console.log((await rows()).slice(0, 3))
  await step('scroll, search', async () => { await p.getByRole('list', { name: 'Patients' }).evaluate((e) => { let s = e; while (s && s.scrollHeight <= s.clientHeight + 2) s = s.parentElement; s.scrollTop = 9000 }); await settle(p, 300); await p.getByRole('textbox', { name: 'Find a patient' }).fill('haddad') }); console.log((await rows()).slice(0, 2))
  await step('open', () => go(p.getByRole('list', { name: 'Patients' }).getByRole('button').nth(2)), 900); await pic(2)
  await step('note fails', async () => { await go(p.getByRole('textbox', { name: 'Write a note' })); await p.keyboard.type('Pulse is fine'); await go(b('Send')) }, 900); await pic(3)
  await step('dose', async () => { await go(b('Work out')); await settle(p, 700); for (const k of ['Times', '5']) await go(p.getByRole('dialog', { name: 'Work out the dose' }).getByRole('button', { name: new RegExp(`^${k === 'Times' ? '(Times|Multiply.*)' : k}$`, 'i') })); await settle(p, 200); await pic(4); await go(p.getByRole('dialog', { name: 'Work out the dose' }).getByRole('button', { name: /equals/i })) }); await step('esc', () => p.keyboard.press('Escape'), 800); await pic(5)
  await step('send again', () => go(b('Send')), 1100); await pic(6)
  await step('delete it', async () => { await go(p.getByRole('button', { name: /More.*Mira/ }).last()); await settle(p, 600); await go(p.getByRole('menuitem', { name: 'Delete' })) }, 900); await pic(7)
  await step('undo', () => go(b('Undo')), 900); await pic(8)
  await step('seen', () => go(b('Seen'))); await step('goes home', () => go(b('Goes home')), 700); await pic(9)
  await step('yes', () => go(b('Yes, home')), 1200); await pic(10); console.log((await rows()).slice(0, 4), await p.getByRole('textbox', { name: 'Find a patient' }).inputValue())
  await step('clear search', () => p.getByRole('textbox', { name: 'Find a patient' }).fill('')); console.log((await rows()).slice(0, 2)); await pic(11)
  await p.done()
}
