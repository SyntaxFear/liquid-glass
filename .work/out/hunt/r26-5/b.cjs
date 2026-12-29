const K = require('./kit.cjs')
const svg = (c, i) => `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="-300 -300 600 600"><ellipse rx="${90 + 130 * Math.abs(Math.sin(i * Math.PI / 18))}" ry="80" fill="${c}"/><text y="20" font-size="70" text-anchor="middle" fill="#fff">${i * 10}</text></svg>`
module.exports = async ({ open, ok, browser }) => {
  for (const phone of [false, true]) { const T = phone ? 'phone ' : 'desk '
    const p = await open('b/Shop', { width: phone ? 390 : 1100, height: 800, touch: phone, theme: phone ? 'dark' : 'light' }); const press = (l) => phone ? l.tap() : l.click()
    await p.route(/\/shoe\//, async (r) => { const [, c, i] = r.request().url().match(/shoe\/(\w+)\/(\d+)/); await new Promise((f) => setTimeout(f, 60 + (i * 37) % 200)); await r.fulfill({ contentType: 'image/svg+xml', body: svg(c, +i) }) })
    await press(p.getByRole('button', { name: 'Show it' })); await p.waitForTimeout(150); await K.shot(p, T + 'loading'); await p.waitForTimeout(3500); await K.shot(p, T + 'loaded')
    const b = await p.getByRole('slider').boundingBox(), y = b.y + b.height / 2, val = () => p.getByRole('slider').getAttribute('aria-valuenow')
    if (phone) { const c = await p.context().newCDPSession(p); const t = (type, x, y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] }); await t('touchStart', b.x + 60, y); for (let i = 1; i < 12; i++) { await t('touchMove', b.x + 60 + i * 15, y); await p.waitForTimeout(20) } await t('touchEnd') } else { await p.mouse.move(b.x + 60, y); await p.mouse.down(); await p.mouse.move(b.x + 220, y, { steps: 12 }); await p.mouse.up() }
    await p.waitForTimeout(2600); const v = await val(), s = await p.locator('[data-side]').textContent(); ok(T + 'turned and told', +v > 0 && v === s, `${v} ${s}`)
    await press(p.getByRole('button', { name: 'Other colour' })); await p.waitForTimeout(120); await K.shot(p, T + 'other colour coming'); await p.waitForTimeout(3000); await K.shot(p, T + 'other colour'); ok(T + 'the side stays', await val() === v, `${await val()} ${v}`)
    await press(p.getByRole('button', { name: /^Notifications/ })); await p.waitForTimeout(900); await K.shot(p, T + 'bell'); let r = await K.audit(p); ok(T + 'bell words', !r.length, r.join('|'))
    await press(p.getByRole('button', { name: '1 more' })); await p.waitForTimeout(500); await K.shot(p, T + 'more')
    await press(p.getByText('Payment failed')); await p.waitForTimeout(800); ok(T + 'followed, shut, all read', /#pay/.test(p.url()) && /1r 2r 3r 4r 5r 6r/.test(await p.locator('[data-log]').textContent()), p.url().slice(-10) + await p.locator('[data-log]').textContent()); await K.shot(p, T + 'after')
    await p.done() }
  await K.sheet(browser, 'b.png', 8, 330)
}
