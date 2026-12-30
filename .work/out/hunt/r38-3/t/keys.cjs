const { same, put, page, html, calm } = require('./same.cjs')
module.exports = async ({ open, ok, settle }) => {
  const S = same(ok); const p = await open('s/Keys', { nogl: false, height: 700 }); const v = () => p.locator('input').first().inputValue()
  const key = (n) => p.locator(`[data-glass-key="${n}"]`)
  await p.locator('input').first().click(); await key('Shift').click(); await key('H').click(); await key('i').click(); ok('writes', await v() === 'Hi', await v())
  await p.locator('input').first().fill(''); await p.evaluate(() => document.activeElement.blur()); await S(p, 'keys rest', { keep: true })
  await put(p, { layout: 'azerty', size: 'lg', extra: ['@', '.com'] }); await html(p, { theme: 'dark', dir: 'rtl' }); await S(p, 'keys azerty dark lg', { keep: true })
  await page(p, { width: 340 }); await put(p, { size: 'sm', layout: 'qwertz' }); await S(p, 'keys narrow')
  await page(p, { hide: true }); await put(p, { disabled: true, layout: { rows: ['abc', 'def', 'gh'] } }); await settle(p, 200); await page(p, { hide: false, width: 660 }); await html(p, { theme: 'light', dir: 'ltr' }); await S(p, 'keys own rows, off')
  // Held as it is turned off, and hidden with a key down
  await put(p, { disabled: false }); await p.locator('input').first().click(); const d = await key('Backspace').boundingBox(); await p.locator('input').first().fill('abcdefghijklmnopqrstuvwxyz'); await p.mouse.move(d.x + 5, d.y + 5); await p.mouse.down(); await settle(p, 900); await put(p, { disabled: true }); await settle(p, 100); const a = await v(); await settle(p, 700); ok('delete held stops when it is turned off', a === await v() && a.length < 26, a + ' ' + await v()); await p.mouse.up()
  await p.done()
}
