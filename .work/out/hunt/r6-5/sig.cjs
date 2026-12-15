const D = __dirname
module.exports = async ({ open, ok }) => {
  const line = async (p, x0, y0, x1, y1, n = 12) => { const b = await p.locator('#pad canvas[role=img]').boundingBox(); await p.mouse.move(b.x + x0, b.y + y0); await p.mouse.down(); for (let i = 1; i <= n; i++) await p.mouse.move(b.x + x0 + (x1 - x0) * i / n, b.y + y0 + (y1 - y0) * i / n + Math.sin(i) * 8); await p.mouse.up(); await p.waitForTimeout(120) }
  const V = (p) => p.evaluate(() => { const v = window.v; return v && { w: v.width, h: v.height, n: v.strokes?.length, text: v.text } })
  // how the ink on the canvas compares with the export
  const ink = (p) => p.evaluate(() => { const c = document.querySelector('#pad canvas[role=img]'); const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let a = 1e9, b = -1, t = 1e9, u = -1, n = 0; for (let y = 0; y < c.height; y++) for (let x = 0; x < c.width; x++) if (d[(y * c.width + x) * 4 + 3] > 100) { n++; a = Math.min(a, x); b = Math.max(b, x); t = Math.min(t, y); u = Math.max(u, y) } const k = c.width / c.clientWidth; return { x: [a / k, b / k].map(Math.round), y: [t / k, u / k].map(Math.round), ratio: +((b - a) / (u - t)).toFixed(2), css: [c.clientWidth, c.clientHeight] } })
  const png = (p) => p.evaluate(async () => { const i = new Image(); i.src = window.png(window.v); await i.decode(); return { w: i.naturalWidth, h: i.naturalHeight, ratio: +(i.naturalWidth / i.naturalHeight).toFixed(2) } })
  let p = await open('sig', { theme: 'dark' })
  await p.click('#send'); await p.waitForTimeout(500); ok('required holds', await p.evaluate(() => !window.sent))
  await line(p, 60, 100, 330, 90); await line(p, 80, 40, 120, 130)
  console.log(JSON.stringify([await V(p), await ink(p), await png(p)]))
  await p.screenshot({ path: D + '/sig-0.png' })
  // resized while signed: narrower, back, wider + a stroke out there, back
  await p.evaluate(() => window.wide('w-60')); await p.waitForTimeout(500); console.log('narrow', JSON.stringify(await ink(p)))
  await line(p, 40, 120, 200, 110); console.log('  + stroke', JSON.stringify([await V(p), await ink(p)]))
  await p.evaluate(() => window.wide('w-[640px]')); await p.waitForTimeout(500); console.log('wide', JSON.stringify(await ink(p)))
  await line(p, 450, 100, 600, 90); console.log('  + stroke', JSON.stringify([await V(p), await ink(p), await png(p)])); await p.screenshot({ path: D + '/sig-1.png' })
  await p.evaluate(() => window.wide('')); await p.waitForTimeout(500); console.log('back', JSON.stringify(await ink(p))); await p.screenshot({ path: D + '/sig-2.png' })
  await p.click('#send'); console.log('sent', await p.evaluate(() => window.sent?.s?.length))
  // undo by key and button; focus
  await p.locator('#pad').focus(); await p.keyboard.press('Control+z'); await p.waitForTimeout(500); console.log('undo', JSON.stringify(await V(p)))
  await p.click('[aria-label=Undo]'); await p.click('[aria-label=Undo]'); await p.waitForTimeout(500); console.log('undo 2', JSON.stringify(await V(p)))
  // a stroke begun while another is running back
  await p.click('text=Clear'); await line(p, 60, 60, 200, 70); await p.waitForTimeout(700); console.log('clear + stroke at once', JSON.stringify([await V(p), await ink(p)]))
  // Type instead and back
  await p.click('text=Type instead'); await p.keyboard.type('Ana Beridze'); await p.waitForTimeout(400); console.log('typed', JSON.stringify([await V(p), await png(p)])); await p.screenshot({ path: D + '/sig-3.png' })
  await p.click('text=Draw instead'); await p.waitForTimeout(300); console.log('drawn again', JSON.stringify(await V(p)))
  await p.click('text=Type instead'); await p.waitForTimeout(300); console.log('typed again', JSON.stringify(await V(p)))
  await p.click('#reset'); await p.waitForTimeout(400); console.log('reset', JSON.stringify(await V(p)), await p.locator('#pad input').count())
  // dot, press outside release, right button, two pointers
  await p.evaluate(() => { window.v = null }); const b = await p.locator('#pad canvas[role=img]').boundingBox(); await p.mouse.click(b.x + 100, b.y + 60); await p.waitForTimeout(200); console.log('dot', JSON.stringify([await V(p), await ink(p)]))
  await p.mouse.move(b.x + 100, b.y + 60); await p.mouse.down(); await p.mouse.move(b.x + 500, b.y - 100, { steps: 5 }); await p.mouse.up(); await p.waitForTimeout(200); console.log('out of the pad', JSON.stringify([await V(p), await ink(p), await png(p)]))
  await p.context().close()
  // controlled
  p = await open('sigc', { nogl: true }); await line(p, 60, 60, 200, 70); await line(p, 60, 90, 200, 100); console.log('controlled', JSON.stringify(await V(p)))
  await p.evaluate(() => window.setV({ ...window.v, strokes: window.v.strokes.slice(1) })); await p.waitForTimeout(200); console.log(JSON.stringify([await V(p), await ink(p)])); await p.context().close()
  // dialog
  p = await open('sigd', { theme: 'dark' }); await p.click('text=Open'); await p.waitForTimeout(900); await line(p, 60, 60, 260, 70); await p.keyboard.press('Control+z'); await p.waitForTimeout(400); console.log('dialog, Ctrl+Z after a stroke', JSON.stringify(await V(p)), await p.evaluate(() => document.activeElement.outerHTML.slice(0, 120)))
  await line(p, 60, 60, 260, 70); await p.screenshot({ path: D + '/sig-4.png' })
  const c = await p.locator('#pad canvas[role=img]').boundingBox(); await p.mouse.move(c.x + 50, c.y + 50); await p.mouse.down(); await p.mouse.move(5, 5, { steps: 6 }); await p.mouse.up(); await p.waitForTimeout(700); ok('a stroke let go on the dim keeps the dialog', await p.locator('#pad').isVisible())
  await p.context().close()
  // touch
  p = await open('sig', { phone: true, nogl: true }); const cdp = await p.context().newCDPSession(p); const t = await p.locator('#pad canvas[role=img]').boundingBox(); const T = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y, id = 0]) => ({ x: t.x + x, y: t.y + y, id })) })
  await T('touchStart', [[40, 60]]); for (let i = 1; i < 15; i++) await T('touchMove', [[40 + i * 12, 60 + i * 6]]); await T('touchStart', [[208, 144], [100, 30, 1]]); await T('touchEnd', [[100, 30, 1]]); await T('touchEnd', []); await p.waitForTimeout(300); console.log('touch', JSON.stringify([await V(p), await ink(p)]), await p.evaluate(() => scrollY)); await p.screenshot({ path: D + '/sig-5.png' }); await p.context().close()
}
