// Joystick: where it leans, what it says, and that it always comes back to the middle.
module.exports = async ({ open, ok, settle }) => {
  const at = async (p, sel = '[role=slider]') => { const b = await p.locator(sel).boundingBox(); return { x: b.x + b.width / 2, y: b.y + b.height / 2, r: b.width / 2 } }
  const said = (p) => p.evaluate(() => window.said ?? [])
  const last = async (p) => (await said(p)).at(-1)
  const clear = (p) => p.evaluate(() => { window.said = []; window.held = [] })
  const read = (p) => p.evaluate(() => { const e = document.querySelector('[role=slider]'); return { now: e.ariaValueNow, text: e.ariaValueText, keys: e.getAttribute('aria-keyshortcuts'), name: e.ariaLabel } })
  const disc = (p) => p.evaluate(() => { const [x, y] = getComputedStyle([...document.querySelectorAll('[role=slider] svg circle')].at(-1)).translate.split(' ').map(parseFloat); return [x || 0, y || 0] })

  let p = await open('joystick/Driven', { nogl: true })
  let c = await at(p), way = 48
  const { mouse, keyboard: kb } = p
  // ── Mouse
  await mouse.move(c.x + 10, c.y); await mouse.down()
  ok('taken by the disc it does not jump', !(await said(p)).length)
  ok('the focus goes to it, and no ring shows', await p.evaluate(() => document.activeElement.role === 'slider' && getComputedStyle(document.activeElement).outlineStyle === 'none'))
  await mouse.move(c.x + 10 + 24, c.y); ok('half the way out, less the dead zone', (await last(p)) === '0.44,0', await last(p))
  await mouse.move(c.x + 500, c.y); ok('never further than 1, far out of the ring', (await last(p)) === '1,0', await last(p))
  await mouse.move(c.x + 310, c.y - 300); ok('up is more, a slant is 1 long', (await last(p)) === '0.71,0.71', await last(p))
  let r = await read(p); ok('what is said of it', r.now === '100' && r.text === '71%, 71%' && r.name === 'Move', JSON.stringify(r))
  await settle(p, 300); await clear(p); await settle(p, 500)
  r = await p.evaluate(() => ({ n: window.held.length, s: window.held.reduce((a, h) => a + h.s, 0), same: window.held.every((h) => h.x === 0.71), said: window.said.length }))
  ok('under a still hand onHold goes on, in real seconds, and onValueChange is quiet', r.n > 5 && r.s > 0.3 && r.s < 0.8 && r.same && !r.said, JSON.stringify(r))
  await mouse.up(); ok('let go: 0,0, once', (await said(p)).join('|') === '0,0', (await said(p)).join('|'))
  await settle(p, 900); await clear(p); await settle(p, 200); ok('and onHold has stopped', !(await p.evaluate(() => window.held.length)))
  ok('the disc is back', (await disc(p)).join() === '0,0', (await disc(p)).join())
  await mouse.move(c.x + way, c.y + 2); await mouse.down(); ok('beside the disc it comes to the pointer', /^(1|0\.99),-0\.0/.test(await last(p)), await last(p)); await mouse.up(); await clear(p)
  await mouse.move(c.x + 5, c.y); await mouse.down(); await mouse.move(c.x + 5 + 4, c.y); ok('a hand that is not quite still is the middle', !(await said(p)).length); await mouse.up()
  await mouse.move(c.x, c.y); await mouse.down({ button: 'right' }); await mouse.move(c.x + 40, c.y); ok('the other button does nothing', !(await said(p)).length); await mouse.up({ button: 'right' })
  ok('handlers of theirs run, and id, data, style, class and ref arrive', await p.evaluate(() => { const e = document.getElementById('mine'); return window.theirs.includes('down') && 'mine' in e.dataset && e.style.marginTop === '7px' && e === window.ref && e.className.includes('self-start') }))
  // Escape in the middle, then the lifted button says nothing more
  await clear(p); await mouse.down(); await mouse.move(c.x + 48, c.y); await kb.press('Escape'); ok('Escape lets go', (await last(p)) === '0,0'); await mouse.move(c.x - 48, c.y); await mouse.up(); ok('and the hand has lost it', (await last(p)) === '0,0' && (await said(p)).length === 2, (await said(p)).join('|'))

  // ── Motion: out of its place it swings back through the middle, and turns round from where it is
  await clear(p); await mouse.move(c.x, c.y); await mouse.down(); await mouse.move(c.x + 48, c.y); await settle(p, 200); await mouse.up()
  const xs = []; for (let i = 0; i < 24; i++) { xs.push((await disc(p))[0]); await settle(p, 16) }
  ok('it swings back, a little past the middle', xs[0] > 10 && Math.min(...xs) < -1 && Math.min(...xs) > -8, xs.map(Math.round).join())
  // ── Keys
  await settle(p, 700); await clear(p); await p.getByLabel('before').focus(); await kb.press('Tab')
  ok('Tab reaches it, with its ring', await p.evaluate(() => document.activeElement.role === 'slider' && getComputedStyle(document.activeElement).outlineStyle === 'solid'))
  for (const [key, want] of [['ArrowRight', '1,0'], ['ArrowLeft', '-1,0'], ['ArrowUp', '0,1'], ['ArrowDown', '0,-1']]) { await clear(p); await kb.down(key); await kb.down(key); await kb.up(key); ok(`${key}: all the way, and back`, (await said(p)).join('|') === `${want}|0,0`, (await said(p)).join('|')) }
  await clear(p); await kb.down('ArrowUp'); await kb.down('ArrowRight'); ok('two keys: a slant', (await last(p)) === '0.71,0.71', await last(p)); await kb.up('ArrowUp'); ok('one of them up: the other goes on', (await last(p)) === '1,0'); await kb.down('ArrowLeft'); ok('two that are against each other: the middle', (await last(p)) === '0,0'); await kb.up('ArrowLeft')
  await kb.down('Shift'); ok('Shift: half the way', (await last(p)) === '0.5,0', await last(p)); await kb.up('Shift'); ok('and all of it again', (await last(p)) === '1,0'); await kb.press('Escape'); ok('Escape lets go of the keys', (await last(p)) === '0,0'); await kb.up('ArrowRight')
  await clear(p); await kb.down('Control'); await kb.press('ArrowRight'); await kb.up('Control'); ok('not with Control', !(await said(p)).length)
  await kb.down('ArrowRight'); await kb.press('Tab'); ok('Tab away: let go', (await last(p)) === '0,0' && (await p.evaluate(() => document.activeElement.ariaLabel)) === 'after', await last(p)); await kb.up('ArrowRight')
  await kb.press('Shift+Tab'); await kb.down('ArrowRight'); await p.evaluate(() => window.dispatchEvent(new Event('blur'))); ok('the window loses the focus: let go', (await last(p)) === '0,0'); await kb.up('ArrowRight')
  await kb.press('Enter'); await kb.press(' '); ok('it does not send a form', !(await p.evaluate(() => window.sent)))
  ok('and is not in it', await p.evaluate(() => ![...new FormData(document.forms[0])].length))

  // ── What it takes
  const use = (o) => p.evaluate((o) => window.use(o), o)
  const pull = async (dx, dy) => { await clear(p); await mouse.move(c.x, c.y); await mouse.down(); await mouse.move(c.x + dx, c.y + dy); const v = await last(p); await mouse.up(); return v }
  await use({ axis: 'x' }); let v = await pull(30, 200); ok('axis x: only sideways', /^0\.\d+,0$/.test(v), v)
  r = await read(p); ok('and only those keys are named, and only that half is said', r.keys === 'ArrowRight ArrowLeft' && r.text === '0%', JSON.stringify(r))
  await clear(p); await kb.press('ArrowUp'); ok('and listened to', !(await said(p)).length)
  await use({ axis: 'y' }); v = await pull(200, -30); ok('axis y: only up and down', /^0,0\.\d+$/.test(v), v)
  await use({ directions: 4 }); v = await pull(200, -80); ok('4 directions: straight', v === '1,0', v); v = await pull(-80, -200); ok('and the nearest', v === '0,1', v)
  await use({ directions: 8 }); v = await pull(200, 120); ok('8 directions: slanted', v === '0.71,-0.71', v)
  const arc = () => p.evaluate(() => getComputedStyle(document.querySelectorAll('[role=slider] svg circle')[1]).opacity)
  await use({ deadZone: 0.4 }); await clear(p); await mouse.move(c.x, c.y); await mouse.down(); await mouse.move(c.x + 16, c.y); await settle(p, 300); ok('inside the dead zone the ring takes no colour', !(await said(p)).length && (await arc()) === '0', await arc()); await mouse.move(c.x + 40, c.y); await settle(p, 300); ok('and beyond it does', (await arc()) === '1', await arc()); await mouse.up()
  await use({ deadZone: 0 }); v = await pull(2, 0); ok('no dead zone: the smallest push', v === '0.04,0', v)
  for (const d of [NaN, 5, -3]) { await p.evaluate((d) => window.use({ deadZone: d }), d); v = await pull(200, 0); ok(`a dead zone of ${d}: still 1 at the end`, v === '1,0', v) }
  await use({ locale: 'ar-EG' }); await mouse.move(c.x, c.y); await mouse.down(); await mouse.move(c.x + 200, c.y); r = await read(p); ok('digits of another script', /١٠٠/.test(r.text), r.text)
  // Told to go other ways while it is held, by a key and by the hand; and the arrows do not scroll the page under a hand
  await mouse.up(); await use({}); await clear(p); await kb.down('ArrowUp'); await use({ axis: 'x' }); await settle(p, 60); ok('axis changed under a held key: it leans anew', (await said(p)).join('|') === '0,1|0,0', (await said(p)).join('|')); await kb.up('ArrowUp'); await use({}); await settle(p, 60)
  await clear(p); await mouse.move(c.x, c.y); await mouse.down(); await mouse.move(c.x + 200, c.y - 90); await use({ directions: 4 }); await settle(p, 60); ok('directions changed under a still hand: too', (await last(p)) === '1,0', await last(p))
  await p.evaluate(() => { window.free = 0; window.addEventListener('keydown', (e) => (window.free += +!e.defaultPrevented)) }); await kb.press('ArrowDown'); ok('an arrow while the hand has it does not scroll the page, nor push', !(await p.evaluate(() => window.free)) && (await last(p)) === '1,0'); await use({}); await settle(p, 60)
  // Turned off while it is held; then taken away while it is held
  await clear(p); await use({ disabled: true }); await settle(p, 80); ok('turned off while held: let go', (await last(p)) === '0,0', await last(p)); await mouse.up()
  v = await pull(48, 0); ok('off, it hears nothing', v === undefined, v)
  await use({}); await settle(p, 50); v = await pull(200, 0); ok('and on again it works', v === '1,0', v)
  await clear(p); await mouse.move(c.x, c.y); await mouse.down(); await mouse.move(c.x + 200, c.y); await p.evaluate(() => window.gone(false)); await settle(p, 60); ok('taken away while held: it says 0,0', (await last(p)) === '0,0', await last(p))
  const n = await p.evaluate(() => window.held.length); await settle(p, 150); ok('and nothing runs on', n === (await p.evaluate(() => window.held.length))); await mouse.up()
  await p.done()

  // ── A field, a set
  p = await open('joystick/Fields', { nogl: true })
  r = await p.evaluate(() => [...document.querySelectorAll('[role=slider]')].map((e) => ({ name: [...(e.labels ?? [])].map((l) => l.textContent).join() || (e.getAttribute('aria-labelledby') ?? '').split(' ').map((i) => document.getElementById(i)?.textContent).join(), hint: (e.getAttribute('aria-describedby') ?? '').split(' ').map((i) => document.getElementById(i)?.textContent).join(), off: e.matches(':disabled') })))
  ok('named and described by its field, off by it', r[0].name === 'Crane' && r[0].hint === 'Slowly' && !r[0].off && r[1].off && r[2].name === 'In a set' && r[3].name === 'Its own' && r[3].off, JSON.stringify(r))
  c = await at(p, '#set [role=slider]'); await p.mouse.move(c.x, c.y); await p.mouse.down(); await p.mouse.move(c.x + 60, c.y); await p.evaluate(() => (document.getElementById('set').disabled = true)); await settle(p, 100)
  ok('a fieldset that goes off in the middle: let go', (await last(p)) === 'S0,0', await last(p)); await p.mouse.up(); await p.evaluate(() => ((window.said = []), (document.getElementById('set').disabled = false))); await p.mouse.move(c.x, c.y); await p.mouse.down(); await p.mouse.move(c.x + 60, c.y); ok('and taken again afterwards', (await last(p)) === 'S1,0', await last(p)); await p.mouse.up()
  await p.done()

  // ── In a dialog Escape is first for the stick
  p = await open('joystick/InDialog', { nogl: true }); c = await at(p); await p.mouse.move(c.x, c.y); await p.mouse.down(); await p.mouse.move(c.x + 50, c.y); await p.keyboard.press('Escape'); await p.mouse.up(); await settle(p, 400)
  ok('Escape while it is held keeps the dialog', !!(await p.locator('[role=dialog]').count())); await p.keyboard.press('Escape'); await settle(p, 600); ok('the next one closes it', !(await p.locator('[role=dialog]').count())); await p.done()

  // ── Two fingers, two sticks; a finger does not scroll the page; one that is called off lets go
  p = await open('joystick/Two', { nogl: true, touch: true, width: 390 }); const [a, b] = [await at(p, '[aria-label=Left]'), await at(p, '[aria-label=Right]')]; const cdp = await p.context().newCDPSession(p)
  const touch = (type, ...points) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: points.map(([x, y, id]) => ({ x, y, id })) })
  await touch('touchStart', [a.x, a.y, 1]); await touch('touchStart', [a.x, a.y, 1], [b.x, b.y, 2]); await touch('touchMove', [a.x, a.y - 60, 1], [b.x + 60, b.y, 2]); let all = (await said(p)).sort().join('|'); ok('two thumbs, two sticks', all === 'L0,1|R1,0', all)
  await touch('touchEnd', [a.x, a.y - 60, 1]); ok('one lets go, the other goes on', (await said(p)).filter((s) => s.endsWith('0,0')).join() === 'L0,0', (await said(p)).join('|')); await touch('touchCancel'); ok('called off: let go', (await last(p)) === 'R0,0', await last(p)); await p.done()
  p = await open('joystick/InPage', { nogl: true, touch: true, width: 390 }); c = await at(p); const cd = await p.context().newCDPSession(p)
  await cd.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: c.x, y: c.y }] }); for (let i = 1; i < 8; i++) await cd.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: c.x, y: c.y - i * 12 }] })
  ok('a finger pushes it and does not scroll the page', (await p.evaluate(() => scrollY)) === 0 && (await last(p)) === '0,1', await last(p)); await cd.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await p.done()

  // ── Reduced motion: at once. Right to left: right is right.
  p = await open('joystick/Driven', { nogl: true, reduced: true, dir: 'rtl', lang: 'ar' }); c = await at(p); await p.mouse.move(c.x, c.y); await p.mouse.down(); await p.mouse.move(c.x + 48, c.y); await settle(p, 40); const out = (await disc(p))[0]; ok('right to left: to the right is still right', (await last(p)) === '1,0' && Math.round(out) === 48, `${await last(p)} ${out}`); await p.mouse.up(); await settle(p, 40); ok('reduced motion: back at once', (await disc(p))[0] === 0, await disc(p)); await p.done()

  // ── StrictMode comes twice with one canvas: whichever is ready first, none stays empty (it did on one page in eight; `controls/glass/useGlassCanvas.ts`)
  let empty = 0; for (let n = 0; n < 5; n++) await Promise.all([0, 1, 2, 3].map(async () => { const p = await open('joystick/Two', { wait: 2500 }); empty += await p.evaluate(() => [...document.querySelectorAll('canvas')].filter((k) => { const d = k.getContext('2d').getImageData(0, 0, k.width, k.height).data; for (let i = 3; i < d.length; i += 4) if (d[i]) return false; return true }).length); await p.done() }))
  ok('twenty pages, and no stick is empty', empty === 0, `${empty}`)

  // ── On a card over a strong colour its marks follow the card's ink and not the page
  await Promise.all(['light', 'dark'].map(async (theme) => {
    const p = await open('joystick/OnCards', { theme, wait: 2500 })
    for (const [i, name] of ['green', 'red', 'white', 'black'].entries()) {
      const b = await p.locator('[role=slider]').nth(i).boundingBox(), shot = (await p.screenshot({ clip: { x: b.x + 10, y: b.y + b.height / 2 - 7, width: 14, height: 14 } })).toString('base64')
      const k = await p.evaluate(async (s) => { const i = new Image(); i.src = 'data:image/png;base64,' + s; await i.decode(); const c = document.createElement('canvas'); c.width = c.height = i.width; const x = c.getContext('2d'); x.drawImage(i, 0, 0); const { data } = x.getImageData(0, 0, i.width, i.width), f = (v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4), l = []; for (let q = 0; q < data.length; q += 4) l.push(0.2126 * f(data[q]) + 0.7152 * f(data[q + 1]) + 0.0722 * f(data[q + 2])); l.sort((a, b) => a - b); const mid = l[l.length >> 1]; return Math.max((l.at(-1) + 0.05) / (mid + 0.05), (mid + 0.05) / (l[0] + 0.05)) }, shot)
      ok(`${theme}: the marks on a card over ${name}`, k >= 3, k.toFixed(2))
    }
    await p.done()
  }))

  // ── With glass: the disc is where the hand is, in what is really drawn
  p = await open('joystick/Driven', { wait: 2000 }); c = await at(p)
  const blue = async () => { const shot = (await p.screenshot({ clip: { x: c.x - c.r, y: c.y - c.r, width: 2 * c.r, height: 2 * c.r } })).toString('base64'); return p.evaluate(async (s) => { const i = new Image(); i.src = 'data:image/png;base64,' + s; await i.decode(); const k = document.createElement('canvas'); k.width = i.width; k.height = i.height; const x = k.getContext('2d'); x.drawImage(i, 0, 0); const { data } = x.getImageData(0, 0, i.width, i.height); let n = 0, sx = 0, sy = 0; for (let q = 0; q < data.length; q += 4) if (data[q + 2] > 200 && data[q] < 110) { n++; sx += (q / 4) % i.width; sy += Math.floor(q / 4 / i.width) } return { n, x: n && sx / n / i.width, y: n && sy / n / i.height } }, shot) }
  ok('at rest there is no colour', (await blue()).n === 0); await p.mouse.move(c.x, c.y); await p.mouse.down(); await p.mouse.move(c.x, c.y - 200); await settle(p, 1200); r = await blue(); ok('pushed up, the ring has colour above', r.n > 200 && r.y < 0.25 && Math.abs(r.x - 0.5) < 0.05, JSON.stringify(r)); await p.mouse.up(); await settle(p, 1500); ok('and none once it is back', (await blue()).n === 0); await p.done()
}
