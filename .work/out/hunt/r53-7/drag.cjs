const D = '/home/user/liquid-glass/.work/out/hunt/r53-7'
module.exports = async (x) => {
  const { open, ok, settle } = x
  const go = async (touch) => {
    const p = await open('wedding/App', { nogl: true, width: touch ? 390 : 1280, height: 780, touch })
    const { pic, foc, step, b } = require(D + '/lib.cjs')(x, p, touch ? 'dt' : 'dm')
    const c = await p.context().newCDPSession(p), T = (type, x, y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] })
    const s = p.getByRole('slider', { name: 'The plan' }), g = await s.boundingBox()
    // bar of 'menu': phone: second line; desk: x from chart
    const at = touch ? [g.x + 112, g.y + 104] : [560, 298]
    const pull = async (from, dx) => { if (touch) { await T('touchStart', ...from); await settle(p, 450); for (let i = 1; i <= 8; i++) { await T('touchMove', from[0] + dx * i / 8, from[1]); await settle(p, 30) } await pic('held'); await T('touchEnd') } else { await p.mouse.move(...from); await p.mouse.down(); for (let i = 1; i <= 8; i++) { await p.mouse.move(from[0] + dx * i / 8, from[1]); await settle(p, 30) } await pic('held'); await p.mouse.up() } }
    await step('pull menu', () => pull(at, touch ? 40 : 90), 900); await pic(1)
    await step('undo', () => touch ? b('Undo').tap() : b('Undo').click(), 900)
    await step('refused', () => pull(at, touch ? 40 : 90), 1600); await pic(2); console.log(await s.getAttribute('aria-valuetext'))
    await p.done()
  }
  await go(false); await go(true)
}
