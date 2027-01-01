const D = '/home/user/liquid-glass/.work/out/hunt/r56-6'
module.exports = async (x) => {
  const { open, ok, settle } = x, T = !!process.env.TOUCH, N = T ? 'rut' : 'ru'
  const p = await open('room/App', { nogl: true, width: T ? 390 : 1200, height: T ? 844 : 860, touch: T })
  const { pic, step, b } = require(D + '/lib.cjs')(x, p, N), go = (l) => T ? l.tap() : l.click(), c = await p.context().newCDPSession(p)
  const flick = async (l, dy) => { await l.scrollIntoViewIfNeeded(); const r = await l.boundingBox(), X = r.x + r.width / 2, Y = r.y + r.height / 2; if (T) { const t = (type, y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: X, y }] }); await t('touchStart', Y); for (let i = 1; i <= 8; i++) { await t('touchMove', Y + dy * i / 8); await settle(p, 16) } await settle(p, 120); await t('touchEnd') } else { await p.mouse.move(X, Y); await p.mouse.down(); await p.mouse.move(X, Y + dy, { steps: 8 }); await settle(p, 120); await p.mouse.up() } }
  const nav = async (n) => { const l = p.getByRole('link', { name: n, exact: true }); if (!(await l.isVisible().catch(() => 0))) { await go(b(/menu|sections|page/i).first()); await settle(p, 700) } await go(p.getByRole('link', { name: n, exact: true }).or(p.getByRole('menuitem', { name: n })).last()) }
  const play = async () => { await go(p.getByRole('textbox', { name: 'Name of the team' })); await p.keyboard.type('Us'); for (let i = 0; i < 2; i++) { await go(b('Book')); await settle(p, 1300) } for (const [i, d] of [[1, '7'], [2, '1'], [3, '4']]) { await p.getByRole('listbox', { name: `Digit ${i}` }).focus(); await p.keyboard.type(d); await settle(p, 250) } }
  await step('play', play); await step('hint', () => go(p.getByText('The chest')), 300); await step('out', () => go(b('Open')), 1800); await pic(1)
  await step('vault', () => go(p.getByRole('radio', { name: 'The Vault' })), 900); await pic(2); await step('attic', () => go(p.getByRole('radio', { name: 'The Attic' })), 900)
  await step('mine', () => go(p.getByRole('button', { name: /Us/ }).last()), 1100); await pic(3)
  await step('more minutes', () => flick(p.getByRole('dialog').getByRole('listbox').first(), -200), 1900); await pic(4); await step('done', () => go(b('Done')), 1000); await pic(5)
  await step('words', () => nav('Words'), 300); await pic(6); await settle(p, 1100)
  await step('field', () => go(p.getByRole('textbox', { name: 'Your word' }))); await step('type', async () => { for (const k of 'birds') await go(p.locator(`[data-glass-key="${k}"]`)) }, 300); await step('return', () => go(p.getByRole('button', { name: /return|enter/i })), 1100); await pic(7)
  await step('read word', async () => { const r = await p.getByRole('slider').boundingBox(); await (T ? p.touchscreen.tap(r.x + r.width / 2, r.y + r.height / 2) : p.mouse.move(r.x + r.width / 2, r.y + r.height / 2, { steps: 3 })) }, 700); await pic(8)
  await step('dark by sweep', () => go(b(/Switch to dark/)), 2600); await pic(9)
  await step('bell', () => go(b(/Notifications/).last()), 900); await pic(10); await step('shut', () => p.keyboard.press('Escape'), 600)
  await step('book again', () => nav('Book'), 900); await pic(11); await step('reset', () => go(b('Reset')), 900); await step('vault', () => go(p.getByRole('radio', { name: 'The Vault' })), 600); await pic(12)
  await step('play again', () => nav('Play'), 800); await pic(13); await step('give up', () => go(b('Give up')), 800); await step('yes', () => go(b('Give up').last()), 1200); await pic(14)
  await p.done()
}
