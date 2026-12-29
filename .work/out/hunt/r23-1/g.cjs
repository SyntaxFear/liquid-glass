// see g.cjs
const only = process.env.ONLY
module.exports = async ({ open, ok, settle }) => {
  const say = (n, v) => console.log('  ', n, JSON.stringify(v))
  if (!only) for (const s of process.env.S.split(',')) for (const theme of ['light', 'dark']) { try { const p = await open('g/' + s, { theme, width: 420, height: 780 }); if (s === 'Country') await p.click('input[role=combobox]'); if (s === 'Month') await p.click('[data-month-field] button'); if (s === 'Keys') await p.evaluate(() => scrollTo(0, 60)); await settle(p, 1300); await p.screenshot({ path: `${__dirname}/g-${s}-${theme}.png`, timeout: 12000 }); await p.done() } catch (e) { say(s + theme, e.message.slice(0, 100)) } }
  else {
    let p = await open('g/Country', { nogl: true, touch: true, width: 390 }); await p.locator('input[role=combobox]').tap(); await settle(p, 500); await p.getByRole('option', { name: 'Albania' }).tap(); await settle(p, 400); say('tap', await p.evaluate(() => window.said)); await p.done()
    p = await open('g/Month', { nogl: true, touch: true, width: 390 }); await p.locator('[data-month-field] button').tap(); await settle(p, 500); await p.getByRole('gridcell').nth(1).tap(); await settle(p, 500); say('tap', await p.evaluate(() => window.said)); await p.done()
    p = await open('g/Touch', { nogl: true, touch: true, width: 390, height: 700 }); const c = await p.context().newCDPSession(p)
    const swipe = async (loc, dx, dy) => { await loc.evaluate((e) => e.scrollIntoView({ block: 'center' })); await settle(p, 200); const b = await loc.boundingBox(), x = b.x + b.width / 2, y = b.y + b.height / 2, y0 = await p.evaluate(() => scrollY); await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] }); for (let i = 1; i <= 10; i++) { await c.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x + dx * i / 10, y: y + dy * i / 10 }] }); await settle(p, 16) } await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await settle(p, 400); return (await p.evaluate(() => scrollY)) - y0 }
    for (const [n, l] of [['radar', p.getByRole('slider', { name: 'r', exact: true })], ['org', p.locator('[data-card=a]')], ['json', p.getByRole('tree').last()], ['lens', p.getByRole('button', { name: 'Magnify' })], ['flip', p.locator('[data-flip-card]')], ['coupon', p.getByText('First')], ['keyboard', p.locator('[data-glass-key="g"]')], ['pad', p.locator('.touch-none').first()], ['slider', p.locator('.touch-pan-x').first()]]) say(n, [await swipe(l, 0, -120), await swipe(l, 80, 0), await p.locator('[data-flip-side=back][inert]').count()])
    say('commit', await p.evaluate(() => window.v)); await p.done()
  }
}
