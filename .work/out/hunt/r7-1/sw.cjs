const { page } = require('../r6-1/util.cjs')
module.exports = async ({ browser, url }) => {
  for (const gl of [0]) for (const how of ['tap', 'flick 26', 'flick 60', 'slow 60', 'mouse drag 26', 'mouse drag 60']) for (const then of ['label', 'space']) {
    const mouse = how.startsWith('mouse')
    const p = await page(browser, url, 'sw', { gl, strict: 0, viewport: { width: 390, height: 700 }, ...(mouse ? {} : { hasTouch: true, isMobile: true }) })
    if (gl) await p.waitForTimeout(1500)
    const c = await p.context().newCDPSession(p), b = await p.getByRole('switch').boundingBox(), l = await p.getByText('Airplane mode').first().boundingBox()
    const t = (type, x, y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] })
    const st = () => p.getByRole('switch').getAttribute('aria-checked'), x = b.x + 12, y = b.y + b.height / 2, dx = +how.split(' ').at(-1) || 0
    if (mouse) { await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x + dx / 2, y); await p.mouse.move(x + dx, y); await p.mouse.up() }
    else { await t('touchStart', x, y); for (let i = 1; dx && i <= 6; i++) { await t('touchMove', x + dx * i / 6, y); await p.waitForTimeout(how[0] === 's' ? 60 : 12) } await t('touchEnd') }
    await p.waitForTimeout(500); const a = await st(), o = [a]
    for (let i = 0; i < 2; i++) { if (then === 'space') { await p.getByRole('switch').focus(); await p.keyboard.press('Space') } else if (mouse) await p.mouse.click(l.x + 10, l.y + 5); else await p.touchscreen.tap(l.x + 10, l.y + 5); await p.waitForTimeout(400); o.push(await st()) }
    console.log(gl ? 'GL' : 'no', how.padEnd(14), then, o.join(' -> '), a === o[1] ? '  *** FIRST PRESS LOST' : ''); await p.context().close()
  }
}
