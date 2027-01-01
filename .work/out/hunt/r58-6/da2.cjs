const D = '/home/user/liquid-glass/.work/out/hunt/r58-6'
module.exports = async (x) => {
  const { open, ok, settle } = x, T = !!process.env.TOUCH, N = T ? 'dt' : 'dm'
  const p = await open('dance/App', { nogl: true, width: T ? 390 : 1280, height: T ? 844 : 900, touch: T })
  const { pic, step, b } = require(D + '/lib.cjs')(x, p, N), go = (l) => T ? l.tap() : l.click()
  const nav = (n) => go(p.getByRole('tab', { name: n, exact: true })), st = async () => console.log('    ', await p.evaluate(() => state()))
  const C = T ? await p.context().newCDPSession(p) : null
  const pull = async (a, c, dx, dy, mid) => { if (!T) { await p.mouse.move(a, c); await p.mouse.down(); await p.mouse.move(a + dx, c + dy, { steps: 8 }); await mid?.(); await p.mouse.up() } else { const t = (type, k) => C.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: a + dx * k, y: c + dy * k }] }); await t('touchStart', 0); for (let i = 1; i <= 8; i++) { await t('touchMove', i / 8); await settle(p, 16) } await mid?.(); await t('touchEnd') } }
  await settle(p, 900)
  await step('play', () => go(b('Play').first()), 700)
  if (T) await step('swipe a song', async () => { const r = await b(/Corner turn/).first().boundingBox(); await pull(r.x + 220, r.y + 20, -160, 0) }, 800); else await step('dots', () => go(b(/More Corner|More.*Corner/).first()), 800)
  await pic(1); await step('remove', () => go(T ? p.locator('button[aria-label=Remove]').nth(1) : p.getByRole('menuitem', { name: 'Remove' })), 1000); await pic(2); await step('undo', () => go(b('Undo')), 1000); await pic(3); await st()
  await step('steps', () => nav('Steps'), 1300); await pic(4)
  await step('say joy', async () => { const i = p.getByRole('textbox', { name: 'Your word' }); await go(i); await i.fill('sore feet'); await i.press('Enter') }, 1000); await pic(5); await step('say new', async () => { const i = p.getByRole('textbox', { name: 'Your word' }); await i.fill('one two three'); await i.press('Enter') }, 1000); await pic(6)
  await step('look', () => go(b(/part 1/)), 1200); await pic(7); await step('lens', async () => { const r = await b('Magnify').boundingBox(); const a = r.x + r.width * 0.6, c = r.y + r.height / 2; if (T) await p.touchscreen.tap(a, c); else await p.mouse.move(a, c, { steps: 5 }) }, 800); await pic(8); await step('next', () => go(p.getByRole('dialog').getByRole('button', { name: 'Next' })), 1000); await pic(9); await step('back', () => go(p.getByRole('dialog').getByRole('button', { name: 'Previous' })), 1000); await pic(10); await step('close', () => go(p.getByRole('dialog').getByRole('button', { name: /Close/ })), 900)
  await step('me', () => nav('Me'), 1100); await pic(11); await step('couple', () => go(p.getByRole('gridcell', { name: 'couple' }).first()), 600); await step('search', async () => { const i = p.getByRole('combobox').first(); await go(i); await i.fill('bi') }, 600); await pic(12); await step('bird', () => go(p.getByRole('gridcell', { name: 'bird' }).first()), 600); await step('bin', () => go(b(/Remove|No icon|Clear/).first()), 600); await pic(13)
  await step('data', () => go(b('Show my data')), 900); await pic(14); await step('songs', () => go(p.getByRole('treeitem', { name: /songs/ })), 600); await step('dark', () => p.evaluate(() => { document.documentElement.dataset.theme = 'dark' }), 600); await p.evaluate(() => scrollTo(0, 99999)); await settle(p, 400); await pic(15); await step('music', () => nav('Music'), 1000); await p.evaluate(() => scrollTo(0, 0)); await settle(p, 500); await st(); await pic(16)
  await p.done()
}
