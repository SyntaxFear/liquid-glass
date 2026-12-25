// Flow Diagram: where steps stand, where ways run, every way to read one, and data that is not nice.
module.exports = async ({ open, ok, settle }) => {
  const S = '[role=slider]'
  const text = (p, n = 0) => p.locator(S).nth(n).getAttribute('aria-valuetext')
  const glass = (p) => p.evaluate(() => [...document.querySelectorAll('[data-glass-reading] [data-glass-host]')].filter((e) => !e.hasAttribute('data-ending-style')).map((e) => { const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2, left: r.left, right: r.right, top: r.top, bottom: r.bottom } }))
  const told = (p) => p.evaluate(() => JSON.stringify(window.told))
  // Steps by name as they are seen, and the ways' ends, all in the drawing's px.
  const drawn = (p, n = 0) => p.evaluate((n) => {
    const all = [...document.querySelectorAll('[role=slider]')][n].parentElement, o = all.getBoundingClientRect()
    const box = (e) => { const r = e.getBoundingClientRect(); return { l: r.left - o.left, r: r.right - o.left, t: r.top - o.top, b: r.bottom - o.top, x: (r.left + r.right) / 2 - o.left, y: (r.top + r.bottom) / 2 - o.top } }
    const steps = Object.fromEntries([...all.querySelectorAll('[data-step]')].map((e) => [e.textContent, box(e)]))
    const ways = [...all.querySelectorAll('path[data-way]:not([data-head])')].map((e) => { const long = e.getTotalLength(), at = (l) => { const { x, y } = e.getPointAtLength(l); return [x, y] }; return { key: e.dataset.way, d: e.getAttribute('d'), on: 'on' in e.dataset, dots: Array.from({ length: 41 }, (_, i) => at((long * i) / 40)) } })
    return { steps, ways, words: [...all.querySelectorAll('[data-word]')].map((e) => ({ ...box(e), text: e.textContent })), w: o.width, h: o.height }
  }, n)
  const bad = (p) => p.evaluate(() => /NaN|undefined|Infinity/.test([...document.querySelectorAll('.not-prose svg, .not-prose [data-step], .not-prose [data-word]')].map((e) => e.outerHTML).join('')))
  // No step on another, no word on another or on a step, no way through a step it does not belong to.
  const clear = ({ steps, ways, words }) => {
    const list = Object.entries(steps), on = (a, b, by = 0.5) => a.l < b.r - by && a.r > b.l + by && a.t < b.b - by && a.b > b.t + by
    const out = []
    list.forEach(([n, a], i) => list.forEach(([m, b], j) => j < i && on(a, b) && out.push(`${n} on ${m}`)))
    words.forEach((a, i) => { words.forEach((b, j) => j < i && on(a, b, 2) && out.push(`${a.text} on ${b.text}`)); list.forEach(([m, b]) => on(a, b, 2) && out.push(`${a.text} on step ${m}`)) })
    for (const { dots, key } of ways) for (const [name, b] of list) if (dots.some(([x, y]) => x > b.l + 1 && x < b.r - 1 && y > b.t + 1 && y < b.b - 1)) out.push(`way ${key} through ${name}`)
    return out.slice(0, 4).join('; ')
  }
  const near = (a, b, by = 1.5) => Math.abs(a - b) <= by
  const D = (...l) => ({ data: l.map(([from, to, label]) => ({ from, to, label })) })

  const p = await open('flow-diagram/Driven', { nogl: true })
  const use = async (o, ms = 120) => { await p.evaluate((o) => window.use(o), o); await settle(p, ms) }
  let d = await drawn(p), s = d.steps
  ok('rows one under the other, and what follows alone stands right under', s.Order.b < s['In stock?'].t && near(s.Order.x, s['In stock?'].x) && near(s.Pack.y, s.Reorder.y) && near(s.Pack.x, s.Send.x) && near((s.Pack.x + s.Reorder.x) / 2, s.Order.x, 24), JSON.stringify(s))
  ok('nothing on anything', !clear(d), clear(d))
  const way = (from, to) => d.ways.find(({ key }) => key === JSON.stringify([from, to]))?.dots
  let w1 = way('In stock?', 'Pack'); ok('a way leaves under its step and ends right before the next', near(w1[0][0], s['In stock?'].x) && near(w1[0][1], s['In stock?'].b) && near(w1[40][0], s.Pack.x) && near(w1[40][1], s.Pack.t - 3), JSON.stringify([w1[0], w1[40]]))
  w1 = way('Reorder', 'In stock?'); ok('one that leads back goes round the side', near(w1[0][0], s.Reorder.r) && near(w1[40][0], s['In stock?'].r + 3) && w1.some(([x]) => x > s.Reorder.r + 8), JSON.stringify([w1[0], w1[40]]))
  const heads = await p.evaluate(() => [...document.querySelectorAll('#mine path[data-head]')].map((e) => e.getAttribute('d').match(/-?[\d.]+/g).map(Number)))
  ok('each has a head that points where it goes', heads.length === 5 && heads.filter(([x0, y0, x1, y1, x2, y2]) => y0 === y2 && y1 > y0).length === 4 && heads.filter(([x0, y0, x1, y1, x2]) => x0 === x2 && x1 < x0).length === 1, JSON.stringify(heads))
  const kinds = await p.evaluate(() => Object.fromEntries([...document.querySelectorAll('#mine [data-step]')].map((e) => [e.textContent, (e.querySelector('svg') ? '?' : '') + getComputedStyle(e).borderTopLeftRadius])))
  ok('round ends, and the mark of a question', kinds.Order === '20px' && kinds.Send === '20px' && kinds['In stock?'] === '?14px' && kinds.Pack === '14px' && kinds.Reorder === '14px', JSON.stringify(kinds))
  const box = await p.locator(S).boundingBox(), to = (x, y) => p.mouse.move(box.x + x, box.y + y)
  await to(s['In stock?'].x, s['In stock?'].y); await settle(p, 300)
  let g = await glass(p); ok('the mouse reads a step, and what is read out says where it leads', (await text(p)) === 'In stock?. Leads to Pack (Yes), Reorder (No)' && (await told(p)) === '["In stock?"]', `${await text(p)} ${await told(p)}`)
  ok('one lens lies round it, and no pane where nothing is described', g.length === 1 && near(g[0].x, box.x + s['In stock?'].x) && near(g[0].top, box.y + s['In stock?'].t - 6), JSON.stringify(g))
  ok('its ways are strong and the others not', (await drawn(p)).ways.filter(({ on }) => on).length === 4)
  await to(s.Pack.x, (s.Pack.b + s.Send.t) / 2); await settle(p, 300); ok('between two steps nothing is read', (await glass(p)).length === 0 && (await told(p)).endsWith('null]'))
  // Keys.
  await p.mouse.click(5, 740); await p.keyboard.press('Tab'); await settle(p, 60)
  const went = []; for (const k of ['Home', 'ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft', 'End', 'ArrowRight', 'PageDown']) { await p.keyboard.press(k); await settle(p, 25); went.push((await text(p)).split('.')[0]) }
  ok('arrows, Home, End and Page go from row to row', went.join() === 'Order,In stock?,Pack,In stock?,Order,Send,Send,Reorder', went.join())
  ok('it is upright for a screen reader too, and the focus is seen round what is seen', (await p.locator(S).getAttribute('aria-orientation')) === 'vertical' && (await p.evaluate(() => getComputedStyle(document.querySelector('#mine .isolate')).outlineStyle)) === 'solid')
  await p.keyboard.press('Escape'); await settle(p, 250); ok('Escape puts the glass away and keeps the focus', (await glass(p)).length === 0 && (await p.evaluate(() => document.activeElement?.getAttribute('role') === 'slider')))
  await p.keyboard.press('ArrowDown'); await settle(p, 60); ok('the next key brings it back', (await glass(p)).length === 1)
  // New data while it is read.
  await p.keyboard.press('Home'); await p.keyboard.press('ArrowRight'); await settle(p, 60)
  await use(D(['Start', 'Order'], ['Order', 'In stock?'], ['In stock?', 'Pack', 'Yes']), 900); d = await drawn(p); g = await glass(p)
  ok('others come and go: the same step is read, where it stands now', (await text(p)).startsWith('In stock?') && g.length === 1 && near(g[0].y, box.y + d.steps['In stock?'].y, 2), JSON.stringify(g))
  await use(D(['a', 'b']), 300); ok('it goes: nothing is read', (await glass(p)).length === 0)
  await use({ data: [] }, 300); ok('emptied', /Nothing here/.test(await p.evaluate(() => document.body.innerText)) && (await p.locator(S).count()) === 0)
  // Ways of every kind.
  const cases = {
    'a circle': D(['a', 'b'], ['b', 'c'], ['c', 'a']),
    'to itself': D(['a', 'a', 'Again'], ['a', 'b']),
    'there and back': D(['a', 'b', 'go'], ['b', 'a', 'back']),
    'a leap over rows': D(['a', 'b'], ['b', 'c'], ['c', 'd'], ['a', 'd', 'at once'], ['b', 'd']),
    'back from the middle of a row': D(['s', 'a'], ['s', 'b'], ['s', 'c'], ['b', 's', 'no'], ['b', 'a'], ['c', 'c']),
    'two circles at one side': D(['a', 'b'], ['b', 'c'], ['c', 'd'], ['d', 'a', 'far'], ['c', 'b', 'near']),
    'many to one and one to many': D(...['a', 'b', 'c', 'd'].flatMap((x) => [[x, 'm', `from ${x}`], ['m', `${x}2`, `to ${x}`]])),
    'all to all': D(...['a', 'b', 'c'].flatMap((x) => ['x', 'y', 'z'].map((y) => [x, y, `${x}${y}`]))),
    'one alone beside': { ...D(['a', 'b']), nodes: [{ id: 'alone' }] },
  }
  for (const orientation of ['vertical', 'horizontal'])
    for (const [name, o] of Object.entries(cases)) { await use({ ...o, orientation }, 60); d = await drawn(p); ok(`${orientation}, ${name}: nothing on anything`, !clear(d) && !(await bad(p)) && d.ways.every(({ d }) => d) && d.ways.every(({ dots }) => dots.every(([x, y]) => x > -0.5 && y > -0.5 && x < d.w + 0.5 && y < d.h + 0.5)), clear(d)) }
  await use(D(['a', 'a'])); d = await drawn(p); w1 = d.ways[0].dots; ok('one to itself leaves and comes back at two heights', w1[0][1] - w1[40][1] > 10, JSON.stringify([w1[0], w1[40]]))
  await use(D(['a', 'b', 'Yes'], ['a', 'b', 'Perhaps'], ['a', 'b'])); d = await drawn(p); ok('several between the same two are one line with all words', d.ways.length === 1 && d.words[0].text === 'Yes, Perhaps')
  await use(D(['a', 'z'], ['b', 'c'], ['c', 'z'])); d = await drawn(p); ok('a beginning stands right before what it leads to', near(d.steps.a.y, d.steps.c.y))
  for (const [name, o] of Object.entries({ 'no names': D([undefined, null, 3], ['', '__proto__', 2]), 'a node nobody names, twice': { ...D(['a', 'b']), nodes: [{ id: 'q' }, { id: 'q' }] }, 'one step': { data: [], nodes: [{ id: 'one' }] } })) { await use(o); await p.locator(S).focus(); for (const k of ['Home', 'End', 'ArrowUp']) { await p.keyboard.press(k); await settle(p, 15) } ok(`${name}: drawn, no NaN`, !(await bad(p)) && (await p.locator('#mine [data-step]').count()) > 0); await p.mouse.click(5, 740) }
  await use({ data: Array.from({ length: 1000 }, (_, i) => ({ from: `n${i}`, to: `n${i + 1}` })) }, 900); ok('a chain of a thousand', (await p.locator('#mine [data-step]').count()) === 1001 && !(await bad(p)))
  await use({ nodes: [{ id: 'Pack', label: 'Wrap it', tone: 'green', kind: 'end', icon: '★', description: 'With care' }, { id: 'In stock?', kind: 'step' }], active: 'Pack', stepLabel: 'Schritt', leadsToLabel: 'Führt zu', descriptionLabel: 'Mehr' }, 400)
  g = await glass(p); ok('words, marks and colours of yours', (await text(p)) === 'Wrap it, With care. Führt zu Send' && g.length === 2 && (await p.evaluate(() => { const e = [...document.querySelectorAll('#mine [data-step]')].find((e) => e.textContent.includes('Wrap')); return e.textContent === '★Wrap it' && getComputedStyle(e).borderTopLeftRadius === '20px' && !document.querySelector('#mine [data-step] svg') })), await text(p))
  ok('the pane stands beside the lens', g[1].left >= g[0].right || g[1].right <= g[0].left, JSON.stringify(g))
  await use({ className: 'w-[760px]', nodes: [{ id: 'Reorder', description: 'By letter' }, { id: 'Pack', description: 'With care' }], active: 'Reorder' }, 400); const sides = [await glass(p)]; await use({ className: 'w-[760px]', nodes: [{ id: 'Reorder', description: 'By letter' }, { id: 'Pack', description: 'With care' }], active: 'Pack' }, 400); sides.push(await glass(p))
  ok('and on the side where no step is', sides.every(([a, b]) => a && b) && (sides[0][0].x - sides[0][1].x) * (sides[1][0].x - sides[1][1].x) < 0 && (sides[0][1].x - sides[0][0].x) * (sides[0][0].x - sides[1][0].x) > 0, JSON.stringify(sides))
  await use({ nodes: [{ id: 'Pack', description: 'With care' }], active: 'Send' }, 300); ok('no pane where there is nothing to say', (await glass(p)).length === 1)
  await use({ nodes: [{ id: 'Pack', label: 'Wrap it', tone: 'green', kind: 'end', icon: '★', description: 'With care' }, { id: 'In stock?', kind: 'step' }], active: 'Pack', stepLabel: 'Schritt', leadsToLabel: 'Führt zu', descriptionLabel: 'Mehr' }, 200)
  const rows = await p.evaluate(() => [...document.querySelectorAll('#mine table tr')].map((r) => [...r.cells].map((c) => c.textContent).join('|')).join(' / '))
  ok('all of it as a table', rows === 'Schritt|Führt zu|Mehr / Order|In stock?| / In stock?|Wrap it (Yes), Reorder (No)| / Wrap it|Send|With care / Reorder|In stock?| / Send||', rows)
  await use({}); ok('id, data, style and class of the user arrive', await p.evaluate(() => { const e = document.querySelector('#mine'); return 'mine' in e.dataset && e.style.marginTop === '7px' && e.offsetWidth === 512 }))
  await p.done()

  const k = await open('flow-diagram/Kept', { nogl: true, height: 900 })
  ok('given by the parent, it is there at once, and in two', (await text(k, 0)).startsWith('Pack') && (await glass(k)).length === 2)
  for (const [n, want, name] of [[0, 'Pack', 'one that refuses stays'], [1, 'Order', 'one that is late comes']]) { const e = await k.locator('[data-step="0"]').nth(n).boundingBox(); await k.mouse.move(e.x + 20, e.y + 20); await settle(k, 300); ok(name, (await text(k, n)).startsWith(want), await text(k, n)) }
  await k.evaluate(() => window.keep('gone')); await settle(k, 250); ok('one that is not there is none', (await glass(k)).length === 0)
  await k.done()

  // A finger, and a drawing wider than its place.
  const f = await open('flow-diagram/Driven', { nogl: true, width: 390, touch: true })
  const long = { orientation: 'horizontal', nodes: [{ id: 'n6', description: 'The last one, with a few words about it' }], data: Array.from({ length: 6 }, (_, i) => ({ from: `n${i}`, to: `n${i + 1}` })) }
  await f.evaluate((o) => window.use(o), long); await settle(f, 200)
  const view = () => f.evaluate(() => { const e = document.querySelector('[role=slider]').parentElement.parentElement.parentElement; return { left: e.scrollLeft, wide: e.scrollWidth, room: e.clientWidth, page: document.documentElement.scrollWidth } })
  let v = await view(); ok('too long for a phone: it scrolls, the page does not', v.wide > v.room + 100 && v.page === 390, JSON.stringify(v))
  const r = await f.locator('[data-step="2"]').boundingBox(); await f.touchscreen.tap(r.x + 20, r.y + 20); await settle(f, 300); g = await glass(f)
  ok('a tap reads', (await text(f)).startsWith('n1') && near(g[0].x, r.x + r.width / 2), JSON.stringify(g))
  await f.evaluate(() => (document.querySelector('[role=slider]').parentElement.parentElement.parentElement.scrollLeft = 60)); await settle(f, 200); g = await glass(f); ok('the glass goes along with what is scrolled', near(g[0].x, r.x + r.width / 2 - 60), JSON.stringify(g))
  await f.touchscreen.tap(200, 740); await settle(f, 250); ok('a touch elsewhere puts it away', (await glass(f)).length === 0)
  await f.locator(S).focus(); await f.keyboard.press('Home'); await f.keyboard.press('End'); await settle(f, 900); g = await glass(f); v = await view()
  ok('the keys take the drawing along, and lens and pane are on the page', v.left > 100 && g.length === 2 && g.every((e) => e.left >= -1 && e.right <= 391), JSON.stringify([v, g]))
  await f.done()

  const n = await open('flow-diagram/Read', { nogl: true, width: 152 }); g = await glass(n); ok('in hardly any place the pane still has words and not letters to a line', g[1].right - g[1].left > 90, JSON.stringify(g)); await n.done()
  await Promise.all([['Long', 390, 'ltr'], ['Long', 320, 'rtl'], ['Basic', 320, 'ltr'], ['Basic', 700, 'rtl'], ['Many', 700, 'ltr']].map(async ([scene, width, dir]) => {
    const q = await open(`flow-diagram/${scene}`, { nogl: true, width, dir }); await settle(q, 300); const d = await drawn(q), page = await q.evaluate(() => document.documentElement.scrollWidth)
    // (In "Many" ways cross words now and then; what stands must not lie on what stands.)
    ok(`${scene}, ${width} px, ${dir}: nothing on anything, the page no wider`, !clear(d) && page <= width, `${clear(d)} ${page}`)
    if (scene === 'Basic' && dir === 'rtl') ok('from right to left the first answer stands at the right', d.steps.Pack.x > d.steps.Reorder.x)
    await q.done()
  }))

  // Motion: a step goes to its new place, its way with it; at once under reduced motion.
  const film = (page, o, ms) => page.evaluate(async ([o, ms]) => { const out = [], seen = () => { const e = [...document.querySelectorAll('#mine [data-step]')].find((e) => e.textContent === 'Pack'), r = e.getBoundingClientRect(), q = document.querySelector('#mine').getBoundingClientRect(), way = [...document.querySelectorAll('#mine path[data-way]')].find((e) => e.dataset.way === '["In stock?","Pack"]').getAttribute('d').match(/-?[\d.]+/g).map(Number); return [r.y - q.y, way.at(-1)] }; const from = seen(); window.use(o); const t = performance.now(); while (performance.now() - t < ms) { await new Promise((r) => requestAnimationFrame(r)); out.push(seen()) } return [from, ...out] }, [o, ms])
  const more = D(['Ask', 'Order'], ['Order', 'In stock?'], ['In stock?', 'Pack', 'Yes'], ['In stock?', 'Reorder', 'No'])
  const [a, z] = await Promise.all([open('flow-diagram/Driven', {}), open('flow-diagram/Driven', { reduced: true })])
  await settle(a, 1400); const full = await film(a, more, 1500), [[y0]] = full, end = full.at(-1)[0]
  ok('a new step before it: it goes there over many frames, never past a frame at its end first', end > y0 + 40 && full.filter(([y]) => y > y0 + 4 && y < end - 4).length > 2 && full[1][0] < y0 + (end - y0) * 0.5, `${y0} → ${end}: ${full.slice(0, 5).map(([y]) => y.toFixed(0))}`)
  ok('and the way to it ends at it in every frame', full.slice(1).every(([y, e]) => near(e, y - 3, 1)), JSON.stringify(full.find(([y, e]) => !near(e, y - 3, 1))))
  await a.evaluate((o) => window.use(o), { active: 'Pack' }); await settle(a, 900)
  const apart = await a.evaluate(async (o) => { const out = [], t = performance.now(); window.use({ ...o, active: 'Pack' }); while (performance.now() - t < 900) { await new Promise((r) => requestAnimationFrame(r)); const e = [...document.querySelectorAll('#mine [data-step]')].find((e) => e.textContent === 'Pack').getBoundingClientRect(), l = document.querySelector('[data-glass-reading] [data-glass-host]').getBoundingClientRect(); out.push(Math.max(Math.abs(e.y + e.height / 2 - l.y - l.height / 2), Math.abs(e.x + e.width / 2 - l.x - l.width / 2))) } return [Math.max(...out), out.length] }, more)
  ok('the lens goes along with its step, not a frame behind', apart[0] < 1.5, JSON.stringify(apart)); await film(a, more, 600)
  const half = await film(a, {}, 100), back = await film(a, more, 1200); ok('turned round half way it goes on from there', Math.abs(back[1][0] - half.at(-1)[0]) < (end - y0) * 0.3 && near(back.at(-1)[0], end), `${half.at(-1)[0]} → ${back[1][0]} → ${back.at(-1)[0]}`)
  const jump = await film(z, more, 200); ok('reduced motion: it is there at once', near(jump[2][0], end) , `${jump[2][0]} ${end}`)
  await a.done(); await z.done()
}
