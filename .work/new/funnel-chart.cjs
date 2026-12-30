// Funnel Chart: the bars and what is between them, every way to read a step, and data that is not nice.
module.exports = async ({ open, ok, settle }) => {
  const S = '[role=slider]'
  const text = (p, n = 0) => p.locator(S).nth(n).getAttribute('aria-valuetext')
  const glass = (p) => p.evaluate(() => [...document.querySelectorAll('[data-glass-skip] [data-glass-host]')].filter((e) => !e.hasAttribute('data-ending-style')).map((e) => { const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2, left: r.left, right: r.right, top: r.top, bottom: r.bottom } }))
  const told = (p) => p.evaluate(() => JSON.stringify(window.told))
  // How wide each bar is, in per cent of the widest, and how many pieces are between them.
  const bars = (p) => p.evaluate(() => { const w = [...document.querySelectorAll('#mine [data-mark^=bar]')].map((e) => (e.getAttribute('d') ? e.getBBox().width : 0)); return { w: w.map((v) => Math.round((v / Math.max(...w)) * 100)), loss: [...document.querySelectorAll('#mine [data-mark^=loss]')].map((e) => +!!e.getAttribute('d')).join('') } })
  const bad = (p) => p.evaluate(() => /NaN|undefined|Infinity/.test([...document.querySelectorAll('.not-prose svg, .not-prose span')].map((e) => e.outerHTML).join('')))
  const words = (p) => p.evaluate(() => [...document.querySelectorAll('#mine .isolate > div[aria-hidden]:not([data-glass-skip]) > div')].map((e) => [...e.children].map((c) => c.textContent).join('|')))

  const p = await open('funnel-chart/Driven', { nogl: true })
  const use = async (o, ms = 120) => { await p.evaluate((o) => window.use(o), o); await settle(p, ms) }
  let b = await bars(p); ok('as wide as their numbers, and a piece between two', b.w.join() === '100,50,10' && b.loss === '11', JSON.stringify(b))
  ok('names, numbers and shares', (await words(p)).join(' ') === 'Seen|1,000|100% Tried|500|50% Bought|100|10%', (await words(p)).join(' '))
  const box = await p.locator(S).boundingBox(), cx = box.x + box.width / 2, row = (i, n = 3) => box.y + (box.height * (i + 0.5)) / n
  await p.mouse.move(cx, row(1)); await settle(p, 300)
  ok('the mouse reads the row it is on', (await text(p)) === 'Tried: 500, Of the first 50%, Of the one before 50%' && (await told(p)) === '[1]', `${await text(p)} ${await told(p)}`)
  let g = await glass(p); ok('the pane lies over the row, and the values beside it', Math.abs(g[0].y - row(1)) < 1 && (g[1].top > g[0].bottom || g[1].bottom < g[0].top), JSON.stringify(g))
  ok('it does not lie on the names or the numbers', await p.evaluate(() => { const r = document.querySelector('[data-glass-skip] [data-glass-host]').getBoundingClientRect(); return [...document.querySelectorAll('#mine .isolate > div[aria-hidden]:not([data-glass-skip]) span')].every((e) => { const q = document.createRange(); q.selectNodeContents(e); const c = q.getBoundingClientRect(); return c.right < r.left || c.left > r.right }) }))
  await p.mouse.move(cx, row(2)); await settle(p, 300); g = await glass(p); ok('at the foot they stand over it where they fit', (await text(p)) === 'Bought: 100, Of the first 10%, Of the one before 20%' && g[1].bottom < g[0].top, `${await text(p)} ${JSON.stringify(g)}`)
  await p.mouse.move(cx, row(0)); await settle(p, 200); ok('of the first there is only its number', (await text(p)) === 'Seen: 1,000', await text(p))
  await p.mouse.move(cx, row(2) + 300); await settle(p, 300); ok('the pointer goes, and so does the glass', (await glass(p)).length === 0)
  await use({ height: 150 }); await p.mouse.move(cx, box.y + 75); await settle(p, 300); g = await glass(p); ok('where neither side has the room they do not go past the top', g[1].top > g[0].bottom, JSON.stringify(g)); await use({}); await p.mouse.move(cx, row(0)); await p.mouse.move(cx, row(2) + 300); await settle(p, 300)
  // Keys.
  await p.mouse.click(5, 740); await p.keyboard.press('Tab'); await settle(p, 60); ok('Tab reads where it was last', (await text(p)).startsWith('Seen') && (await glass(p)).length === 2)
  const way = []; for (const k of ['ArrowDown', 'ArrowRight', 'ArrowDown', 'ArrowUp', 'ArrowLeft', 'End', 'Home', 'PageUp', 'PageDown']) { await p.keyboard.press(k); await settle(p, 30); way.push((await text(p))[0]) }
  ok('arrows, Home, End and Page', way.join('') === 'TBBTSBSST', way.join(''))
  await p.keyboard.press('Escape'); await settle(p, 250); ok('Escape puts the glass away and keeps the focus', (await glass(p)).length === 0 && (await p.evaluate(() => document.activeElement?.getAttribute('role') === 'slider')))
  await p.keyboard.press('ArrowDown'); await settle(p, 60); ok('the next key brings it back', (await glass(p)).length === 2)
  // Data that changes while it is read.
  const d = (...v) => ({ data: v.map((value, i) => ({ label: 'abcdefgh'[i], value })) })
  await use(d(3, 2)); ok('fewer steps while it is read', /^[ab]: /.test(await text(p)), await text(p))
  await use({ data: [] }, 300); ok('emptied while it is read', (await glass(p)).length === 0 && /Nothing here/.test(await p.evaluate(() => document.body.innerText)))
  await use(d(10, null, 5, 5)); b = await bars(p); ok('a missing one is a dash, with no piece at either side', b.w.join() === '100,0,50,50' && b.loss === '001' && (await words(p))[1] === 'b|–|', `${JSON.stringify(b)} ${(await words(p)).join(' ')}`)
  await use(d(5, 10, 2)); b = await bars(p); ok('one that is larger than the first is the widest', b.w.join() === '50,100,20' && (await words(p))[1] === 'b|10|200%', `${JSON.stringify(b)} ${(await words(p)).join(' ')}`)
  ok('and it keeps to the room between names and numbers', await p.evaluate(() => { const r = document.querySelector('#mine [data-mark="bar 1"]').getBoundingClientRect(); return [...document.querySelectorAll('#mine .isolate > div[aria-hidden]:not([data-glass-skip]) span')].every((e) => { const c = e.getBoundingClientRect(); return c.right < r.left || c.left > r.right }) }))
  await use(d(100000, 0, 1)); b = await bars(p); ok('zero has no bar, and one in a hundred thousand has a thin one', b.w[1] === 0 && b.w[2] > 0 && (await words(p)).join(' ') === 'a|100,000|100% b|0|0% c|1|0.001%', `${JSON.stringify(b)} ${(await words(p)).join(' ')}`)
  await use(d(1000, 999)); ok('nearly all is not all', (await words(p))[1] === 'b|999|99.9%', (await words(p))[1])
  await use(d(null, 4, 2)); ok('with no first there are no shares of it', (await words(p)).join(' ') === 'a|– b|4 c|2', (await words(p)).join(' '))
  for (const [name, o] of Object.entries({ one: d(5), 'all zero': d(0, 0), 'under zero': d(-3, 4, -7), 'huge and tiny': d(1e300, 1e-300, 0), 'no numbers among them': d(1, 'x', Infinity, NaN, 4), 'height of nothing': { height: 0 }, 'height of no number': { height: NaN }, 'a height of ten': { height: 10 } })) { await use(o); await p.keyboard.press('Tab'); for (const k of ['Home', 'End', 'ArrowUp']) { await p.keyboard.press(k); await settle(p, 20) } ok(`${name}: drawn, no NaN`, !(await bad(p)), JSON.stringify(await words(p))) ; await p.mouse.click(5, 740) }
  await use({ data: [1, 2, 3].map((value) => ({ label: 'same', value })) }); ok('three of one name are three', (await p.locator(S).getAttribute('aria-valuemax')) === '3')
  await use({ shares: false }); ok('without the shares', (await words(p))[1] === 'Tried|500', (await words(p))[1])
  await use({ tone: 'teal', data: [{ label: 'a', value: 2 }, { label: 'b', value: 1, tone: 'red' }, { label: 'c', value: 1, color: 'rgb(1, 2, 3)' }] }); const inks = await p.evaluate(() => [...document.querySelectorAll('#mine [data-mark^=bar]')].map((e) => getComputedStyle(e).fill)); ok('a colour for all, for one, and of your own', inks.join(' ') === 'rgb(0, 143, 144) rgb(224, 50, 47) rgb(1, 2, 3)', inks.join(' '))
  await use({ format: { style: 'currency', currency: 'EUR' }, locale: 'de', ofFirstLabel: 'Vom ersten', ofPreviousLabel: 'Vom letzten' }); await p.mouse.move(cx, row(1)); await settle(p, 100); ok('words and numbers by the language', /^Tried: 500,00\s€, Vom ersten 50\s%, Vom letzten 50\s%$/.test(await text(p)), await text(p))
  await use({}); ok('id, data, style and class of the user arrive', await p.evaluate(() => { const e = document.querySelector('#mine'); return 'mine' in e.dataset && e.style.marginTop === '7px' && e.offsetWidth <= 448 }))
  ok('a table says it all', await p.evaluate(() => { const t = document.querySelector('#mine table'); return [...t.rows].map((r) => [...r.cells].map((c) => c.textContent).join('|')).join(' ') === 'Step|Value|Of the first|Of the one before Seen|1,000|100% Tried|500|50%|50% Bought|100|10%|20%'.replace('100% ', '100%| ') }), await p.evaluate(() => [...document.querySelector('#mine table').rows].map((r) => [...r.cells].map((c) => c.textContent).join('|')).join(' ')))
  await p.done()

  const k = await open('funnel-chart/Kept', { nogl: true, height: 900 })
  ok('given by the parent, it is there at once, and in two', (await text(k, 0)).startsWith('Tried') && (await glass(k)).length === 4)
  for (const [n, want, name] of [[0, 'Tried', 'one that refuses stays'], [1, 'Bought', 'one that is late comes']]) { const e = await k.locator(S).nth(n).boundingBox(); await k.mouse.move(e.x + e.width / 2, e.y + e.height - 9); await settle(k, 300); ok(name, (await text(k, n)).startsWith(want), await text(k, n)) }
  await k.evaluate(() => window.keep(99)); await settle(k, 250); ok('a step that is not there is none', (await glass(k)).length === 0)
  await k.done()

  const f = await open('funnel-chart/Basic', { nogl: true, width: 390, touch: true }), c = await f.context().newCDPSession(f), fb = await f.locator(S).boundingBox(), fx = fb.x + fb.width / 2, fy = (i) => fb.y + (fb.height * (i + 0.5)) / 3
  const touch = (type, x, y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] })
  await f.touchscreen.tap(fx, fy(1)); await settle(f, 300); g = await glass(f); ok('a tap reads, and it stays on the page', g.length === 2 && g.every((e) => e.left >= -0.5 && e.right <= 390.5), JSON.stringify(g))
  await f.touchscreen.tap(200, 740); await settle(f, 250); ok('a touch elsewhere puts it away', (await glass(f)).length === 0)
  await touch('touchStart', fx, fy(0)); await settle(f, 250); ok('a finger that rests reads', (await text(f)).startsWith('Seen') && (await glass(f)).length === 2); await touch('touchEnd')
  await f.done()

  // What is written fits, and the bars keep some room.
  for (const [scene, width, dir] of [['Long', 390, 'ltr'], ['Long', 320, 'rtl'], ['Long', 900, 'ltr'], ['Many', 700, 'ltr'], ['Basic', 320, 'ltr'], ['Basic', 700, 'rtl']]) {
    const q = await open(`funnel-chart/${scene}`, { nogl: true, width, dir }); await q.keyboard.press('Tab'); await q.keyboard.press('ArrowDown'); await settle(q, 300)
    const r = await q.evaluate(() => { const rows = [...document.querySelectorAll('.isolate > div[aria-hidden]:not([data-glass-skip]) > div')], svg = document.querySelector('[data-mark="bar 0"]').getBoundingClientRect(), pane = [...document.querySelectorAll('[data-glass-skip] [data-glass-host]')][1].getBoundingClientRect(); const tops = rows.map((e) => e.getBoundingClientRect().top)
      return { n: rows.length, cut: rows.flatMap((e) => [...e.children].slice(1)).filter((e) => e.scrollWidth > e.clientWidth).length, laid: tops.filter((t, i) => i && t - tops[i - 1] < 15.5).length, on: rows.flatMap((e) => [...e.children]).filter((e) => { const c = e.getBoundingClientRect(); return c.width && c.left < svg.right - 1 && c.right > svg.left + 1 }).length, bar: svg.width, left: pane.left, right: pane.right, page: document.documentElement.scrollWidth } })
    ok(`${scene}, ${width} px, ${dir}: numbers whole, rows apart, nothing on the bars, the page no wider`, !r.cut && !r.laid && !r.on && r.bar > 40 && r.page <= width && r.right <= width + 1 && r.left >= -1, JSON.stringify(r)); await q.done()
  }

  // Motion: the bars open from the middle, turn round half way, and do neither under reduced motion.
  const film = async (page, o, ms) => page.evaluate(async ([o, ms]) => { const out = [], e = document.querySelector('#mine [data-mark="bar 1"]'); window.use(o); const t = performance.now(); while (performance.now() - t < ms) { await new Promise((r) => requestAnimationFrame(r)); out.push(e.getAttribute('d') ? e.getBBox().width : 0) } return out }, [o, ms])
  const a = await open('funnel-chart/Driven', {}); await settle(a, 1200); const full = await film(a, d(1000, 1000, 5), 2200), to = full.at(-1)
  ok('new numbers: it goes there over many frames', full.filter((v) => v > to * 0.55 && v < to * 0.95).length > 2, `${full[0]} → ${to}, ${full.length} frames`)
  const half = await film(a, d(1000, 100, 5), 120), back = await film(a, d(1000, 1000, 5), 1500); ok('turned round half way it goes on from where it is', Math.abs(back[0] - half.at(-1)) < to / 3 && Math.abs(back.at(-1) - to) < 2, `${half.at(-1)} → ${back[0]} → ${back.at(-1)}`)
  await a.done()
  const s = await open('funnel-chart/Driven', { reduced: true }); const jump = await film(s, d(1000, 1000, 5), 400); ok('reduced motion: it is there at once', new Set(jump.slice(1).map(Math.round)).size === 1, String([...new Set(jump.slice(1).map(Math.round))])); await s.done()
}
