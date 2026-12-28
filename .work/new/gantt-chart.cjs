// Gantt Chart: where bars and arrows are, every way to read one and to move one, and plans that are not nice.
module.exports = async ({ open, ok, settle }) => {
  const S = '[role=slider]'
  const text = (p, n = 0) => p.locator(S).nth(n).getAttribute('aria-valuetext')
  const drawn = (p) => p.evaluate(() => {
    const all = document.querySelector('[role=slider]').parentElement, o = all.getBoundingClientRect(), chart = all.parentElement
    const box = (e) => { const r = e.getBoundingClientRect(); return { l: r.left - o.left, r: r.right - o.left, t: r.top - o.top, b: r.bottom - o.top, x: (r.left + r.right) / 2 - o.left, y: (r.top + r.bottom) / 2 - o.top } }
    const kids = [...all.children], names = [...kids[2].tagName === 'DIV' && kids[2].children.length ? kids[2].children : []]
    const texts = [...all.querySelectorAll('span.truncate')].map((e) => ({ ...box(e), text: e.textContent }))
    const bars = {}, done = {}
    all.querySelectorAll('[data-mark=bar],[data-mark=day]').forEach((e) => (bars[texts[+e.dataset.one].text] = box(e)))
    all.querySelectorAll('[data-mark=done]').forEach((e) => (done[texts[+e.dataset.one].text] = box(e)))
    const ways = [...all.querySelectorAll('[data-mark=way]')].map((e) => ({ from: texts[+e.dataset.one].text, to: texts[+e.dataset.to].text, on: 'on' in e.dataset, dots: (e.getAttribute('d') ?? '').match(/-?[\d.]+/g)?.map(Number) ?? [] }))
    const days = [...all.firstElementChild.querySelectorAll('bdi')].map((e) => ({ ...box(e), text: e.textContent }))
    const lens = [...document.querySelectorAll('[data-glass-reading] [data-glass-host]')].filter((e) => !e.hasAttribute('data-ending-style')).map(box)
    const red = [...all.querySelectorAll('.size-2')].map(box)[0]
    return { bars, done, ways, days, lens, red, texts, w: o.width, h: o.height, page: document.documentElement.scrollWidth, grip: all.querySelectorAll('[data-mark=grip]').length, ghost: all.querySelectorAll('svg > rect').length, bad: /NaN|undefined|Infinity/.test(chart.outerHTML), names: names.length }
  })
  const near = (a, b, by = 1.5) => Math.abs(a - b) <= by
  const told = (p) => p.evaluate(() => JSON.stringify(window.told))
  const all = (p) => p.evaluate(() => (window.all ?? []).map(({ value, start, end }) => `${value} ${start} ${end ?? ''}`).join(', '))
  const said = (p) => p.locator('[aria-live=assertive]').first().textContent()
  const T = (...l) => l.map(([value, start, end, after, more]) => ({ value, label: value, start, end, after, ...more }))

  const p = await open('gantt-chart/Driven', { nogl: true })
  const use = async (o, ms = 150) => { await p.evaluate((o) => window.use(o), o); await settle(p, ms) }
  let d = await drawn(p), b = d.bars
  const day = (b.Roof.r - b.Roof.l + 1) / 5
  ok('a bar is as long as its days, and begins where they do', near(b.Walls.l - b.Roof.l, 7 * day) && near(b.Garden.r - b.Garden.l + 1, 14 * day) && near(b.Garden.l - b.Roof.l, 2 * day), JSON.stringify(b))
  ok('a milestone is a diamond on its day', near(b['Move in'].x - b.Roof.l, 14.5 * day, 2.5) && near(b['Move in'].r - b['Move in'].l, 20, 3), JSON.stringify(b['Move in']))
  ok('what is done is that much of the bar', near(d.done.Roof.r - d.done.Roof.l, 0.6 * 5 * day, 2) && !d.done.Walls, JSON.stringify(d.done))
  ok('the red line is in the middle of the day', near(d.red.x - b.Roof.l, 3.5 * day, 2), JSON.stringify(d.red))
  const eleven = d.days.find(({ text }) => text === '19'); ok('a day stands over where it begins', eleven && near(eleven.l - 5, b.Walls.l), JSON.stringify(d.days.map(({ text }) => text)))
  ok('no name of a day on another', d.days.every((a, i) => !i || a.l >= d.days[i - 1].r + 3))
  let way = d.ways.find(({ to }) => to === 'Walls'); ok('an arrow comes out of the end and down on the beginning', d.ways.length === 2 && near(way.dots[0], b.Roof.r) && near(way.dots[1], b.Roof.y) && near(way.dots[way.dots.length - 4], b.Walls.l + 8) && near(way.dots[way.dots.length - 3], b.Walls.t - 2), JSON.stringify(way))

  // Reading.
  const box = await p.locator(S).locator('..').boundingBox(), at = (x, y) => [box.x + x, box.y + y]
  await p.mouse.move(...at(b.Walls.x, b.Walls.y)); await settle(p, 600); d = await drawn(p)
  ok('the mouse reads a task', (await text(p)) === 'Walls, Oct 19 – 23, 5 days, Done 0%, After Roof' && (await told(p)) === '["walls"]', await text(p))
  ok('one lens round the bar, its arrows lit, and the end to pull', d.lens.length === 2 && near(d.lens[0].l, b.Walls.l - 6) && near(d.lens[0].r, b.Walls.r + 6) && d.ways.every(({ on }) => on) && d.grip === 1, JSON.stringify(d.lens))
  await p.mouse.move(...at(d.texts[2].l + 5, b.Garden.y)); await settle(p, 300); ok('its name reads it too', (await text(p)).startsWith('Garden, Oct 14 – 27, 14 days, Done 0%, With Tom'), await text(p))
  await p.mouse.move(...at(b.Walls.x, 8)); await settle(p, 300); ok('over the days nothing is read', (await drawn(p)).lens.length === 0)

  // The mouse moves.
  const drag = async (q, from, by, o, up = true) => { const r = await q.locator(S).locator('..').boundingBox(); await q.mouse.move(r.x + from.x, r.y + from.y); await q.mouse.down(); for (let i = 1; i <= 6; i++) { await q.mouse.move(r.x + from.x + (by * i) / 6, r.y + from.y + (o ?? 0)); await settle(q, 12) } if (up) await q.mouse.up(); await settle(q, 60) }
  await drag(p, b.Roof, 2 * day, 0, false); d = await drawn(p)
  ok('held, it goes by days, and what waits for it goes along', near(d.bars.Roof.l - b.Roof.l, 2 * day) && near(d.bars.Walls.l - b.Walls.l, 0) && !(await all(p)) && d.ghost === 1, JSON.stringify([d.bars, d.ghost]))
  { const r = box; await p.mouse.move(r.x + b.Roof.x + 5 * day, r.y + 150); await settle(p, 60) } d = await drawn(p)
  ok('all that hangs on it goes', near(d.bars.Walls.l - b.Walls.l, 1 * day, 2) || d.bars.Walls.l > b.Walls.l, JSON.stringify(d.bars))
  ok('where it is held the days stay, and nothing leaves the page', near(d.days[0].l, (await drawn(p)).days[0].l) && d.page <= 1000 + 20, d.page)
  await p.keyboard.press('Escape'); await settle(p, 60); d = await drawn(p); ok('Escape puts it back', near(d.bars.Roof.l, b.Roof.l) && near(d.bars.Walls.l, b.Walls.l) && !(await all(p)) && (await said(p)) === 'Roof put back, Oct 12 – 16', await said(p)); await p.mouse.up(); await settle(p, 60)
  ok('and the button that is let go afterwards does nothing', !(await all(p)))
  await use({ readOnly: true }); await drag(p, b.Roof, 2 * day); ok('read only: nothing is moved', !(await all(p)) && (await p.locator(S).getAttribute('aria-describedby')) === null); await use({})
  await drag(p, b.Roof, 1 * day); ok('let go, all are told, and each that is elsewhere', (await all(p)) === 'roof 2026-10-13 2026-10-17, walls 2026-10-19 2026-10-23, garden 2026-10-14 2026-10-27, in 2026-10-26 ' && (await p.evaluate(() => window.ones.join())) === 'roof 2026-10-12 2026-10-16 > 2026-10-13 2026-10-17', await all(p))
  await p.evaluate(() => { window.ones = [] }); d = await drawn(p); await drag(p, d.bars.Roof, 3 * (d.bars.Garden.r - d.bars.Garden.l + 1) / 14)
  ok('what waits is pushed on, and what waits for that', (await all(p)) === 'roof 2026-10-16 2026-10-20, walls 2026-10-21 2026-10-25, garden 2026-10-14 2026-10-27, in 2026-10-26 ' && (await p.evaluate(() => window.ones.length)) === 2, await all(p))
  d = await drawn(p); const one = (d.bars.Garden.r - d.bars.Garden.l + 1) / 14
  await drag(p, d.bars.Walls, -4 * one); ok('it stops at the end of what it waits for', /walls 2026-10-21/.test(await all(p)), await all(p))
  await drag(p, { x: d.bars.Garden.r - 3, y: d.bars.Garden.y }, -5 * one); ok('by its end it gets shorter', /garden 2026-10-14 2026-10-22/.test(await all(p)), await all(p))
  d = await drawn(p); await drag(p, { x: d.bars.Garden.r - 3, y: d.bars.Garden.y }, -600); ok('and keeps a day', /garden 2026-10-14 2026-10-14/.test(await all(p)), await all(p))
  d = await drawn(p); await drag(p, d.bars['Move in'], one * 2); ok('a milestone goes too, and gets no end', /in 2026-10-2[78] $/.test(await all(p)), await all(p))
  d = await drawn(p); await drag(p, d.bars.Garden, 5000); d = await drawn(p); ok('thrown far away it stays on the days that show', d.bars.Garden.r <= d.w && d.page <= 1020 && !d.bad, await all(p))
  { const r = box; await p.mouse.move(r.x + d.bars.Garden.x, r.y + d.bars.Garden.y); ok('the hand says what it can do', (await p.evaluate(() => document.querySelector('[role=slider]').style.cursor)) !== '') }

  // The keys.
  const q = await open('gantt-chart/Driven', { nogl: true }), key = async (...k) => { for (const one of k) { await q.keyboard.press(one); await settle(q, 25) } }
  await key('Tab'); ok('Tab reads the first', (await text(q)).startsWith('Roof') && /Space lifts/.test(await q.evaluate(() => document.getElementById(document.querySelector('[role=slider]').getAttribute('aria-describedby')).textContent)))
  await key('ArrowDown', 'ArrowDown', 'ArrowUp'); ok('up and down go through the rows', (await text(q)).startsWith('Walls'), await text(q))
  ok('it is upright', (await q.locator(S).getAttribute('aria-orientation')) === 'vertical')
  await key(' '); ok('Space lifts', (await said(q)) === 'Walls lifted, Oct 19 – 23', await said(q))
  await key('ArrowRight', 'ArrowRight', 'ArrowUp'); ok('right moves it by a day, and up not away from it', (await text(q)).startsWith('Walls, Oct 21 – 25') && !(await all(q)), await text(q))
  await key('Shift+ArrowRight', 'Shift+ArrowRight'); ok('Shift makes it longer', (await text(q)).startsWith('Walls, Oct 21 – 27, 7 days'), await text(q))
  await key('Enter'); ok('Enter lets it go', (await all(q)) === 'roof 2026-10-12 2026-10-16, walls 2026-10-21 2026-10-27, garden 2026-10-14 2026-10-27, in 2026-10-27 ' && /Walls let go/.test(await said(q)), await all(q))
  await key(' ', 'ArrowLeft', 'ArrowLeft', 'Escape'); ok('Escape puts it back, and it is still read', (await text(q)).startsWith('Walls, Oct 21 – 27') && /put back/.test(await said(q)))
  await key(' ', 'ArrowRight', 'Tab'); ok('whoever goes away has let it go', /walls 2026-10-22 2026-10-28/.test(await all(q)), await all(q))
  await q.evaluate(() => window.use({ defaultTasks: undefined, tasks: [{ value: 'x', label: 'x', start: '2026-10-12', locked: true }, { value: 'y', label: 'y', start: '2026-10-13', after: 'x' }] })); await settle(q, 100)
  await q.locator(S).focus(); await key('Home', ' '); ok('one that is locked is not lifted', !/^x lifted/.test(await said(q)))
  await key('End', ' ', 'ArrowRight'); await q.evaluate(() => window.use({ tasks: [{ value: 'x', label: 'x', start: '2026-10-12' }] })); await settle(q, 100); d = await drawn(q)
  ok('it goes away while it is held', Object.keys(d.bars).join() === 'x' && !d.bad)
  await q.evaluate(() => window.use({ tasks: [{ value: 'x', label: 'x', start: '2026-10-12' }, { value: 'y', label: 'y', start: '2026-10-13' }] })); await settle(q, 150); await q.locator(S).focus(); await key('End'); ok('it comes back, and nobody holds it', (await text(q)).startsWith('y, Oct 13'), await text(q))
  await key(' ', 'ArrowRight'); const y2 = [{ value: 'x', label: 'x', start: '2026-10-12' }, { value: 'y', label: 'y', start: '2026-10-13' }]; for (const readOnly of [true, false]) { await q.evaluate((o) => window.use(o), { tasks: y2, readOnly }); await settle(q, 150) } ok('nothing may be moved any more: what is held is put back, and stays', (await text(q)).startsWith('y, Oct 13'), await text(q))
  await q.done()

  // A parent that says no, one that is late, one that renders all the time.
  const no = await open('gantt-chart/Refusing', { nogl: true }); let n0 = await drawn(no); await drag(no, n0.bars.Roof, 80); await settle(no, 500); ok('refused: it goes back', near((await drawn(no)).bars.Roof.l, n0.bars.Roof.l)); await no.done()
  const late = await open('gantt-chart/Late', { nogl: true }), lk = async (...k) => { for (const one of k) await late.keyboard.press(one) }
  await lk('Tab', ' ', 'ArrowRight', ' ', ' ', 'ArrowRight', ' '); const l0 = await text(late); await settle(late, 400); ok('80 ms late: two quick moves are two', l0.startsWith('Roof, Oct 14') && (await text(late)).startsWith('Roof, Oct 14') && /^roof 2026-10-14/.test(await all(late)), `${l0} ${await all(late)}`); await late.done()
  const ag = await open('gantt-chart/Again', { nogl: true }); n0 = await drawn(ag); await drag(ag, n0.bars.Garden, -1.2 * day); await settle(ag, 200); ok('tasks written in render: it is moved all the same', /garden 2026-10-13 2026-10-26/.test(await all(ag)), await all(ag)); await ag.done()

  // Plans that are not nice.
  const cases = {
    one: T(['a', '2026-10-12']),
    none: T(['a', 'soon'], ['b', '']),
    some: T(['a', '2026-10-12', '2026-10-14'], ['b', 'soon', undefined, 'a']),
    circle: T(['a', '2026-10-12', '2026-10-14', 'b'], ['b', '2026-10-15', '2026-10-16', 'a'], ['c', '2026-10-15', '2026-10-15', 'c']),
    nobody: T(['a', '2026-10-12', undefined, 'zz']),
    odd: T(['__proto__', '2026-10-12', '2026-10-13'], ['constructor', '2026-10-14', '2026-10-15', '__proto__']),
    twice: T(['a', '2026-10-12'], ['a', '2026-10-14']),
    backwards: T(['a', '2026-10-12', '2026-10-01'], ['b', '2026-10-14', undefined, 'a']),
    hours: T(['a', '2026-10-12T09:00', '2026-10-12T17:00'], ['b', '2026-10-13T08:00', '2026-10-14T12:00', 'a'], ['c', '2026-10-14T12:00', '2026-10-14T12:00']),
    centuries: T(['a', '1200-01-01', '1450-01-01'], ['b', '1900-06-01', '2400-01-01', 'a']),
    ages: T(['a', '0010-01-01'], ['b', '9989-12-31', undefined, 'a']),
    typing: T(['a', '0002-10-12'], ['b', '2026-10-12', '9999-12-31'], ['c', '2026-10-12']),
    overlaps: T(['a', '2026-10-12', '2026-10-20'], ['b', '2026-10-05', '2026-10-08', 'a'], ['c', '2026-10-15', '2026-10-25', 'a'], ['d', '2026-10-12', '2026-10-20', ['b', 'c']]),
    progress: T(['a', '2026-10-12', '2026-10-20', undefined, { progress: 1 }], ['b', '2026-10-12', '2026-10-20', undefined, { progress: 140 }], ['c', '2026-10-12', '2026-10-20', undefined, { progress: -3 }], ['d', '2026-10-12', undefined, undefined, { progress: 50 }], ['e', '2026-10-12', undefined, undefined, { progress: 'x' }]),
  }
  for (const [name, tasks] of Object.entries(cases)) {
    await use({ tasks: name === 'none' ? tasks : tasks, defaultTasks: undefined })
    const empty = await p.evaluate(() => /Nothing planned/.test(document.body.innerText))
    if (name === 'none') { ok('no day in any: nothing planned', empty && (await p.locator(S).count()) === 0); continue }
    d = await drawn(p)
    const inside = Object.values(d.bars).every((r) => r.l >= 0 && r.r <= d.w && r.r > r.l) && d.days.every((r) => r.l >= 0 && r.r <= d.w + 1)
    ok(`${name}: drawn, inside, named`, !d.bad && !empty && inside && d.days.length > 0 && d.days.length < 60, JSON.stringify([d.bars, d.days.length, d.bad]))
  }
  await use({ tasks: undefined, defaultTasks: undefined }); await use({ tasks: T(['a', '2026-10-12', '2026-10-13'], ['b', '2026-10-14', '2026-10-15', 'a'], ['c', '2026-10-16', '2026-10-17', 'b'], ['d', '2026-10-25']) }); await p.evaluate(() => { window.all = undefined }); d = await drawn(p); await drag(p, d.bars.a, (3 * (d.bars.a.r - d.bars.a.l + 1)) / 2)
  ok('a row of three is pushed on to its end', (await all(p)) === 'a 2026-10-15 2026-10-16, b 2026-10-17 2026-10-18, c 2026-10-19 2026-10-20, d 2026-10-25 ', await all(p))
  await use({ tasks: T(['a', '2026-10-12', '2026-10-16', undefined, { progress: 20 }]) }); d = await drawn(p); await p.mouse.move(...at(d.bars.a.x, d.bars.a.y)); await settle(p, 200)
  const grip = await p.evaluate(() => { const g = document.querySelector('[data-mark=grip]').getBoundingClientRect(), b = document.querySelector('[data-mark=bar]').getBoundingClientRect(); return b.right - g.right }); ok('the grip is at the end of its bar', grip > 2 && grip < 10, grip)
  await use({ tasks: T(['a', '2026-10-12', '2026-10-16', undefined, { progress: 80 }]) }); d = await drawn(p); ok('more is done, though nothing moves', near(d.done.a.r - d.done.a.l, 0.8 * (d.bars.a.r - d.bars.a.l), 2), JSON.stringify(d.done))
  await use({ tasks: cases.hours, defaultTasks: undefined }); d = await drawn(p); await p.mouse.move(...at(d.bars.a.x, d.bars.a.y)); await settle(p, 100); ok('hours are said', /9:00.*5:00/.test(await text(p)), await text(p))
  await use({ tasks: cases.progress }); d = await drawn(p); ok('more than all is all, and less than nothing is nothing', near(d.done.b.r, d.bars.b.r) && !d.done.c && !d.done.e)
  await use({ tasks: [] }, 300); ok('emptied', (await p.locator(S).count()) === 0 && (await p.evaluate(() => /Nothing planned/.test(document.body.innerText))))
  await use({ tasks: cases.one, 'data-x': 'y' }); ok('filled again, and what is yours arrives', (await p.evaluate(() => { const e = document.getElementById('mine'); return e.dataset.x + e.style.marginTop + 'mine' in e.dataset || e.style.marginTop })) === '7px')
  const sheet = async () => p.evaluate(() => [...document.querySelectorAll('#mine table tr')].map((r) => [...r.children].map((c) => c.textContent).join('|')))
  await use({ tasks: T(['a', '2026-10-12', '2026-10-14', undefined, { progress: 50 }], ['b', '2026-10-15', undefined, 'a', { description: 'Hello' }]) }); let t = await sheet(); ok('a table for who does not see it', t[0] === 'Task|Start|End|Done|After|Description' && t[1] === 'a|Oct 12, 2026|Oct 14, 2026|50%||' && t[2] === 'b|Oct 15, 2026|Oct 15, 2026|0%|a|Hello', t.join(' / '))
  await use({ labels: { after: 'Nach', done: 'Fertig' }, locale: 'de', active: 'b', tasks: T(['a', '2026-10-12', '2026-10-14', undefined, { progress: 50 }], ['b', '2026-10-15', undefined, 'a']) }); ok('your words, your language, your task', (await text(p)) === 'b, 15. Okt., 1 Tag, Fertig 0\u00a0%, Nach a' && (await drawn(p)).lens.length === 2, await text(p))
  await use({ active: 'gone' }, 300); ok('a task that is not there: no glass', (await drawn(p)).lens.length === 0)
  await p.done()

  // Fingers.
  const f = await open('gantt-chart/Driven', { nogl: true, width: 390, touch: true }); d = await drawn(f)
  ok('on a phone each name stands over its bar', d.texts.every((n) => n.b <= d.bars[n.text].t + 1) && d.page <= 390 && Object.values(d.bars).every((r) => r.r <= d.w), JSON.stringify(d.texts))
  const fb = await f.locator(S).locator('..').boundingBox()
  await f.touchscreen.tap(fb.x + d.bars.Walls.x, fb.y + d.bars.Walls.y); await settle(f, 400); ok('a tap reads and stays', (await text(f)).startsWith('Walls') && (await drawn(f)).lens.length === 2 && !(await all(f)))
  const cdp = await f.context().newCDPSession(f), touch = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' || type === 'touchCancel' ? [] : [{ x: fb.x + x, y: fb.y + y }] })
  const fd = (d.bars.Garden.r - d.bars.Garden.l + 1) / 14
  await touch('touchStart', d.bars.Garden.x, d.bars.Garden.y); await settle(f, 280); for (let i = 1; i <= 6; i++) { await touch('touchMove', d.bars.Garden.x - (3 * fd * i) / 6, d.bars.Garden.y + i); await settle(f, 16) } await touch('touchEnd'); await settle(f, 200)
  ok('a finger that rests takes it along', /garden 2026-10-1[01] 2026-10-2[34]/.test(await all(f)), await all(f))
  await f.evaluate(() => { window.all = undefined }); d = await drawn(f); await touch('touchStart', d.bars.Garden.x, d.bars.Garden.y); await settle(f, 20); for (let i = 1; i <= 6; i++) { await touch('touchMove', d.bars.Garden.x - 10 * i, d.bars.Garden.y); await settle(f, 16) } await touch('touchEnd'); await settle(f, 300); ok('one that does not rest takes nothing', !(await all(f)))
  await touch('touchStart', d.bars.Garden.x, d.bars.Garden.y); await settle(f, 280); await touch('touchMove', d.bars.Garden.x + 40, d.bars.Garden.y); await settle(f, 30); await touch('touchCancel'); await settle(f, 200); ok('taken from it by the browser: put back', !(await all(f)))
  await f.done()

  // Past the days that show: held there, there are more of them.
  const pair = T(['roof', '2026-10-12', '2026-10-16'], ['walls', '2026-10-19', '2026-10-23', 'roof'])
  for (const [name, o] of [['by hand', {}], ['right to left', { dir: 'rtl' }], ['with a finger', { width: 390, touch: true }], ['reduced motion', { reduced: true }]]) {
    const g = await open('gantt-chart/Driven', { nogl: true, ...o }), s = o.dir ? -1 : 1
    await g.evaluate((tasks) => window.use({ defaultTasks: undefined, tasks, onTasksChange: (all) => (window.all = all) }), pair); await settle(g, 200)
    const gb = await g.locator(S).locator('..').boundingBox(), old = await drawn(g), gc = o.touch && (await g.context().newCDPSession(g))
    const go = async (type, x, y) => (gc ? gc.send('Input.dispatchTouchEvent', { type: { down: 'touchStart', move: 'touchMove', up: 'touchEnd' }[type], touchPoints: type === 'up' ? [] : [{ x: gb.x + x, y: gb.y + y }] }) : type === 'move' ? g.mouse.move(gb.x + x, gb.y + y) : g.mouse[type]())
    const hold = async (bar, to, ms) => { if (!gc) await go('move', bar.x, bar.y); await go('down', bar.x, bar.y); await settle(g, 280); for (let i = 1; i <= 5; i++) { await go('move', bar.x + ((to - bar.x) * i) / 5, bar.y); await settle(g, 16) } await settle(g, ms) }
    const ahead = s > 0 ? old.w + (gc ? 5 : 40) : -40, back = s > 0 ? (gc ? -5 : old.texts[0].l + 2) : old.w - 2
    await hold(old.bars.walls, ahead, 2200); let e = await drawn(g)
    const gone = Number((await text(g)).match(/Oct (\d+)|(?:Nov) (\d+)/)?.[1] ?? 40)
    ok(`${name}: held past the end it goes on, at the edge`, (gone > 26 || /Nov/.test(await text(g))) && (s > 0 ? e.bars.walls.r > old.w - 24 && e.bars.walls.r <= old.w : e.bars.walls.l < 24 && e.bars.walls.l >= 0) && !e.bad, `${await text(g)} ${JSON.stringify(e.bars)}`)
    await go('move', old.w / 2, old.bars.walls.y); await settle(g, 200); const still = JSON.stringify((await drawn(g)).days.map(({ text }) => text)); await settle(g, 500); e = await drawn(g)
    ok(`${name}: back inside it is under the hand, and the days stand still`, e.bars.walls.l - 12 <= old.w / 2 && e.bars.walls.r + 12 >= old.w / 2 && JSON.stringify(e.days.map(({ text }) => text)) === still, JSON.stringify([e.bars.walls, old.w / 2]))
    if (!gc) { await g.keyboard.press('Escape'); await settle(g, 300); e = await drawn(g); ok(`${name}: Escape puts all back, and the days`, near(e.bars.walls.l, old.bars.walls.l) && e.days.map(({ text }) => text).join() === old.days.map(({ text }) => text).join() && !(await all(g))) }
    await go('up'); await settle(g, 200); await g.evaluate((tasks) => window.use({ defaultTasks: undefined, tasks: tasks.map((t) => ({ ...t })), onTasksChange: (all) => (window.all = all) }), pair); await settle(g, 300)
    await hold(old.bars.roof, back, 2200); await go('up'); await settle(g, 200); ok(`${name}: and to the other side`, /roof 2026-(09|10-0[1-4])/.test(await all(g)), await all(g))
    if (name === 'by hand') {
      await settle(g, 900)
      const days = async () => (await drawn(g)).days.map(({ text }) => text).join(), was = await days()
      await g.evaluate(() => { window.all = undefined }); await hold(old.bars.walls, back, 900); ok('stopped by what it waits for: no more days', (await days()) === was, `${await days()} / ${was}`); await go('up'); await settle(g, 200)
      await hold({ x: old.bars.walls.r - 3, y: old.bars.walls.y }, ahead, 1200); await go('up'); await settle(g, 200); ok('its end goes on too', /walls 2026-10-19 2026-(10-(2[89]|3)|11)/.test(await all(g)), await all(g))
    }
    await g.done()
  }
  const lines = await open('gantt-chart/Driven', { nogl: true, width: 390 }); await lines.evaluate(() => window.use({ now: '2026-10-11', tasks: [{ value: 'a', label: 'Thinning the leaves of all', start: '2026-10-08', end: '2026-10-20' }, { value: 'b', label: 'b', start: '2026-10-19' }], defaultTasks: undefined })); await settle(lines, 200)
  const cut = await lines.evaluate(() => { const all = document.querySelector('[role=slider]').parentElement; return [[...all.firstElementChild.children].filter((e) => e.offsetWidth === 1), [...all.querySelectorAll('.w-0\\.5')]].map((l) => l.map((e) => getComputedStyle(e).maskImage !== 'none')) })
  ok('no line of a day, nor the red one, through a name', cut[0][0] && !cut[0][cut[0].length - 1] && cut[1].length === 1 && cut[1][0], JSON.stringify(cut)); await lines.done()

  // Right to left, and two on a page.
  const r = await open('gantt-chart/Driven', { nogl: true, dir: 'rtl' }); d = await drawn(r); const rd = (d.bars.Roof.r - d.bars.Roof.l + 1) / 5
  way = d.ways.find(({ to }) => to === 'Walls'); ok('right to left the days run to the left', d.bars.Walls.r < d.bars.Roof.l && d.texts[0].l > d.bars.Roof.r && near(way.dots[0], d.bars.Roof.l) && near(way.dots[way.dots.length - 4], d.bars.Walls.r - 8), JSON.stringify([d.bars, way]))
  await drag(r, d.bars.Garden, 2 * rd); ok('and so does the hand', /garden 2026-10-12/.test(await all(r)), await all(r))
  await r.keyboard.press('Home'); await r.keyboard.press(' '); await r.keyboard.press('ArrowLeft'); await r.keyboard.press(' '); ok('and the keys', /roof 2026-10-13/.test(await all(r)), await all(r)); await r.done()
  const two = await open('gantt-chart/Two', { nogl: true }); await two.locator(S).nth(1).hover(); await settle(two, 300); ok('two on a page: one is read', (await drawn(two)).lens.length === 2); await two.done()
  const dia = await open('gantt-chart/Basic', { nogl: true, in: 'Dialog' }); await dia.locator(S).focus(); await dia.keyboard.press('Home'); await dia.keyboard.press(' '); await dia.keyboard.press('ArrowRight'); await dia.keyboard.press('Escape'); await settle(dia, 300)
  ok('Escape puts back what is held, and the dialog stays', (await dia.locator(S).isVisible()) && /put back/.test(await said(dia)))
  { const g = await dia.locator('[data-mark=bar]').first().boundingBox(); await dia.mouse.move(g.x + 9, g.y + 9); await dia.mouse.down(); await dia.mouse.move(g.x + 40, g.y + 9, { steps: 3 }); await dia.keyboard.press('Escape'); await settle(dia, 300); ok('also under the mouse', (await dia.locator(S).isVisible()) && /put back/.test(await said(dia))); await dia.mouse.up() } await dia.done()
  const many = await open('gantt-chart/Many', { nogl: true, width: 1000 }); await settle(many, 800); ok('one much taller than the window is drawn', (await many.evaluate(() => getComputedStyle(document.querySelector('.isolate > svg')).opacity)) === '1'); await many.done()

  // Motion: the glass, the arrow and the bar in every frame; at once with reduced motion.
  for (const reduced of [false, true]) {
    const m = await open('gantt-chart/Driven', { reduced }); await m.keyboard.press('Tab'); await m.keyboard.press(' '); await settle(m, 700)
    const film = await m.evaluate(async () => {
      const all = document.querySelector('[role=slider]').parentElement, bar = all.querySelector('[data-mark=bar][data-one="0"]'), way = all.querySelector('[data-mark=way]'), host = document.querySelector('[data-glass-reading] [data-glass-host]'), out = []
      document.activeElement.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }))
      const from = performance.now()
      while (performance.now() - from < 900) { await new Promise((r) => requestAnimationFrame(r)); const b = bar.getBoundingClientRect(), h = host.getBoundingClientRect(), o = all.getBoundingClientRect(); out.push({ l: b.left, glass: Math.max(Math.abs(b.left - 6 - h.left), Math.abs(b.right + 6 - h.right)), way: Math.abs(b.right - o.left - Number(way.getAttribute('d').match(/[\d.]+/)[0])) }) }
      return out
    })
    const places = new Set(film.map(({ l }) => Math.round(l * 2)))
    ok(reduced ? 'reduced motion: at once' : 'on its way, with its glass and its arrow in every frame', reduced ? places.size <= 2 : places.size > 3 && film.every(({ glass, way }) => glass < 2 && way < 1.5), JSON.stringify([places.size, film.length, film.find(({ glass, way }) => glass >= 2 || way >= 1.5)])); await m.done()
  }
}
