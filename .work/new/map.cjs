// What a map must do: under the hand, the wheel and the keys, in a page, in a dialog, and for a parent that keeps its view.
const fact = (p, key) => p.evaluate((key) => window.facts?.[key], key)
const stage = (p) => p.locator('[role=application]').first()
const boxOf = (p) => p.locator('[data-glass-map]').first().boundingBox()
const near = (a, b, by) => !!a && !!b && Math.abs(a.lat - b.lat) < by && Math.abs(a.lng - b.lng) < by && Math.abs(a.zoom - b.zoom) < 0.05
const at = { lat: 41.7, lng: 44.8, zoom: 13 }
/** Where each disc is seen: its name and its middle on the page. */
/** Every tile and where it lies. */
const laid = (p) => p.locator('[data-glass-map] img').evaluateAll((all) => all.map((img) => { const b = img.getBoundingClientRect(); return [img.src, b.x, b.y] }))
const marks = (p) => p.locator('[data-mark]').evaluateAll((all) => all.map((el) => { const b = el.getBoundingClientRect(); return { name: el.getAttribute('aria-label'), x: b.x + b.width / 2, y: b.y + b.height / 2, z: b.width } }))
/** A finger, or two, by the browser's own events: scrolling is the browser's to do, as on a phone. */
const touch = async (p) => { const cdp = await p.context().newCDPSession(p); return (type, ...points) => cdp.send('Input.dispatchTouchEvent', { type: 'touch' + type, touchPoints: points.map(([x, y], id) => ({ x, y, id })) }) }
const drag = async (p, from, to, { steps = 8, rest = 0, wait = 8 } = {}) => { await p.mouse.move(...from); await p.mouse.down(); for (let i = 1; i <= steps; i++) { await p.mouse.move(from[0] + ((to[0] - from[0]) * i) / steps, from[1] + ((to[1] - from[1]) * i) / steps); await p.waitForTimeout(wait) } if (rest) await p.waitForTimeout(rest); await p.mouse.up() }
/** Until it is still. */
const calm = async (p) => { let was = ''; await p.waitForTimeout(250); for (let i = 0; i < 40; i++) { const now = JSON.stringify([await fact(p, 'view'), await fact(p, 'told'), await marks(p)]); if (now === was) return; was = now; await p.waitForTimeout(150) } }
const cards = (p) => p.locator('[data-glass-map] [role=region]:not([inert])')

