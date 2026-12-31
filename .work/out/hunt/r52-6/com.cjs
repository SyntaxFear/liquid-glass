const { finger, said } = require('/home/user/liquid-glass/.work/out/hunt/r52-6/lib.cjs')
module.exports = async ({ open, ok, settle }) => {
  for (const s of ['A', 'B']) for (const touch of [false, true]) {
    const p = await open('com/' + s, { nogl: true, touch, width: 500, height: 760 }), f = touch ? await finger(p) : null
    const b = await p.getByRole('slider', { name: 'Saturation and brightness' }).boundingBox(), x = b.x + b.width / 2, y = b.y + b.height / 2
    const T = async (k, X, Y) => touch ? f.T({ d: 'touchStart', m: 'touchMove', u: 'touchEnd' }[k], X, Y) : k === 'd' ? (await p.mouse.move(X, Y), await p.mouse.down()) : k === 'm' ? p.mouse.move(X, Y) : p.mouse.up()
    await said(p); await T('d', x, y); await settle(p, 200); console.log(s, touch, 'down:', await said(p))
    for (let i = 1; i < 5; i++) { await T('m', x - i * 10, y + i * 4); await settle(p, 30) } console.log(' moves:', await said(p)); await T('u'); await settle(p, 200); console.log(' up:', await said(p))
    await p.done()
  }
}
