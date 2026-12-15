const { mk } = require('./u.cjs')
module.exports = async ({ open }) => { const h = await open('shop', { touch: true, pg: 'product' }), { b, key, step, p } = mk(h), tap = async (l) => { await l.scrollIntoViewIfNeeded().catch(() => {}); await h.wait(150); await h.tap(l) }
  const slide = () => p.evaluate(() => document.querySelector('[data-slot=carousel]').getAttribute('data-page') + ' x' + [...document.querySelectorAll('[data-slot=carousel] *')].map((e) => e.scrollLeft).find((x) => x))
  const mid = async () => { const r = await p.locator('[data-slot=carousel]').first().boundingBox(); return { x: 195, y: r.y + 100 } }
  await step('swipe', async () => h.flick(await mid(), -160, 0)); await h.wait(700); console.log(await slide())
  await step('swipe slanted (page)', async () => h.flick(await mid(), -40, -200)); console.log(await slide(), await p.evaluate(() => scrollY)); await p.evaluate(() => scrollTo(0, 0)); await h.wait(300)
  await step('tap', async () => h.tap(await mid())); await h.shot('s5-lb')
  await step('swipe in lightbox', () => h.flick({ x: 195, y: 420 }, -200, 0)); await step('down', () => h.flick({ x: 195, y: 420 }, 0, 260)); await h.wait(600); console.log('page is at', await slide(), await h.menus()); await h.shot('s5-back')
  await step('L', () => tap(p.getByText('Large', { exact: true }))); await step('stone', () => tap(b('Stone').or(p.getByRole('radio', { name: 'Stone' })).last()))
  await step('+', () => tap(b('Increase'))); await step('add', async () => { await tap(b('Add to cart')); await h.wait(1600) }); await h.shot('s5-cart')
  const row = p.getByRole('dialog').getByRole('listitem').first(); await step('swipe row away', () => h.flick(row, -240, 0, 12)); await h.wait(700); await h.shot('s5-swiped')
  await step('promo', () => tap(p.getByPlaceholder('GREEN10'))); await p.keyboard.type('green10'); await step('apply', () => tap(b('Apply'))); await step('gift', () => tap(p.getByRole('switch').last())); await h.shot('s5-gift')
  await step('scroll body', () => h.flick({ x: 150, y: 500 }, 0, -250)); await h.shot('s5-scrolled')
  await step('swipe sheet away to the right', () => h.flick({ x: 60, y: 60 }, 260, 0)); await h.wait(500); await step('state', () => {}); await h.shot('s5-away')
  await step('reopen', () => tap(p.getByRole('button', { name: /^Cart/ }).last())); await h.shot('s5-again')
  await step('check out', () => tap(b('Check out'))); await h.shot('s5-co'); console.log(h.errs.join('|')); await h.close() }
