const D = __dirname
module.exports = async ({ open, ok }) => {
  // what is seen in the frame against what is cut: colours at 5 places, in per cent of the picture's width and height
  const cmp = async (p, name, opt = {}) => {
    await p.waitForTimeout(700)
    const shot = (await p.screenshot()).toString('base64'); const dpr = await p.evaluate(() => devicePixelRatio)
    const r = await p.evaluate(async ([shot, opt, dpr]) => {
      const S = new Image(); S.src = 'data:image/png;base64,' + shot; await S.decode(); const c = document.createElement('canvas'); c.width = S.width; c.height = S.height; const x = c.getContext('2d'); x.drawImage(S, 0, 0)
      const f = document.querySelector('#crop [data-slot=image-cropper-selection],#crop [aria-label=Crop]').getBoundingClientRect(); const file = await window.crop.current.getCropped(opt); const b = await createImageBitmap(file); const o = document.createElement('canvas'); o.width = b.width; o.height = b.height; const y = o.getContext('2d'); y.drawImage(b, 0, 0)
      const at = [[.15, .15], [.85, .15], [.5, .4], [.15, .85], [.85, .85]].map(([u, v]) => { const m = [...x.getImageData(Math.round((f.x + f.width * u) * dpr), Math.round((f.y + f.height * v) * dpr), 1, 1).data].slice(0, 2); const n = [...y.getImageData(Math.floor(b.width * u), Math.floor(b.height * v), 1, 1).data].slice(0, 2); return Math.max(Math.abs(m[0] - n[0]), Math.abs(m[1] - n[1])) })
      return { off: Math.max(...at), at, frame: [Math.round(f.width), Math.round(f.height)], out: [b.width, b.height], c: window.c, type: file.type }
    }, [shot, opt, dpr])
    const { c } = r; ok(name, r.off <= 6 && Math.abs(r.frame[0] / r.frame[1] - r.out[0] / r.out[1]) < 0.03, JSON.stringify({ off: r.at, frame: r.frame, out: r.out, c: c && [c.x, c.y, c.width, c.height, c.rotation, c.flipX, c.flipY] }))
  }
  const box = (p) => p.locator('#crop [aria-label=Crop]').boundingBox()
  const drag = async (p, dx, dy, from) => { const b = from ?? await box(p); const [x, y] = [b.x + b.width / 2, b.y + b.height / 2]; await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x + dx, y + dy, { steps: 8 }); await p.mouse.up() }
  for (const [id, o] of [['crop1', {}], ['cropf', {}], ['cropr', { dir: 'rtl' }], ['cropd', { theme: 'dark' }], ['cropc', {}], ['cropf', { nogl: true, reduced: true }]]) {
    const p = await open(id, { height: 900, ...o }); if (id === 'cropd') { await p.click('text=Open'); await p.waitForTimeout(900) }
    const n = `${id} ${JSON.stringify(o)} `
    await cmp(p, n + 'at first'); await p.screenshot({ path: `${D}/crop-${id}.png` })
    await drag(p, 40, 30); await cmp(p, n + 'dragged'); await drag(p, 400, 400); await cmp(p, n + 'past its edge')
    const b = await box(p); await p.mouse.move(b.x + b.width * .3, b.y + b.height * .3); for (let i = 0; i < 5; i++) await p.mouse.wheel(0, -120); await cmp(p, n + 'wheel')
    await drag(p, -50, 20); await p.click('[aria-label=Rotate]'); await cmp(p, n + 'turned'); await p.click('[aria-label=Flip]'); await cmp(p, n + 'flipped'); await p.click('[aria-label=Rotate]'); await p.click('[aria-label=Rotate]'); await p.click('[aria-label=Flip]'); await p.click('[aria-label=Rotate]'); await cmp(p, n + 'turned fast'); await p.click('[aria-label=Rotate]'); await p.click('[aria-label=Flip]')
    await p.locator('#crop [aria-label=Crop]').focus(); for (const k of ['ArrowLeft', 'Shift+ArrowUp', '+', '+', 'r', 'Shift+ArrowRight', '-']) await p.keyboard.press(k); await cmp(p, n + 'keys', { width: 200, type: 'image/jpeg' })
    // the slider, dragged
    const s = await p.locator('#crop input[type=range]').boundingBox(); await p.mouse.move(s.x + s.width * .3, s.y + s.height / 2); await p.mouse.down(); await p.mouse.move(s.x + s.width * .8, s.y + s.height / 2, { steps: 6 }); await p.mouse.up(); await cmp(p, n + 'slider')
    if (id === 'cropf') { for (const [e, dx, dy] of [['Right edge', -70, 0], ['Top edge', 0, 60]]) { await drag(p, dx, dy, await p.locator(`#crop [aria-label="${e}"]`).boundingBox()); await cmp(p, n + e) } await p.locator('#crop [aria-label="Left edge"]').focus(); await p.keyboard.press('Shift+ArrowRight'); await p.keyboard.press('Shift+ArrowRight'); await cmp(p, n + 'edge by keys'); await p.click('[aria-label=Rotate]'); await cmp(p, n + 'free, turned'); await p.screenshot({ path: `${D}/crop-${id}-2.png` }) }
    // resized; Escape in a drag
    await p.setViewportSize({ width: 420, height: 640 }); await cmp(p, n + 'small window'); const was = await p.evaluate(() => JSON.stringify(window.c)); const q = await box(p); await p.mouse.move(q.x + 60, q.y + 60); await p.mouse.down(); await p.mouse.move(q.x + 100, q.y + 90, { steps: 4 }); await p.keyboard.press('Escape'); await p.mouse.up(); await p.waitForTimeout(600); ok(n + 'Escape puts it back', was === await p.evaluate(() => JSON.stringify(window.c)) && await p.locator('#crop').count() === 1); await p.context().close()
  }
  // aspects
  let p = await open('cropa', {}); for (const a of [16 / 9, 'free', 3 / 4, 1]) { await p.evaluate((a) => window.aspect(a), a); await cmp(p, `aspect ${a}`); await drag(p, 30, -20); await p.click('[aria-label=Rotate]') } await p.context().close()
  // touch: pinch
  p = await open('crop1', { phone: true }); const cdp = await p.context().newCDPSession(p), b = await box(p); const T = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y], id) => ({ x: b.x + x, y: b.y + y, id })) })
  await T('touchStart', [[120, 120]]); await T('touchStart', [[120, 120], [160, 160]]); for (let i = 1; i < 10; i++) await T('touchMove', [[120 - i * 5, 120 - i * 5], [160 + i * 8, 160 + i * 8]]); await T('touchEnd', [[75, 75]]); await T('touchMove', [[95, 85]]); await T('touchEnd', []); await cmp(p, 'pinched'); await p.screenshot({ path: D + '/crop-pinch.png' })
  await T('touchStart', [[60, 60], [200, 200]]); for (let i = 1; i < 10; i++) await T('touchMove', [[60 + i * 6, 60 + i * 6], [200 - i * 6, 200 - i * 6]]); await T('touchEnd', []); await cmp(p, 'pinched out past the least'); await p.context().close()
}
