const { finger, said, foc } = require('/home/user/liquid-glass/.work/out/hunt/r52-6/lib.cjs')
module.exports = async ({ open, ok, settle }) => {
  for (const first of ['stop', 'hue', 'none']) for (const touch of [false, true]) {
    const p = await open('com2/A', { nogl: true, touch, width: 500, height: 760 }), f = touch ? await finger(p) : null
    const T = async (k, X, Y) => touch ? f.T({ d: 'touchStart', m: 'touchMove', u: 'touchEnd' }[k], X, Y) : k === 'd' ? (await p.mouse.move(X, Y), await p.mouse.down()) : k === 'm' ? p.mouse.move(X, Y) : p.mouse.up()
    if (first !== 'none') { const q = await p.getByRole('slider', { name: first === 'stop' ? 'Color stop 1' : 'Hue' }).boundingBox(), a = q.x + q.width / 2, c = q.y + q.height / 2; await T('d', a, c); for (let i = 1; i < 6; i++) { await T('m', a + (first === 'stop' ? 8 : -8) * i, c); await settle(p, 20) } await T('u'); await settle(p, 300); console.log(first, touch, await foc(p), await said(p)) }
    if (first === 'stop' && !touch) { await p.keyboard.down('ArrowRight'); await settle(p, 60); const k = await said(p); await p.keyboard.up('ArrowRight'); await settle(p, 60); const u = await said(p); ok('a key is told once, as it comes up', !/COMMIT/.test(k) && u.split('COMMIT').length === 2, k + ' || ' + u)
      await p.keyboard.down('ArrowRight'); await settle(p, 60); await said(p); await p.evaluate(() => document.activeElement.blur()); await settle(p, 60); ok('left with the key down: told', /COMMIT/.test(await said(p))); await p.keyboard.up('ArrowRight'); await said(p) }
    const b = await p.getByRole('slider', { name: 'Saturation and brightness' }).boundingBox(), x = b.x + b.width / 2, y = b.y + b.height / 2
    await T('d', x, y); await settle(p, 100); const d = await said(p); for (let i = 1; i < 5; i++) { await T('m', x - i * 10, y + i * 4); await settle(p, 30) } const m = await said(p); await T('u'); await settle(p, 200); const u = await said(p)
    ok(`${first} ${touch}: one commit`, (d + m + u).split('COMMIT').length === 2, [d, m, u].join(' || ')); await p.done()
  }
}
