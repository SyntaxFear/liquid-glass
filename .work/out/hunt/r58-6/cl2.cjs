const D = '/home/user/liquid-glass/.work/out/hunt/r58-6'
module.exports = async (x) => {
  const { open, ok, settle } = x, T = !!process.env.TOUCH, N = T ? 'ct' : 'cm'
  const p = await open('clay/App', { nogl: true, width: T ? 390 : 1280, height: T ? 844 : 900, touch: T })
  const { pic, step, b } = require(D + '/lib.cjs')(x, p, N), go = (l) => T ? l.tap() : l.click()
  const nav = async (n) => { const l = p.getByRole('navigation').first().getByRole('link', { name: n, exact: true }); if (!(await l.isVisible().catch(() => 0))) { await go(b(/menu|sections/i).first()); await settle(p, 800) } await go((T ? p.getByRole('dialog') : p).getByRole('link', { name: n, exact: true }).first()) }
  const say = async (n, l) => console.log('   ', n, JSON.stringify(await l.allInnerTexts().catch((e) => e.message)))
  await settle(p, 900)
  await step('glazes', () => nav('Glazes'), 1100); const calc = p.getByRole('group', { name: /Calculator/ })
  const keys = async (...a) => { for (const k of a) await go(calc.getByRole('button', { name: k, exact: true })) }
  await step('1200 ÷ 3 =', () => keys('Divided by', '3', 'Equals').catch(async (e) => { console.log(await calc.getByRole('button').evaluateAll((a) => a.map((q) => q.getAttribute('aria-label') || q.textContent))); throw e }), 600); await say('recipe', p.locator('#recipe')); await pic(1)
  await step('bucket', () => go(b('A bucket')), 500); await step('+ 10 % =', () => keys('Plus', '1', '0', 'Percent', 'Equals'), 500); await say('recipe', p.locator('#recipe, #tape')); await step('empty', () => go(b('Empty')), 500); await pic(2); await step('7 x 8 =', () => keys('7', 'Times', '8', 'Equals'), 500); await say('recipe', p.locator('#recipe, #tape')); await pic(3)
  await step('bell', () => go(b(/Notifications/).first()), 900); await pic(4); await step('news while open', () => p.evaluate(() => { news('The lid is open'); news('Glaze day', 'House') }), 900); await pic(5)
  const list = p.getByRole('dialog').last()
  if (T) { const C = await p.context().newCDPSession(p), r = await list.getByText('Second shelf').boundingBox(), a = r.x + r.width / 2, c = r.y + 8; for (const [t, d] of [['touchStart', 0], ...Array.from({ length: 12 }, (_, i) => ['touchMove', -(i + 1) * 22]), ['touchEnd', 0]]) { await C.send('Input.dispatchTouchEvent', { type: t, touchPoints: t === 'touchEnd' ? [] : [{ x: a + 60 + d, y: c }] }); await settle(p, 16) } await settle(p, 900); await pic(6) }
  else { await step('options', () => go(list.getByRole('button', { name: /Options|More/ }).first()), 800); await pic(6); await step('mark read', () => go(p.getByRole('menuitem').first()), 800) }
  await step('esc', () => p.keyboard.press('Escape'), 800); await step('shelf', () => nav('My shelf'), 900); await pic(7)
  await step('clear group', () => go(b(/Clear Kiln/)), 900); await pic(8)
  await step('sketches', () => p.locator('input[type=file]').setInputFiles([{ name: 'Teapot.svg', mimeType: 'image/svg+xml', buffer: Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 60" width="900" height="600"><rect width="90" height="60" fill="#fde"/><circle cx="45" cy="34" r="18" fill="#a53"/></svg>') }, { name: 'Notes.txt', mimeType: 'text/plain', buffer: Buffer.from('A lid that stays on, please.') }]), 1200); await pic(9)
  await step('look', () => go(b(/Notes/).last()), 1100); await pic(10); await step('prev', () => go(p.getByRole('dialog').last().getByRole('button', { name: /previous/i })), 900); await pic(11); await step('dark', () => p.evaluate(() => { document.documentElement.dataset.theme = 'dark' }), 700); await pic(12); await step('close', () => go(p.getByRole('dialog').last().getByRole('button', { name: /close/i })), 900); await step('remove', () => go(b(/Remove.*Teapot|Teapot.*Remove/)), 900); await pic(13)
  await p.done()
}
