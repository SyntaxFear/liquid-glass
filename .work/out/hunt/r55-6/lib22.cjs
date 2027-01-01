const D = '/home/user/liquid-glass/.work/out/hunt/r55-6'
module.exports = async (x) => {
  const { open, ok, settle } = x, T = !!process.env.TOUCH, G = process.env.GL === '1', N = T ? 'lt' : G ? 'lg' : 'l'
  const p = await open('lib2/App', { nogl: !G, width: T ? 390 : 1100, height: T ? 844 : 860, touch: T, wait: 700, theme: 'light' })
  const { pic, step, b } = require(D + '/lib.cjs')(x, p, N), go = (l) => T ? l.tap() : l.click()
  const key = (s, root = p) => go(root.locator(`[data-glass-key="${s}"]`).last()), keys = async (s, root) => { for (const k of s) await key(k, root) }
  const lang = async (n) => { await go(p.getByRole('button', { name: /^Language/ })); await settle(p, 600); await go(p.getByRole('menuitemradio', { name: n })) }
  await step('in', () => keys('2580'), 1500)
  await step('pay page', () => go(p.getByRole('radio', { name: 'Pay' })), 700)
  await step('amount', () => keys('12.')); console.log(await p.locator('output').textContent())
  await step('german', () => lang(/Deutsch/), 800); await step('4', () => keys('4')); await pic(20); console.log(await p.locator('output').textContent())
  await step('work out', () => go(b('Ausrechnen')), 900); await pic(21)
  await step('half', async () => { const d = p.getByRole('dialog'); for (const n of [/^Divide|Divided/, '2', /Equals/]) await go(d.getByRole('button', { name: n })) }); await pic(22); await step('esc', () => p.keyboard.press('Escape'), 700); console.log(await p.locator('output').textContent())
  await step('pay: no bank', () => go(p.locator('button[type=submit]')), 1100); await pic(23)
  await step('again', () => go(p.locator('button[type=submit]')), 1500); await pic(24)
  await step('dark', () => p.evaluate(() => { document.documentElement.dataset.theme = 'dark' })); 
  await step('pay rest via tile', () => go(b('Bezahlen')), 700); await step('delete on none', () => p.locator('[data-glass-key="Backspace"]').focus()); await step('0.05', async () => { await keys('0.05'); await p.keyboard.type('7') }); console.log(await p.locator('output').textContent()); await pic(25)
  await step('shelf', () => go(p.getByRole('radio', { name: 'Regal' })), 900)
  await step('mark', async () => { await go(p.getByRole('textbox')); await p.keyboard.type('c10') }, 400); await step('clear', async () => { for (let i = 0; i < 3; i++) await p.keyboard.press('Backspace') }, 400)
  await step('scroll list', async () => { if (!T) { const r = await p.getByRole('list', { name: 'Regal' }).boundingBox(); await p.mouse.move(r.x + 80, r.y + 120); await p.mouse.wheel(0, 30000) } else await p.getByRole('list', { name: 'Regal' }).evaluate((e) => { let s = e; while (s.scrollHeight <= s.clientHeight + 2 || getComputedStyle(s).overflowY === 'visible') s = s.parentElement; s.scrollTop = 30000 }) }, 900); await pic(26)
  await step('page down', () => p.evaluate(() => scrollTo(0, 9999)), 900); await pic(27)
  await step('up', () => go(b('Nach oben')), 1500); await pic(28); console.log(await p.evaluate(() => scrollY))
  await step('georgian', () => lang(/ქართული/), 900); await pic(29)
  await step('home', () => go(p.getByRole('radio', { name: 'ჩემი წიგნები' })), 1000); await pic(30)
  await step('leave', () => go(b('გასვლა')), 700); await pic(31); await step('type pin', async () => { await p.locator('[data-glass-key="5"]').focus(); await p.keyboard.type('12x5'); await p.keyboard.press('Backspace'); await p.keyboard.type('50') }, 900); await pic(32)
  await p.done()
}
