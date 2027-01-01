const S = require('./step.cjs'), L = require('./lib.cjs'), PART = process.env.PART ?? 'a', PHONE = !!process.env.PHONE
module.exports = async ({ open, ok }) => {
  const p = await open('room/App', { nogl: !process.env.GL, theme: process.env.DARK ? 'dark' : 'light', ...(PHONE ? { width: 390, height: 800, touch: true } : { width: 1280, height: 860 }) })
  const st = S(p, 'ro' + (PHONE ? 'p' : 'm') + PART), B = (name, x = true) => p.getByRole('button', { name, exact: x }), go = (l) => (PHONE ? l.tap() : l.click())
  const nav = async (n) => { if (PHONE) { await go(p.getByRole('button', { name: /menu/i }).first()); await p.waitForTimeout(600) } await go(p.getByRole('link', { name: n, exact: true })) }
  const radar = async (f = 0.5, g = 0.25) => { const c = p.getByRole('slider', { name: 'Marks' }); await c.scrollIntoViewIfNeeded(); const b = await c.boundingBox(); PHONE ? await p.touchscreen.tap(b.x + b.width * f, b.y + b.height * g) : await p.mouse.move(b.x + b.width * f, b.y + b.height * g, { steps: 4 }) }
  if (PART === 'a') {
    await st('first', null, 700)
    await st('point 1', () => go(B('Cabinet').first()))
    await st('point 2 while open', () => go(B('Dial').first()))
    await st('from list', async () => { await p.keyboard.press('Escape'); await p.waitForTimeout(500); await go(B('Chest').last()) })
    await st('add from card', () => go(p.getByRole('dialog').getByRole('button', { name: 'Put in the cart' })))
    await st('compare', async () => { await go(p.getByRole('combobox').or(p.getByRole('button', { name: /Against/ })).first()); await p.waitForTimeout(600); await go(p.getByRole('option', { name: 'Below deck' })) }, 1800)
    await st('radar read', () => radar(0.6, 0.3))
    await st('german while read', async () => { await go(B(/^Language/, false)); await p.waitForTimeout(600); await go(p.getByRole('menuitemradio', { name: /Deutsch/ })) }, 1800)
    await st('radar again', () => radar(0.35, 0.6))
    await st('arabic', async () => { await go(B(/^Language|^Sprache/, false)); await p.waitForTimeout(600); await go(p.getByRole('menuitemradio', { name: /العربية/ })) }, 1800)
    await st('arabic point', () => go(B('Cabinet').first()))
    await st('esc and next room', async () => { await p.keyboard.press('Escape'); await p.waitForTimeout(500); await go(B('Next room')) }, 1500)
  }
  if (PART === 'b') {
    await st('invite', () => go(B('Invite')), 1200)
    await st('send fails', () => go(B('Ana Beridze')), 1300)
    await st('copy', () => go(B('Copy link')), 900)
    await st('send again', () => go(B(/Ana Beridze/, false)), 1800)
    await st('invite again, to cart', async () => { await go(B('Invite')); await p.waitForTimeout(1000); await go(p.getByRole('dialog').getByRole('button', { name: /Put in the cart/ })) }, 1300)
    await st('cart from toast', () => go(p.getByRole('button', { name: 'Cart', exact: true }).last()), 1200)
    await st('wrong code', async () => { await p.getByRole('textbox', { name: 'Code' }).fill('TEN'); await go(B('OK')) })
    await st('right code', async () => { await p.getByRole('textbox', { name: 'Code' }).fill('NINE'); await go(B('OK')) })
    await st('more', () => go(p.getByRole('button', { name: /Increase|More|Add one/i }).first()))
    await st('pay fails', () => go(B('Check out')), 1500)
    await st('pays', () => go(p.getByRole('button', { name: /Try again|Check out/ }).last()), 1200)
    await st('ordered', null, 2200)
  }
  if (PART === 'c') {
    await st('play', () => nav('Play'))
    await st('start', () => go(B('Start')), 1300)
    await st('slide', async () => { const s = p.getByRole('slider').last(); await s.focus(); await p.keyboard.press('End') }, 1100)
    await st('code, offline', () => p.keyboard.type('1911', { delay: 60 }), 1500)
    await st('solved 1', () => go(B('Solved')))
    await st('code wrong', async () => { const f = p.getByRole('textbox').last(); await go(f); await p.keyboard.type('1234', { delay: 60 }) }, 1500)
    await st('right', () => p.keyboard.type('1911', { delay: 60 }), 1900)
    await st('hints', async () => { await go(B('One more hint')); await go(B('One more hint')) })
    await st('solved 2, 3', async () => { await go(B('Solved')); await p.waitForTimeout(700); await go(B('Solved')) }, 1200)
    await st('certificate', () => go(B('Certificate')), 900)
    await st('voices and back', async () => { await nav('Voices'); await p.waitForTimeout(700); await nav('Play') }, 900)
    await st('certificate whole', () => go(B('Certificate')), 2600)
    await st('reset', () => go(B('Reset')), 1200)
  }
  if (PART === 'd') {
    await st('voices', () => nav('Voices'))
    await st('more', () => go(B('Read more')))
    await st('tab', () => go(p.getByRole('tab', { name: 'deck' }).or(p.getByRole('radio', { name: 'deck' })).first()))
    await st('back', () => go(p.getByRole('tab', { name: '★' }).or(p.getByRole('radio', { name: '★' })).first()))
    await st('german', async () => { await go(B(/^Language/, false)); await p.waitForTimeout(600); await go(p.getByRole('menuitemradio', { name: /Deutsch/ })) }, 1000)
    await st('arabic', async () => { await go(B(/^Language/, false)); await p.waitForTimeout(600); await go(p.getByRole('menuitemradio', { name: /العربية/ })) }, 1000)
    await st('to its room', () => go(B('علية الجدة').first()), 1500)
    await st('add and cart', async () => { await go(B('أضف إلى السلة').first()); await p.waitForTimeout(400); await go(B(/^السلة 1/, false)) }, 1200)
    await st('remove', () => go(p.getByRole('dialog').getByRole('button', { name: /^Remove/ }).last()), 1500)
  }
  await p.done()
}
