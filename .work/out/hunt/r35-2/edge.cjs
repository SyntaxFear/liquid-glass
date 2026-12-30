module.exports = async ({ open, ok, settle }) => {
  const log = (p) => p.evaluate(() => { const l = window.log ?? []; window.log = []; return l })
  for (const touch of [false, true]) {
    const T = touch ? 'finger ' : 'mouse '
    let p = await open('edge/Xy', { nogl: true, width: 390, height: 844, touch }); await p.locator('#show').click(); await settle(p, 500)
    let b = await p.locator('[data-k] > div').last().boundingBox(); const tap = async (x, y) => { touch ? await p.touchscreen.tap(x, y) : await p.mouse.click(x, y); await settle(p, 450); return (await log(p)).join('; ') }
    ok(T + 'xy shown later has its size', b.height > 100, JSON.stringify(b))
    for (const [n, x, y, w] of [['top left', 7, 7, '{"x":0,"y":100}'], ['top right', b.width - 7, 7, '{"x":100,"y":100}'], ['bottom right', b.width - 7, b.height - 7, '{"x":100,"y":0}'], ['bottom left', 7, b.height - 7, '{"x":0,"y":0}'], ['label', b.width / 2, -12, '']]) { const r = await tap(b.x + x, b.y + y); console.log('  ' + T + n, r); ok(T + 'xy ' + n, n === 'label' ? r === '' : n === 'top left' ? r === '' : r === `v ${w}; c ${w}`, r) }
    await p.done()
    p = await open('edge/Code', { nogl: true, width: 390, height: 844, touch }); await p.locator('#show').click(); await settle(p, 500)
    b = await p.locator('[data-glass-code-editor]').boundingBox(); console.log('  code', JSON.stringify(b)); const ta = p.locator('textarea')
    await tap(b.x + b.width / 2, b.y + 44 + 105); ok(T + 'code: a press in its empty foot takes the focus', await ta.evaluate((e) => e === document.activeElement)); await p.evaluate(() => document.activeElement.blur())
    await tap(b.x + 8, b.y + 44 + 8); ok(T + 'code: a press on the numbers takes the focus', await ta.evaluate((e) => e === document.activeElement)); await p.evaluate(() => document.activeElement.blur())
    const row = p.getByRole('button', { name: /two/ }); const rb = await row.boundingBox(); await tap(rb.x + 6, rb.y + rb.height - 3); ok(T + 'code: a problem at its corner goes to its line', await ta.evaluate((e) => e.selectionStart === 12 && e === document.activeElement), await ta.evaluate((e) => e.selectionStart)); await p.done()
    p = await open('edge/Draw', { nogl: true, width: 390, height: 1200, touch }); await p.locator('#show').click(); await settle(p, 500)
    const s = await p.getByRole('application').boundingBox(); console.log('  draw', JSON.stringify(s)); for (const [n, x, y] of [['tl', 9, 9], ['br', s.width - 9, s.height - 9], ['edge', s.width - 1, s.height / 2]]) { const r = await tap(s.x + x, s.y + y); ok(T + 'draw a dot at ' + n, /^v \d$/.test(r), r) }
    const bs = await p.locator('[role=toolbar] button').all(); for (const one of bs.slice(0, 3)) { const c = await one.boundingBox(); await tap(c.x + c.width - 5, c.y + 5); ok(T + 'tool at its corner', await one.getAttribute('aria-pressed') === 'true', await one.getAttribute('aria-label')) }
    const [t0, t1] = [await bs[0].boundingBox(), await bs[1].boundingBox()]; console.log('  gap', t1.x - t0.x - t0.width, t0.width)
    if (!touch) { await bs[0].click(); await log(p); await p.mouse.move(s.x + 20, s.y + 100); await p.mouse.down(); await p.mouse.move(s.x + s.width + 60, s.y + 120, { steps: 6 }); await p.mouse.move(s.x + 100, s.y + 160, { steps: 6 }); await p.mouse.up(); await settle(p, 200); const r = (await log(p)).join(); ok('a line out over the edge and back is one', /^v \d$/.test(r), r) }
    if (process.env.PIC) await p.screenshot({ path: __dirname + `/draw-${touch}.png` }); await p.done()
    p = await open('edge/Heat', { nogl: true, width: 390, height: 844, touch }); await p.locator('#show').click(); await settle(p, 900)
    for (const [i, k] of [[0, 'a'], [1, 'd']]) { const g = p.locator('[role=slider]').nth(i), c = await g.boundingBox(); console.log('  heat', JSON.stringify(c)); for (const [n, x, y] of [['tl', c.width - 120, 3], ['br', c.width - 3, k === 'a' ? 80 : 60], ['bl', c.width - 200, 30]]) { if (touch) { const r = await tap(c.x + x, c.y + y); ok(T + k + ' ' + n, r.split('; ').filter((x) => !/null/.test(x)).length === 1, r) } else { await p.mouse.move(c.x + x, c.y + y); await settle(p, 300); const r = (await log(p)).join('; '); ok(T + k + ' ' + n, r.split('; ').filter((x) => !/null/.test(x)).length === 1, r) } } await p.mouse.move(5, 5); await settle(p, 400); console.log('  gone', (await log(p)).join()) }
    ok('no wider', await p.evaluate(() => document.documentElement.scrollWidth <= 390)); await p.done()
  }
}
