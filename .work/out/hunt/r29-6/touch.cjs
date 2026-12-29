const { focus } = require('./jobs.cjs')
module.exports = async ({ open, ok }) => {
  for (const F of (process.env.F || 'Nav,Sheet').split(',')) for (const s of (process.env.P || 'icon,cascader,recorder,font,like,equalizer,drawing,magnifier,dock,testimonial,product,spotlight').split(',')) {
    const p = await open(`frames/${F}/${s}`, { nogl: true, wait: 900, width: 390, height: 760, touch: true })
    const t = (what, good, got) => ok(`${F} ${s}: ${what}`, good, String(got))
    try {
      p.setDefaultTimeout(5000)
      const c = await p.context().newCDPSession(p)
      const swipe = async (x, y, dx, dy, hold = 0) => { await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] }); if (hold) await p.waitForTimeout(hold); for (let i = 1; i <= 8; i++) { await c.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x + dx * i / 8, y: y + dy * i / 8 }] }); await p.waitForTimeout(16) } await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await p.waitForTimeout(700) }
      const el = p.locator('[data-part] > *').first()
      await el.evaluate((e) => e.scrollIntoView({ block: 'center' })); await p.waitForTimeout(400)
      const top = () => p.evaluate(() => [scrollY, ...[...document.querySelectorAll('*')].map((e) => e.scrollTop)].reduce((a, b) => a + b, 0))
      const b = await el.boundingBox(), was = await top()
      await swipe(b.x + b.width / 2, b.y + b.height / 2, 0, -150)
      const now = await top(), n = await p.evaluate(() => calls.length)
      console.log(F, s, 'scrolled', Math.round(now - was), 'calls', n, await focus(p), 'open:', await p.evaluate(() => document.querySelectorAll('[popover]:popover-open,[data-cascader-list]').length))
      t('frame there', await p.locator('[data-part]').isVisible().catch(() => false) || (await p.locator('[data-part]').count()) > 0, 'gone')
    } catch (e) { t('ran', false, e.message.slice(0, 300)) }
    await p.done()
  }
}