module.exports = async ({ open, ok, settle }) => {
  const quick = { nogl: true, wait: 600 }

  // ── The ground, and what stands on it ──
  let p = await open('map/Basic', quick)
  let seen = await marks(p), b = await boxOf(p)
  ok('all three places are seen at first', seen.length === 3 && seen.every((m) => m.x > b.x + 30 && m.x < b.x + b.width - 30 && m.y > b.y + 30 && m.y < b.y + b.height - 30), JSON.stringify(seen))
  let under = await p.evaluate(() => { const t = document.querySelector('[role=toolbar]').getBoundingClientRect(); return [...document.querySelectorAll('[data-mark]')].filter((el) => { const m = el.getBoundingClientRect(); return m.right > t.left && m.top < t.bottom }).length })
  ok('and none of them under the buttons', under === 0, under)
  let gaps = await p.evaluate(() => { const box = document.querySelector('[data-glass-map]').getBoundingClientRect(), all = [...document.querySelectorAll('[data-glass-map] img')].map((i) => i.getBoundingClientRect()); let bare = 0; for (let x = box.x + 1; x < box.right; x += 7) for (let y = box.y + 1; y < box.bottom; y += 7) if (!all.some((r) => r.left <= x && r.right >= x && r.top <= y && r.bottom >= y)) bare++; return bare })
  ok('the ground is laid without a gap', gaps === 0, gaps)
  ok('no more tiles are asked for than are seen', (await p.evaluate(() => new Set(window.asked).size)) <= 24, await p.evaluate(() => window.asked.length))
  ok('it has a height of its own', b.height === 320, b.height)
  await p.locator('[data-mark=old]').click(); await settle(p, 500)
  ok('a press opens the card with its words', /Old Town/.test(await cards(p).innerText()) && /20:00/.test(await cards(p).innerText()))
  ok('the disc says that it is open, and what', (await p.locator('[data-mark=old]').evaluate((el) => el.getAttribute('aria-expanded') === 'true' && !!document.getElementById(el.getAttribute('aria-controls')))))
  await calm(p)
  let clear = await p.evaluate(() => { const c = document.querySelector('[role=region]').getBoundingClientRect(), m = document.querySelector('[data-mark=old]').getBoundingClientRect(); return m.y + m.height / 2 + 39 < c.y || m.x > c.right })
  ok('the place that is read is not under its card', clear)
  await p.keyboard.press('Escape'); await settle(p, 400)
  ok('Escape closes it, and the disc has the focus', (await cards(p).count()) === 0 && (await p.evaluate(() => document.activeElement?.getAttribute('data-mark'))) === 'old')
  await p.locator('[data-mark=park]').click(); await settle(p, 300); await p.getByRole('button', { name: 'Close' }).focus(); await p.keyboard.press('Enter'); await settle(p, 400)
  ok('closed by its cross, the focus goes back to the disc', (await p.evaluate(() => document.activeElement?.getAttribute('data-mark'))) === 'park')
  await p.locator('[data-mark=park]').click(); await settle(p, 300); b = await boxOf(p)
  await p.mouse.click(b.x + 20, b.y + 20); await settle(p, 400)
  ok('a press on the ground closes it', (await cards(p).count()) === 0)
  await p.done()

  // ── By hand ──
  p = await open('map/Own', quick); b = await boxOf(p)
  const c = [b.x + b.width / 2, b.y + b.height / 2]
  let was = await marks(p)
  await drag(p, [c[0], c[1] + 40], [c[0] + 60, c[1] + 10], { rest: 150 }); await settle(p, 400)
  let now = await marks(p)
  ok('dragged and laid down, the ground goes as far as the hand', Math.abs(now[0].x - was[0].x - 60) < 5 && Math.abs(now[0].y - was[0].y + 30) < 5, `${now[0].x - was[0].x}, ${now[0].y - was[0].y}`)
  ok('a drag is told as it goes, and once at its end', (await fact(p, 'changes')) > 3 && (await fact(p, 'commits')) === 1, `${await fact(p, 'changes')}, ${await fact(p, 'commits')}`)
  was = now; await drag(p, [c[0] + 60, c[1] + 60], [c[0], c[1] + 60], { steps: 6 }); await calm(p); now = await marks(p)
  ok('thrown, it goes on and comes to rest', now[0].x - was[0].x < -90, now[0].x - was[0].x)
  await p.evaluate(() => window.map.goTo({ lat: 41.7, lng: 44.8, zoom: 13 })); await calm(p)
  ok('goTo goes there', near(await fact(p, 'commit'), at, 1e-4), JSON.stringify(await fact(p, 'commit')))
  let old = (await marks(p)).find((m) => m.name === 'Old Town')
  await drag(p, [old.x, old.y], [old.x - 50, old.y - 20], { rest: 150 }); await settle(p, 400)
  ok('dragged by a disc the map moves, and the disc is not pressed', (await cards(p).count()) === 0 && Math.abs((await marks(p)).find((m) => m.name === 'Old Town').x - old.x + 50) < 5)
  await p.evaluate(() => window.map.goTo({ lat: 41.7, lng: 44.8, zoom: 13 })); await calm(p)
  old = (await marks(p)).find((m) => m.name === 'Old Town')
  await p.mouse.move(old.x + 40, old.y + 30); await stage(p).focus(); await p.mouse.wheel(0, -300); await calm(p)
  let one = (await marks(p)).find((m) => m.name === 'Old Town'), v = await fact(p, 'view'), k = 2 ** (v.zoom - 13)
  ok('the wheel zooms, and what is under the pointer stays there', v.zoom > 13.5 && Math.abs(one.x - (old.x + 40 - 40 * k)) < 2 && Math.abs(one.y - (old.y + 30 - 30 * k)) < 2, JSON.stringify([v, one, old]))
  await p.mouse.dblclick(c[0] + 90, c[1] + 80); await calm(p)
  ok('a double press is one zoom nearer', (await fact(p, 'view')).zoom === Math.round(v.zoom) + 1, (await fact(p, 'view')).zoom)
  await p.mouse.move(c[0], c[1]); for (let i = 0; i < 12; i++) await p.mouse.wheel(0, -500); await calm(p)
  ok('it ends at its last zoom, and the button says so', (await fact(p, 'view')).zoom === 19 && (await p.getByRole('button', { name: 'Zoom in' }).getAttribute('aria-disabled')) === 'true', (await fact(p, 'view')).zoom)
  for (let i = 0; i < 30; i++) await p.mouse.wheel(0, 500); await calm(p)
  let far = await fact(p, 'view')
  ok('the world is never narrower than the map', far.zoom >= Math.log2(b.width / 256) - 0.01, far.zoom)
  await drag(p, [c[0], c[1] - 60], [c[0], c[1] + 120], { rest: 150 }); await calm(p)
  let top = await p.evaluate(() => { const box = document.querySelector('[data-glass-map]').getBoundingClientRect(); return Math.min(...[...document.querySelectorAll('[data-glass-map] img')].map((i) => i.getBoundingClientRect().top)) - box.top })
  ok('pulled past the pole it comes back', top <= 0.5, top)
  // In the middle of a drag.
  await p.evaluate(() => window.map.goTo({ lat: 41.7, lng: 44.8, zoom: 13 })); await calm(p)
  await p.mouse.move(c[0], c[1] + 60); await p.mouse.down(); await p.mouse.move(c[0] + 90, c[1] + 60, { steps: 5 }); await p.keyboard.press('Escape'); await calm(p); await p.mouse.up()
  ok('Escape in the middle of a drag takes it back', near(await fact(p, 'view'), at, 1e-4), JSON.stringify(await fact(p, 'view')))
  await p.mouse.move(c[0], c[1] + 60); await p.mouse.down(); await p.mouse.move(c[0] + 300, c[1] + 60, { steps: 5 }); await p.mouse.move(990, 750); await p.mouse.up(); await calm(p); let kept = await fact(p, 'view'); await p.mouse.move(c[0], c[1]); await settle(p, 200)
  ok('let go of outside, it does not follow the pointer after that', near(await fact(p, 'view'), kept, 1e-6))
  await p.evaluate(() => { window.before = window.facts.commits; window.map.goTo({ lat: 41.7, lng: 44.8 }) }); await calm(p)
  await p.evaluate(() => window.map.fit()); await calm(p); let all = await marks(p); b = await boxOf(p)
  ok('fit shows all places', all.length === 3 && all.every((m) => m.x > b.x && m.x < b.x + b.width && m.y > b.y && m.y < b.y + b.height), JSON.stringify(all))
  await p.done()

  // ── From the keyboard ──
  p = await open('map/Own', quick); await stage(p).focus()
  was = await marks(p); await p.keyboard.press('ArrowRight'); await calm(p); now = await marks(p)
  ok('an arrow key moves it by 96 px', Math.abs(now[0].x - was[0].x + 96) < 1, now[0].x - was[0].x)
  await p.keyboard.press('ArrowLeft'); await p.keyboard.press('ArrowLeft'); await p.keyboard.press('ArrowLeft'); await calm(p)
  ok('three quick ones are three steps', Math.abs((await marks(p)).find((m) => m.name === now[0].name).x - now[0].x - 288) < 1.5)
  await p.keyboard.press('+'); await calm(p); ok('+ zooms in', (await fact(p, 'view')).zoom === 14); await p.keyboard.press('-'); await p.keyboard.press('-'); await calm(p); ok('− twice zooms out twice', (await fact(p, 'view')).zoom === 12, (await fact(p, 'view')).zoom)
  ok('where it is now is read out', /Zoom 12/.test(await p.locator('[role=status]').last().innerText()), await p.locator('[role=status]').last().innerText())
  await p.keyboard.press('0'); await calm(p); ok('0 shows all of it', (await marks(p)).length === 3)
  await p.keyboard.press('Tab'); let first = await p.evaluate(() => document.activeElement.getAttribute('data-mark'))
  await p.keyboard.press('ArrowRight'); let second = await p.evaluate(() => document.activeElement.getAttribute('data-mark'))
  ok('the places are one stop for Tab, with arrows between them', !!first && !!second && first !== second, `${first} ${second}`)
  await p.evaluate(() => window.map.goTo({ lat: 41.7, lng: 44.72, zoom: 12 })); await calm(p); await stage(p).focus(); await p.keyboard.press('Tab'); await calm(p); b = await boxOf(p)
  let edge = await p.evaluate(() => { const r = document.activeElement.getBoundingClientRect(), g = document.querySelector('[data-glass-map]'); return { x: r.x + 22, y: r.y + 22, name: document.activeElement.getAttribute('data-mark'), scrolled: [g, ...g.querySelectorAll('*')].reduce((n, el) => n + el.scrollLeft + el.scrollTop, 0) } })
  ok('a place reached with Tab past the edge is brought in, and nothing in the map is scrolled', !!edge.name && edge.x > b.x && edge.x < b.x + b.width && edge.scrolled === 0, JSON.stringify(edge))
  await p.keyboard.press('Enter'); await settle(p, 300); ok('Enter opens the card', (await cards(p).count()) === 1)
  for (let i = 0; i < 3 && !(await p.evaluate(() => document.activeElement.getAttribute('aria-label') === 'Close')); i++) await p.keyboard.press('Tab'); await p.keyboard.press('Enter'); await settle(p, 300); ok('Tab goes on into the card, to its cross', (await cards(p).count()) === 0, await p.evaluate(() => document.activeElement.outerHTML.slice(0, 200)))
  await p.done()

  // ── In a page that scrolls ──
  p = await open('map/InPage', quick); b = await boxOf(p); let y = () => p.evaluate(() => scrollY)
  await p.mouse.move(b.x + 100, b.y + 100); await p.mouse.wheel(0, 120); await settle(p, 300)
  ok('the wheel scrolls the page past a map nobody has pressed', (await y()) > 60, await y())
  await p.evaluate(() => scrollTo(0, 0)); await settle(p, 100); was = await marks(p)
  await p.keyboard.down('Control'); await p.mouse.wheel(0, -200); await p.keyboard.up('Control'); await calm(p)
  ok('with Ctrl it zooms at once', (await y()) === 0 && Math.abs((await marks(p))[0].x - was[0].x) > 5)
  await p.mouse.click(b.x + 30, b.y + 30); await p.mouse.wheel(0, 200); await calm(p); ok('once pressed, the wheel is the map\'s', (await y()) === 0, await y())
  await p.done()
  p = await open('map/InPage', { ...quick, touch: true, width: 390 }); b = await boxOf(p); let f = await touch(p); const m = [b.x + 200, b.y + 200]
  const swipe = async (from, to, steps = 8) => { await f('Start', from); for (let i = 1; i <= steps; i++) { await f('Move', [from[0] + ((to[0] - from[0]) * i) / steps, from[1] + ((to[1] - from[1]) * i) / steps]); await p.waitForTimeout(16) } await f('End'); await settle(p, 500) }
  was = await marks(p); await swipe(m, [m[0], m[1] - 120]); y = () => p.evaluate(() => scrollY)
  ok('a finger that goes up scrolls the page', (await y()) > 60, await y())
  for (const steps of [5, 30]) { await p.evaluate(() => scrollTo(0, 0)); await settle(p, 200); const before = await marks(p), gone = []; for (let i = 0; i < 3; i++) { const at = await y(); await swipe([m[0], m[1] - at + 60], [m[0], m[1] - at - 40], steps); gone.push((await y()) - at) } const after = await marks(p), up = await y(); ok(`three swipes in a row over it all scroll the page, and the map stays (${steps} steps)`, gone.every((by) => by > 40) && before.every((mark, i) => Math.abs(mark.x - after[i].x) < 1 && Math.abs(mark.y - after[i].y - up) < 1) && (await p.evaluate(() => document.activeElement === document.body)), JSON.stringify([gone, before[0], after[0]])) }
  await p.evaluate(() => scrollTo(0, 0)); await settle(p, 200); was = await marks(p)
  await swipe(m, [m[0] - 100, m[1] - 5]); await calm(p); ok('one that goes sideways moves the map', (await marks(p))[0].x - was[0].x < -80 && (await y()) === 0, `${(await marks(p))[0].x - was[0].x}, ${await y()}`)
  await swipe(m, [m[0], m[1] - 120]); await calm(p); ok('from then on it goes any way', (await y()) === 0, await y())
  await p.done()
  p = await open('map/Own', { ...quick, touch: true, width: 390 }); f = await touch(p); b = await boxOf(p); const o = [b.x + 160, b.y + 140], zoomed = async () => (await fact(p, 'view')).zoom
  await f('Start', [o[0] - 40, o[1]], [o[0] + 40, o[1]]); for (let i = 1; i <= 8; i++) { await f('Move', [o[0] - 40 - i * 5, o[1]], [o[0] + 40 + i * 5, o[1]]); await p.waitForTimeout(16) } await f('Move', [o[0] - 80, o[1]], [o[0] + 80, o[1]]); await f('End'); await calm(p)
  ok('two fingers twice as far apart are one zoom', Math.abs((await zoomed()) - 14) < 0.1, await zoomed())
  await p.touchscreen.tap(o[0], o[1] + 60); await p.waitForTimeout(60); await p.touchscreen.tap(o[0], o[1] + 60); await calm(p); ok('two taps zoom in', (await zoomed()) === 15, await zoomed())
  await p.done()

  // ── In a dialog ──
  p = await open('map/InDialog', quick); await p.getByRole('button', { name: 'Open' }).click(); await settle(p, 900); b = await boxOf(p); was = await marks(p)
  await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await p.mouse.wheel(0, -200); await calm(p); ok('in a dialog the wheel is the map\'s at once', Math.abs((await marks(p)).find((m) => m.name === 'City Park').x - was.find((m) => m.name === 'City Park').x) > 20)
  await p.locator('[data-mark]').first().click(); await settle(p, 300); await p.keyboard.press('Escape'); await settle(p, 400)
  ok('Escape closes the card, and not the dialog', (await cards(p).count()) === 0 && (await p.locator('[role=dialog]').count()) === 1); await p.done()

  // ── A parent that keeps the view ──
  for (const [name, says] of [['Controlled', 'yes'], ['Late', 'yes, later'], ['Refusing', 'no'], ['Rounding', 'about']]) {
    p = await open(`map/${name}`, quick); b = await boxOf(p); was = await laid(p)
    await drag(p, [b.x + 60, b.y + 60], [b.x + 200, b.y + 100], { rest: 150 }); await settle(p, 900); await calm(p)
    let now = [], [value, told] = [await fact(p, 'value'), await fact(p, 'told')]
    if (name === 'Refusing') ok('a parent that says no: it goes back', !!told && near(value, at, 1e-9) && (now = await laid(p)).length > 0 && now.filter(([src, x, y]) => was.some((one) => one[0] === src && Math.hypot(one[1] - x, one[2] - y) < 2.5)).length >= was.length, JSON.stringify([value, told, was[0], now[0]].map((one) => JSON.stringify(one).slice(-90))))
    else ok(`a parent that says ${says}: it has what is shown`, !near(value, at, 1e-3) && near(value, told, name === 'Rounding' ? 0.006 : 1e-6), JSON.stringify([value, told]))
    let n = await fact(p, 'changes'); await settle(p, 500); ok(`${name}: nothing goes on by itself`, (await fact(p, 'changes')) === n)
    await p.getByRole('button', { name: 'Vienna' }).click(); await settle(p, 2600); let told2 = await fact(p, 'changes'), asked = await p.evaluate(() => window.asked.slice(-1)[0])
    let col = Math.floor(((16.37 + 180) / 360) * 2 ** 11); ok(`${name}: a new value is gone to, and is not told as a change`, asked.startsWith('11/') && Math.abs(Number(asked.split('/')[1]) - col) <= 2 && told2 === n, `${asked} ${col} ${told2} ${n}`)
    await p.done()
  }
  p = await open('map/Refuses', quick); await p.locator('[data-mark=old]').click(); await settle(p, 300); ok('a selection that is refused opens nothing', (await fact(p, 'selected')) === 'old' && (await cards(p).count()) === 0); await p.done()

  // ── Many, none, and wrong ones ──
  p = await open('map/Many', quick); let discs = await marks(p), t = discs.reduce((sum, { name }) => sum + (/places/.test(name) ? Number(name.replace(/\D/g, '')) : 1), 0)
  ok('a thousand are few discs, and none is lost', discs.length < 200 && t === 1000, `${discs.length}, ${t}`)
  let close = 0; discs.forEach((a, i) => discs.forEach((b, j) => { if (i < j && Math.hypot(a.x - b.x, a.y - b.y) < 24) close++ })); ok('no disc lies on another', close < discs.length * 0.05, close)
  let big = await p.locator('[data-mark^="+"]').first(), n = await big.getAttribute('aria-label'); await big.click({ force: true }); await calm(p); ok('a disc of several takes them apart', (await marks(p)).every((m) => m.name !== n) && (await cards(p).count()) === 0, n)
  await p.done()
  for (const nogl of [true, false]) { p = await open('map/Begun', { nogl, wait: 700 }); await calm(p); let own = await p.evaluate(() => { const c = document.querySelector('[role=region]').getBoundingClientRect(), m = document.querySelector('[data-mark=old]').getBoundingClientRect(); return [m.y + 22 + 19, c.y, m.x + 22, c.right] }); ok(`one that is chosen from the start is not under its card${nogl ? '' : ', with glass'}`, own[0] <= own[1] || own[2] > own[3], own.join())
    if (nogl) { await p.keyboard.press('Escape'); await p.locator('[aria-label="متحف"]').focus(); await p.keyboard.press('Enter'); await settle(p, 500); const clear = await p.evaluate(() => { const x = document.querySelector('[role=region] button[aria-label=Close]').getBoundingClientRect(), t = document.querySelector('[role=region] p[dir=auto]'), g = document.createRange(); g.selectNodeContents(t); return g.getBoundingClientRect().right <= x.left }); ok('a name that runs the other way is not under the cross', clear) } await p.done() }
  p = await open('map/FixedOpen', quick); b = await boxOf(p); await p.mouse.click(b.x + b.width / 2, b.y + 20); await settle(p, 400); ok('a fixed one closes its card by a press on the ground too', (await cards(p).count()) === 0); await p.done()
  p = await open('map/Late', quick); b = await boxOf(p); await p.getByRole('button', { name: 'Vienna' }).click(); await settle(p, 250); let wasTold = await fact(p, 'changes'); await p.mouse.click(b.x + b.width / 2, b.y + b.height / 2); await settle(p, 900); let halt = [await fact(p, 'value'), await fact(p, 'told')]; ok('sent somewhere by its parent and stopped by a press, it says where it is', (await fact(p, 'changes')) !== wasTold && near(halt[0], halt[1], 1e-6) && halt[0].zoom !== 11, JSON.stringify(halt)); await p.done()
  p = await open('map/Own', { ...quick, theme: 'dark' }); await p.locator('[data-mark=old]').click(); await settle(p, 600)
  const read = await p.evaluate(() => { const px = document.createElement('canvas').getContext('2d', { willReadFrequently: true }), rgba = (c) => { px.clearRect(0, 0, 1, 1); px.fillStyle = c; px.fillRect(0, 0, 1, 1); const d = px.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255] }, over = (a, b) => [0, 1, 2].map((i) => a[i] * a[3] + b[i] * (1 - a[3])), lum = (c) => { const f = (v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]) }
    const card = document.querySelector('[data-glass-map] [role=region]'), quiet = [...card.querySelectorAll('div')].find((e) => /^Open/.test(e.textContent)), bar = document.querySelector('[data-glass-map] [role=toolbar]')
    return [[card, quiet], [bar, bar.querySelector('button')]].map(([box, word]) => { const ground = over(rgba(getComputedStyle(box).backgroundColor), [255, 255, 255]), [a, b] = [lum(over(rgba(getComputedStyle(word).color), ground)), lum(ground)]; return Math.round(((Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)) * 100) / 100 }) })
  ok('dark, without WebGL2, over a white map: card and buttons are read', read.every((k) => k >= 4.5), read.join()); await p.done()
  // Places that come late, as from a server.
  for (const how of ['shown', 'hidden']) { p = await open(`map/${how === 'shown' ? 'Coming' : 'ComingHidden'}`, quick); await p.getByRole('button', { name: 'Come' }).click(); if (how === 'hidden') { await settle(p, 200); await p.getByRole('button', { name: 'Show' }).click() } await settle(p, 500); const come = await marks(p); b = await boxOf(p); ok(`places that come late are gone to (${how})`, come.length === 3 && come.every((m) => /^(Old Town|City Park|Main Station)$/.test(m.name) && m.x > b.x && m.x < b.x + b.width && m.y > b.y && m.y < b.y + b.height), JSON.stringify(come)); await p.done() }
  p = await open('map/Coming', quick); await p.getByRole('application').focus(); for (let i = 0; i < 3; i++) await p.keyboard.press('+'); await calm(p); await settle(p, 400); await p.getByRole('button', { name: 'Come' }).click(); await settle(p, 600); ok('but not when somebody has looked elsewhere before', (await marks(p)).length < 2, JSON.stringify(await marks(p))); await p.done()
  p = await open('map/Changing', quick); await p.locator('[data-mark=old]').click(); await settle(p, 300); await p.getByRole('button', { name: 'Close' }).focus(); await p.getByRole('button', { name: 'Fewer' }).evaluate((el) => el.click()); await settle(p, 500); ok('a place that goes while the focus is on its card leaves it to the map', (await p.evaluate(() => document.activeElement.getAttribute('role'))) === 'application', await p.evaluate(() => document.activeElement.outerHTML.slice(0, 80))); await p.done()
  // With the focus on a disc that is taken into another on the way.
  p = await open('map/Own', quick); await calm(p); let all0 = await p.evaluate(() => (window.map.fit(), new Promise((done) => setTimeout(() => done(window.facts.view), 1500)))); await p.evaluate(() => document.querySelector('[role=application]').focus()); await p.keyboard.press('Tab'); for (let i = 0; i < 4; i++) { await p.keyboard.press('-'); await p.waitForTimeout(180) } await calm(p); await p.keyboard.press('0'); await settle(p, 900); await calm(p); let all1 = await fact(p, 'view'); ok('with the focus on a disc it goes all the way too', near(all0, all1, 1e-4) && (await p.evaluate(() => document.activeElement.hasAttribute('data-mark'))), JSON.stringify([all0, all1]))
  await p.evaluate(() => window.map.goTo({ lat: 41.95, lng: 44.31, zoom: 9 })); await settle(p, 1200); await calm(p); ok('and where it is sent', near(await fact(p, 'view'), { lat: 41.95, lng: 44.31, zoom: 9 }, 1e-3), JSON.stringify(await fact(p, 'view'))); await p.done()
  p = await open('map/Field', { ...quick, dir: 'rtl' }); let note = p.getByRole('textbox', { name: 'Note' }); await note.click(); await p.keyboard.type('10+20-3=0'); await settle(p, 200); ok('what is typed on the card is the field\'s, a nought too', (await note.inputValue()) === '10+20-3=0', await note.inputValue())
  ok('with only a button of yours the group has the map\'s name', (await p.getByRole('toolbar').getAttribute('aria-label')) === 'Notes', await p.getByRole('toolbar').getAttribute('aria-label')); ok('right to left whose it is keeps its sign in front', await p.getByText('© The people').evaluate((el) => getComputedStyle(el).direction === 'ltr')); await p.done()
  for (const width of [320, 390]) { p = await open('map/Wide', { ...quick, width }); b = await boxOf(p); let xs = (await marks(p)).map((m) => m.x), edge = (await p.getByRole('toolbar').boundingBox()).x; ok(`${width} px: all of it has the room there is, and is whole`, xs.length === 2 && Math.min(...xs) - 14 >= b.x && Math.max(...xs) + 14 <= edge + 1 && Math.max(...xs) - Math.min(...xs) >= (edge - b.x) * 0.75, JSON.stringify([xs, b.x, edge])); await p.done() }
  p = await open('map/ManyOne', quick); discs = await marks(p); t = discs.reduce((sum, { name }) => sum + (/places/.test(name) ? Number(name.replace(/\D/g, '')) : 1), 0); ok('the one that is read stands alone beside them, and is not counted twice', t === 1000 && (await p.locator('[data-mark][aria-expanded=true]').count()) === 1, t); await p.done()
  p = await open('map/Spot', quick); ok('three in one spot are one disc', (await marks(p)).map((m) => m.name).join() === '3 places'); await p.locator('[data-mark]').click(); await settle(p, 400)
  ok('and that is a list', (await cards(p).getByRole('listitem').count()) === 3); await cards(p).getByRole('button', { name: 'Lawyer' }).click(); await settle(p, 500); ok('from which one is chosen', (await fact(p, 'selected')) === 'c' && /Third floor/.test(await cards(p).innerText())); await p.done()
  p = await open('map/Bad', quick); ok('what has no place is left out, and wrong numbers do no harm', (await marks(p)).length === 2 && (await marks(p)).every((m) => Number.isFinite(m.x)), JSON.stringify(await marks(p))); await p.done()
  p = await open('map/Empty', quick); ok('with nothing on it there is a map to move', (await stage(p).count()) === 1 && (await marks(p)).length === 0); await p.done()
  p = await open('map/Dateline', quick); let two = await marks(p); b = await boxOf(p); ok('two sides of the date line are neighbours', two.length === 2 && two[1].x > two[0].x && two.every((m) => m.x > b.x && m.x < b.x + b.width), JSON.stringify(two)); await p.done()
  p = await open('map/Changing', quick); await p.locator('[data-mark=old]').click(); await settle(p, 300); await p.getByRole('button', { name: 'Rename' }).click(); await settle(p, 200); ok('new words are on the open card', /Old Town 2/.test(await cards(p).innerText())); await p.getByRole('button', { name: 'Fewer' }).click(); await settle(p, 500); ok('a place that goes takes its card along', (await cards(p).count()) === 0 && (await marks(p)).length === 2); await p.done()

  // ── The ground that does not come, or is another ──
  p = await open('map/Failing', { ...quick, quiet: true }); await settle(p, 400); ok('a ground that does not come says so', await p.getByText('The map did not load').isVisible()); await p.getByRole('button', { name: 'Mend' }).click(); await p.getByRole('button', { name: 'Try again' }).click(); await settle(p, 700); ok('and comes at the second try', (await p.getByText('The map did not load').count()) === 0 && (await p.locator('[data-glass-map] img[data-there]').count()) > 0); await p.done()
  p = await open('map/Ground', { ...quick, quiet: true }); await p.evaluate(() => { window.had = [...document.querySelectorAll('[data-glass-map] img')] }); await p.getByRole('button', { name: 'Again' }).click(); await settle(p, 300); ok('a function made anew does not lay the ground anew', await p.evaluate(() => window.had.length > 0 && window.had.every((e) => e.isConnected) && document.querySelectorAll('[data-glass-map] img').length === window.had.length))
  await p.getByRole('button', { name: 'Other' }).click(); await settle(p, 300); let src = await p.locator('[data-glass-map] img').first().getAttribute('src').catch(() => ''); ok('an address is filled in', /^\/other\/13\/\d+\/\d+\.png$/.test(src ?? ''), src); await p.done()

  // ── Dark, right to left, small, fixed, reduced motion ──
  p = await open('map/Basic', { ...quick, theme: 'dark' }); ok('on a dark page the ground is told so', await p.evaluate(() => window.asked.every((a) => a.endsWith('dark')))); await p.evaluate(() => { window.asked = []; document.documentElement.dataset.theme = 'light' }); await settle(p, 400); ok('and is laid anew when the page turns', await p.evaluate(() => window.asked.length > 0 && window.asked.every((a) => !a.endsWith('dark')))); await p.done()
  p = await open('map/Basic', { ...quick, dir: 'rtl' }); let rtl = await marks(p); ok('right to left, the west is still on the left', rtl.find((m) => m.name === 'City Park').x < rtl.find((m) => m.name === 'Old Town').x); b = await boxOf(p); let zoom = await p.getByRole('button', { name: 'Zoom in' }).boundingBox(); ok('and the buttons stand on the other side', zoom.x < b.x + 60); await p.done()
  for (const width of [320, 390]) { p = await open('map/Long', { ...quick, width }); b = await boxOf(p); let k = await cards(p).boundingBox(); ok(`${width} px: a long card stays in the map, beside the buttons`, k.y >= b.y && k.y + k.height <= b.y + b.height && k.x + k.width <= (await p.getByRole('button', { name: 'Zoom in' }).boundingBox()).x, JSON.stringify([b, k])); ok(`${width} px: the page is no wider`, await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); await p.done() }
  p = await open('map/Small', quick); b = await boxOf(p); let k2 = await cards(p).boundingBox(); ok('in a small one the card is whole', k2.y >= b.y && k2.y + k2.height <= b.y + b.height && k2.height > 40, JSON.stringify(k2)); await p.done()
  p = await open('map/Fixed', quick); b = await boxOf(p); was = await marks(p); await drag(p, [b.x + 60, b.y + 60], [b.x + 200, b.y + 100]); await p.mouse.wheel(0, 200); await settle(p, 400); ok('fixed, no hand moves it', JSON.stringify(await marks(p)) === JSON.stringify(was) && (await stage(p).count()) === 0 && (await p.getByRole('button', { name: 'Zoom in' }).count()) === 0); await p.locator('[data-mark=old]').click(); await settle(p, 300); ok('and its places can be read', (await cards(p).count()) === 1); await p.done()
  p = await open('map/Own', { ...quick, reduced: true }); let frames = p.evaluate(() => new Promise((done) => { const all = new Set(); const end = performance.now() + 700; const look = () => { all.add(JSON.stringify(window.facts?.view)); performance.now() < end ? requestAnimationFrame(look) : done(all.size) }; look() })); await p.evaluate(() => window.map.goTo({ lat: 48.2, lng: 16.37, zoom: 11 })); ok('with reduced motion it is there at once', (await frames) <= 2, await frames); await p.done()
  p = await open('map/Own', quick); await p.evaluate(() => { window.map.goTo({ lat: 48.2, lng: 16.37, zoom: 11 }); setTimeout(() => window.mount(false), 100) }); await settle(p, 600); ok('taken away on its way, it leaves nothing behind', p.errs.length === 0, p.errs.join()); await p.done()

  // ── With glass ──
  p = await open('map/Basic', { wait: 4000 }); await p.locator('[data-mark=old]').click(); await settle(p, 4000)
  ok('the card and the buttons are of glass', (await p.locator('[data-glass-map] [data-glass-host] canvas').count()) >= 2)
  let still = await p.evaluate(() => new Promise((done) => { let n = 0; const g = HTMLImageElement.prototype.setAttribute; const m = new MutationObserver((all) => (n += all.length)); m.observe(document.querySelector('[data-glass-map]'), { subtree: true, attributes: true, childList: true }); setTimeout(() => (m.disconnect(), done(n)), 1200) }))
  ok('at rest nothing moves', still < 4, still); await p.done()
}
