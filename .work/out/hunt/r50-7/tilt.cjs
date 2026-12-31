module.exports = async ({ open, ok, settle }) => {
  const J = JSON.stringify
  let p = await open('a/Tilt', { nogl: true, width: 1280, height: 900 })
  const box = (s) => p.locator(s).boundingBox()
  for (const [n, tilt] of [['use', 10], ['turned', 20], ['bare', 14], ['form', 10], ['still', 0]]) {
    const s = `[data-t=${n}]`, b = await box(s); await p.mouse.move(b.x + b.width - 3, b.y + b.height / 2); await settle(p, 900)
    const r = await p.evaluate((s) => { const e = document.querySelector(s), t = e.style.transform; const q = e.getBoundingClientRect(); return { y: +(/rotateY\(([-\d.e]+)/.exec(t)?.[1] ?? 0) * 57.3, q: [q.left, q.top, q.right, q.bottom], ls: [...e.querySelectorAll('[style*=tilt]')].map((l) => { const m = new DOMMatrix(getComputedStyle(l).transform); return +m.e.toFixed(1) }), css: [getComputedStyle(e).rotate, getComputedStyle(e).scale, getComputedStyle(e).translate, getComputedStyle(e).borderRadius] } }, s)
    ok(`${n}: leans ${tilt}`, Math.abs(r.y - tilt) < 1.2, J(r)); ok(`${n}: inside its place`, r.q[0] >= b.x - 1 && r.q[2] <= b.x + b.width + 1 && r.q[1] >= b.y - 1 && r.q[3] <= b.y + b.height + 1, J([b, r.q]))
  }
  await p.mouse.move(2, 2); await settle(p, 900)
  const l = await box('[data-t=link] > *'); for (const [x, y] of [[2, 2], [l.width - 2, l.height - 2], [l.width - 2, 3], [l.width / 2, 3]]) { await p.evaluate(() => { location.hash = '' }); await p.mouse.move(l.x + x, l.y + y); await settle(p, 600); await p.mouse.down(); await p.mouse.up(); ok('link at ' + [x, y], (await p.evaluate(() => location.hash)) === '#ticket') }
  await p.locator('[data-t=form] button').click(); await p.locator('[data-t=form] input').click(); await p.keyboard.type('Ana'); await p.locator('[data-t=form] a').click()
  ok('button, field, link on it', J(await p.evaluate(() => [window.heard, document.querySelector('[name=n]').value, location.hash])) === J([[['buy']], 'Ana', '#more'])); await p.done()
  p = await open('a/Tilt', { nogl: true, reduced: true }); let b = await box('[data-t=use]'); await p.mouse.move(b.x + 9, b.y + 9); await settle(p, 500); ok('reduced: still', !(await p.evaluate(() => document.querySelector('[data-t=use]').style.transform))); await p.done()
  p = await open('a/Tilt', { nogl: true, touch: true, width: 390, height: 800 }); b = await box('[data-t=use]'); const c = await p.context().newCDPSession(p), T = (type, x, y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] })
  await T('touchStart', b.x + 20, b.y + 80); await settle(p, 500); const t1 = await p.evaluate(() => document.querySelector('[data-t=use]').style.transform); for (let i = 1; i < 12; i++) { await T('touchMove', b.x + 20, b.y + 80 - i * 8); await settle(p, 16) } const y = await p.evaluate(() => scrollY); await T('touchEnd'); await settle(p, 900)
  ok('finger leans, page scrolls, flat after', !!t1 && y > 30 && !(await p.evaluate(() => document.querySelector('[data-t=use]').style.transform)), J([t1, y])); ok('page no wider', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); await p.done()
}
