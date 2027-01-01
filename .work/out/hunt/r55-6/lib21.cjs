const D = '/home/user/liquid-glass/.work/out/hunt/r55-6'
module.exports = async (x) => {
  const { open, ok, settle } = x, T = !!process.env.TOUCH, G = process.env.GL === '1'
  const p = await open('lib2/App', { nogl: !G, width: T ? 390 : 1280, height: T ? 844 : 900, touch: T, wait: 700, theme: G ? 'dark' : 'light' })
  const { pic, step, b } = require(D + '/lib.cjs')(x, p, T ? 'lt' : 'l'), go = (l) => T ? l.tap() : l.click()
  const keys = async (s, root = p) => { for (const k of s) await go(root.getByRole('button', { name: k, exact: true }).last()) }
  const lang = async (n) => { await go(p.getByRole('button', { name: /^Language/ })); await settle(p, 600); await go(p.getByRole('menuitemradio', { name: n }).or(p.getByRole('menuitem', { name: n }))) }
  await pic(0)
  await step('wrong pin', () => keys('1111'), 900); await pic(1)
  await step('no card', () => go(b('No card')), 800); await step('number', () => keys('555', p.getByRole('dialog'))); await pic(2); await step('ok', () => go(b('OK')), 700)
  await step('right', () => keys('2580'), 200); await settle(p, 600); await pic(3); await settle(p, 700); await pic(4)
  await step('german', () => lang(/Deutsch/), 900); await pic(5)
  await step('back a book', () => go(p.getByRole('button', { name: /^Renew/ }).nth(1)), 700); await step('undo', () => go(b('Undo')), 600)
  await step('day', async () => { const h = p.getByRole('slider', { name: /Gelesene/ }); await h.scrollIntoViewIfNeeded(); const r = await h.boundingBox(); const X = Math.min(r.x + r.width * .4, 300), Y = r.y + r.height / 2; console.log(JSON.stringify(r)); await (T ? p.touchscreen.tap(X, Y) : p.mouse.move(X, Y, { steps: 2 })) }); await pic(6)
  await step('other year', () => go(p.getByRole('radio', { name: '2025' }).or(p.getByRole('tab', { name: '2025' }))), 700); await pic(7)
  await step('arabic', () => lang(/العربية/), 1000); await pic(8)
  await step('shelf', () => go(p.getByRole('tab', { name: 'الرف' }).or(p.getByRole('radio', { name: 'الرف' }))), 700); await pic(9)
  await step('mark', async () => { await go(p.getByRole('textbox')); await p.keyboard.type('b10') }, 500); await pic(10)
  await step('take', () => go(p.getByRole('button', { name: 'خذه' }).nth(2)), 500); await pic(11)
  await step('pay', () => go(p.getByRole('tab', { name: 'الدفع' }).or(p.getByRole('radio', { name: 'الدفع' }))), 800); await pic(12)
  await step('empty', () => go(p.locator('button[type=submit]')), 700); await pic(13)
  await p.done()
}
