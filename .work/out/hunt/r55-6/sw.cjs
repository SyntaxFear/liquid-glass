module.exports = async ({ open, settle }) => {
  for (const [how, off, gap] of [['slider, long', false, 30], ['elsewhere, long', true, 30], ['slider, long, wait 2 s', false, 30, 2000]]) {
    const p = await open('yard/App', { nogl: true, width: 390, height: 844, touch: true, wait: 1200 }), c = await p.context().newCDPSession(p)
    await p.getByRole('tab', { name: 'Crane' }).tap(); await settle(p, 800)
    await p.evaluate(() => { for (const t of ['pointerdown', 'pointerup', 'pointercancel', 'click', 'touchstart', 'touchend']) addEventListener(t, (e) => (window.E ??= []).push(t + ':' + (e.target.tagName ?? '') + (e.defaultPrevented ? '!' : '')), true) })
    const r = await p.getByRole('slider', { name: 'Along' }).boundingBox(), t = (type, q) => c.send('Input.dispatchTouchEvent', { type, touchPoints: q ? [{ x: q[0], y: q[1] }] : [] }), dy = off ? 150 : 0
    await t('touchStart', [r.x + r.width / 2, r.y + r.height / 2 + dy]); await t('touchMove', [r.x + r.width, r.y + r.height / 2 + dy]); await settle(p, gap); await t('touchEnd'); await settle(p, how.includes('2 s') ? 2000 : 600)
    for (let i = 0; i < 3; i++) { await p.getByText('The ground is clear').tap(); await settle(p, 500); console.log(how, i, await p.getByRole('switch').getAttribute('aria-checked'), await p.evaluate(() => window.E.splice(0).join(' '))) }
    await p.done()
  }
}
