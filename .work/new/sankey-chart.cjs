// Sankey Chart: bars and bands, every way to read one, and data that is not nice.
module.exports = async ({ open, ok, settle }) => {
  const S = '[role=slider]'
  const text = (p, n = 0) => p.locator(S).nth(n).getAttribute('aria-valuetext')
  const glass = (p) => p.evaluate(() => [...document.querySelectorAll('[data-glass-skip] [data-glass-host]')].filter((e) => !e.hasAttribute('data-ending-style')).map((e) => { const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2, left: r.left, right: r.right, top: r.top, bottom: r.bottom } }))
  const told = (p) => p.evaluate(() => JSON.stringify(window.told))
  // The bars by name, in the drawing's px, and how many bands are drawn.
  const drawn = (p) => p.evaluate(() => { const o = document.querySelector('#mine .isolate').getBoundingClientRect(); return { bars: Object.fromEntries([...document.querySelectorAll('#mine rect[data-mark]')].map((e) => { const r = e.getBoundingClientRect(); return [e.dataset.mark.slice(4), { x: Math.round(r.x - o.x), y: r.y - o.y, h: r.height }] })), bands: [...document.querySelectorAll('#mine path[data-mark^=band]')].filter((e) => e.getAttribute('d')).length } })
  const bad = (p) => p.evaluate(() => /NaN|undefined|Infinity/.test([...document.querySelectorAll('.not-prose svg, .not-prose span')].map((e) => e.outerHTML).join('')))
  const names = (p) => p.evaluate(() => [...document.querySelectorAll('#mine .isolate > div[aria-hidden]:not([data-glass-skip]) > span')].map((e) => [...e.children].map((c) => c.textContent).join(' ')))
  const near = (a, b, by = 1.5) => Math.abs(a - b) <= by

  const p = await open('sankey-chart/Driven', { nogl: true })
  const use = async (o, ms = 120) => { await p.evaluate((o) => window.use(o), o); await settle(p, ms) }
  let d = await drawn(p), b = d.bars
  ok('three columns, and bars as tall as their amounts', b.a.x === 0 && b.b.x === 0 && b.mid.x > 200 && b.x.x === b.y.x && b.x.x > 480 && near(b.a.h / b.mid.h, 0.6, 0.01) && near(b.y.h / b.mid.h, 0.2, 0.01) && d.bands === 4, JSON.stringify(d))
  ok('names and amounts', (await names(p)).join() === 'a 60,mid 100,b 40,x 70,y 20', (await names(p)).join())
  const box = await p.locator('#mine .isolate').boundingBox(), to = (x, y) => p.mouse.move(box.x + x, box.y + y)
  await to(b.mid.x + 6, b.mid.y + 30); await settle(p, 300)
  let g = await glass(p); ok('the mouse reads a bar: both sides where they differ', (await text(p)) === 'mid: In 100, Out 90' && (await told(p)) === '["mid"]' && near(g[0].y, box.y + b.mid.y + b.mid.h / 2) && near(g[0].x, box.x + b.mid.x + 6), `${await text(p)} ${await told(p)} ${JSON.stringify(g)}`)
  ok('and beside it stand the amounts, not on it', g[1].left >= g[0].right || g[1].right <= g[0].left, JSON.stringify(g))
  ok('the bands that belong to it grow stronger', await p.evaluate(() => [...document.querySelectorAll('#mine path[data-mark]')].every((e) => e.getAttribute('fill-opacity') === '0.45')))
  await to((b.mid.x + b.x.x) / 2, b.x.y + b.x.h / 2); await settle(p, 300); ok('a band, and its share', (await text(p)) === 'From mid, To x: 70, Share 78%', await text(p))
  ok('its own band alone is stronger', (await p.evaluate(() => [...document.querySelectorAll('#mine path[data-mark]')].filter((e) => e.getAttribute('fill-opacity') === '0.45').length)) === 1)
  await to(b.x.x + 6, b.x.y + b.x.h / 2); await settle(p, 200); ok('one at the end has one amount', (await text(p)) === 'x: 70', await text(p))
  await to((b.a.x + b.mid.x) / 2, b.a.y + b.a.h / 2); await settle(p, 200); ok('the only one that leaves has no share', (await text(p)) === 'From a, To mid: 60', await text(p))
  await to(200, 700); await settle(p, 300); ok('the pointer goes, and so does the glass', (await glass(p)).length === 0 && (await told(p)).endsWith('null]'))
  // Keys.
  await p.mouse.click(5, 740); await p.keyboard.press('Tab'); await settle(p, 60)
  const way = [await text(p)]; for (const k of ['Home', 'ArrowRight', 'ArrowDown', 'ArrowUp', 'ArrowUp', 'ArrowUp', 'ArrowLeft', 'End', 'PageUp', 'PageDown']) { await p.keyboard.press(k); await settle(p, 25); way.push((await text(p)).split(':')[0].replace('From ', '').replace(', To ', '>')) }
  ok('arrows, Home, End and Page, a bar and then what leaves it', way.slice(1).join() === 'a,a>mid,a,a>mid,b,b>mid,b,y,y,x' , way.join(' | '))
  await p.keyboard.press('Escape'); await settle(p, 250); ok('Escape puts the glass away and keeps the focus', (await glass(p)).length === 0 && (await p.evaluate(() => document.activeElement?.getAttribute('role') === 'slider')))
  await p.keyboard.press('ArrowDown'); await settle(p, 60); ok('the next key brings it back', (await glass(p)).length === 2)
  await p.keyboard.press('Home'); for (let i = 0; i < 4; i++) await p.keyboard.press('ArrowRight'); await settle(p, 60)
  // The pane stands level with its lens, whichever way it is read, and the name it says again is not there twice.
  const far = []; await p.keyboard.press('Home'); for (let i = 0; i < 9; i++) { await settle(p, 60); const [a, b] = await glass(p); if (a.y < b.top || a.y > b.bottom) far.push(await text(p)); await p.keyboard.press('ArrowRight') }
  ok('the pane is level with its lens everywhere', !far.length, far.join())
  await p.keyboard.press('End'); await settle(p, 300); const gone = () => p.evaluate(() => [...document.querySelectorAll('#mine .isolate > div[aria-hidden]:not([data-glass-skip]) > span')].filter((e) => getComputedStyle(e).opacity === '0').map((e) => e.firstChild.textContent).join())
  ok('the name of what is read makes room', (await gone()) === 'y', await gone()); await p.keyboard.press('Escape'); await settle(p, 300); ok('and is there again', (await gone()) === '')
  await p.keyboard.press('Home'); for (let i = 0; i < 4; i++) await p.keyboard.press('ArrowRight'); await settle(p, 60)
  // Data that changes while it is read: what is read stays the same thing.
  const at = await text(p); const D = (...l) => ({ data: l.map(([from, to, value]) => ({ from, to, value })) })
  await use(D(['new', 'mid', 10], ['a', 'mid', 60], ['b', 'mid', 40], ['mid', 'x', 70], ['mid', 'y', 20])); ok('another comes before it: the same is read', at.startsWith('mid') && (await text(p)).startsWith('mid: In 110') && (await glass(p)).length === 2, `${at} → ${await text(p)}`)
  await use(D(['a', 'x', 3]), 300); ok('it goes: nothing is read', (await glass(p)).length === 0)
  await use({ data: [] }, 300); ok('emptied', /Nothing here/.test(await p.evaluate(() => document.body.innerText)) && (await p.locator(S).count()) === 0)
  await use(D(['a', 'b', 5], ['b', 'c', 4], ['c', 'a', 3])); d = await drawn(p); ok('a circle: what leads back is not drawn, and is in the table', d.bands === 2 && d.bars.a.x < d.bars.b.x && d.bars.b.x < d.bars.c.x && (await p.locator('#mine tbody tr').count()) === 3, JSON.stringify(d))
  await use(D(['a', 'a', 5], ['a', 'b', 2])); ok('to itself: the same', (await drawn(p)).bands === 1)
  await use(D(['a', 'b', 5], ['a', 'b', 3])); d = await drawn(p); ok('two between the same two are two', d.bands === 2 && near(d.bars.a.h, d.bars.b.h), JSON.stringify(d))
  await use(D(['a', 'b', 9], ['b', 'c', 9], ['a', 'c', 1])); d = await drawn(p); ok('one that leaps over a column goes round what stands there', d.bands === 3 && await p.evaluate(() => { const bar = document.querySelector('#mine [data-mark="bar b"]').getBoundingClientRect(), path = [...document.querySelectorAll('#mine path[data-mark]')][2], o = path.ownerSVGElement.getBoundingClientRect(); const pt = path.ownerSVGElement.createSVGPoint(); pt.x = bar.x + 6 - o.x; for (pt.y = bar.y - o.y; pt.y < bar.bottom - o.y; pt.y++) if (path.isPointInFill(pt)) return false; return true }), JSON.stringify(d))
  await use(D(['a', 'b', 9], ['b', 'c', 9], ['b', 'd', 3], ['c', 'e', 9])); d = await drawn(p); ok('what leads nowhere stands at the end', d.bars.d.x === d.bars.e.x && d.bars.c.x < d.bars.d.x, JSON.stringify(d.bars))
  await use(D(['a', 'b', 100000], ['a', 'c', 1], ['a', 'd', 0], ['a', 'e', null])); d = await drawn(p); ok('one in a hundred thousand is there, zero and none are not', d.bands === 2 && d.bars.c.h >= 0.99 && d.bars.d.h === 0, JSON.stringify(d))
  ok('no amount where none is known', (await names(p)).join().includes('e ,') || (await names(p)).at(-1).trim() === 'e', (await names(p)).join())
  const rows = await p.evaluate(() => [...document.querySelectorAll('#mine tbody tr')].map((r) => [...r.cells].map((c) => c.textContent).join('|')).join(' '))
  ok('what is not known is empty in the table, and nearly all is not all', /^a\|b\|100,000\|(100|99\.9+)% a\|c\|1\|0\.001% a\|d\|0\| a\|e\|\|$/.test(rows), rows)
  for (const [name, o] of Object.entries({ one: D(['a', 'b', 5]), 'under zero': D(['a', 'b', -5], ['a', 'c', 3]), 'huge and tiny': D(['a', 'b', 1e300], ['b', 'c', 1e-300]), 'no numbers among them': D(['a', 'b', 'x'], ['a', 'b', Infinity], ['a', 'c', 4]), 'no names': D([undefined, null, 3], ['', '__proto__', 2]), 'height of nothing': { height: 0 }, 'height of no number': { height: NaN }, 'a height of ten': { height: 10 } })) { await use(o); await p.locator(S).focus(); for (const k of ['Home', 'End', 'ArrowUp']) { await p.keyboard.press(k); await settle(p, 15) } ok(`${name}: drawn, no NaN`, !(await bad(p)), JSON.stringify(await drawn(p))); await p.mouse.click(5, 740) }
  await use({ data: Array.from({ length: 4000 }, (_, i) => ({ from: `n${i}`, to: `n${i + 1}`, value: 1 })) }, 600); ok('a chain of four thousand', (await drawn(p)).bands === 4000)
  await use({ nodes: [{ id: 'b', label: 'Second', tone: 'red' }, { id: 'a', color: 'rgb(1, 2, 3)' }], tone: 'teal' }); const ink = await p.evaluate(() => Object.fromEntries([...document.querySelectorAll('#mine [data-mark]')].map((e) => [e.dataset.mark, getComputedStyle(e).fill])))
  ok('colours: of all, of one, and a band has that of what it comes from', ink['bar a'] === 'rgb(1, 2, 3)' && ink['band 1 ["a","mid"]'] === 'rgb(1, 2, 3)' && ink['bar b'] === 'rgb(224, 50, 47)' && ink['bar mid'] === 'rgb(0, 143, 144)', JSON.stringify(ink))
  d = await drawn(p); ok('its order is that of `nodes`, and its name yours', d.bars.b.y < d.bars.a.y && (await names(p)).some((n) => n.startsWith('Second')), (await names(p)).join())
  await use({ nodes: [{ id: 'x', tone: 'red' }, { id: 'alone' }] }); ok('or, where that has none, of what it goes to; one with no flow is not there', (await p.evaluate(() => getComputedStyle(document.querySelector('#mine [data-mark=\'band 1 ["mid","x"]\']')).fill)) === 'rgb(224, 50, 47)' && !('alone' in (await drawn(p)).bars))
  await use({ amounts: false }); ok('without the amounts', (await names(p)).join() === 'a,mid,b,x,y', (await names(p)).join())
  await use({ format: { style: 'currency', currency: 'EUR' }, locale: 'de', fromLabel: 'Von', toLabel: 'Nach', ofSourceLabel: 'Vom Ganzen', active: 2 }); ok('words and numbers by the language', /^Von mid, Nach x: 70,00\s€, Vom Ganzen 78\s%$/.test(await text(p)), await text(p))
  await use({}); ok('id, data, style and class of the user arrive', await p.evaluate(() => { const e = document.querySelector('#mine'); return 'mine' in e.dataset && e.style.marginTop === '7px' && e.offsetWidth === 512 }))
  await p.done()

  const k = await open('sankey-chart/Kept', { nogl: true, height: 900 })
  ok('given by the parent, it is there at once, and in two', (await text(k, 0)).startsWith('mid') && (await glass(k)).length === 4)
  for (const [n, want, name] of [[0, 'mid', 'one that refuses stays'], [1, 'x', 'one that is late comes']]) { const e = await k.locator(S).nth(n).boundingBox(); await k.mouse.move(e.x + e.width - 12, e.y + 60); await settle(k, 300); ok(name, (await text(k, n)).startsWith(want), await text(k, n)) }
  await k.evaluate(() => window.keep('gone')); await settle(k, 250); ok('one that is not there is none', (await glass(k)).length === 0)
  await k.done()

  const f = await open('sankey-chart/Basic', { nogl: true, width: 390, touch: true }), c = await f.context().newCDPSession(f), r = await f.locator('rect[data-mark="bar mid"]').boundingBox()
  await f.touchscreen.tap(r.x + 6, r.y + 40); await settle(f, 300); g = await glass(f); ok('a tap reads, and it stays on the page', (await text(f)).startsWith('mid') && g.length === 2 && g.every((e) => e.left >= -0.5 && e.right <= 390.5), JSON.stringify(g))
  await f.touchscreen.tap(200, 740); await settle(f, 250); ok('a touch elsewhere puts it away', (await glass(f)).length === 0)
  await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: r.x + 6, y: r.y + 40 }] }); await settle(f, 250); ok('a finger that rests reads', (await glass(f)).length === 2); await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
  await f.done()

  // What is written fits: no word is torn, no name on another, none past the drawing.
  await Promise.all([['Long', 390, 'ltr'], ['Long', 320, 'rtl'], ['Many', 700, 'ltr'], ['Narrow', 390, 'rtl'], ['Narrow', 430, 'ltr'], ['Narrow', 360, 'ltr'], ['Basic', 320, 'ltr'], ['Basic', 700, 'rtl']].map(async ([scene, width, dir]) => {
    const q = await open(`sankey-chart/${scene}`, { nogl: true, width, dir }); await q.locator(S).focus(); await q.keyboard.press('Home'); await settle(q, 300)
    const stubs = await q.evaluate(() => [...document.querySelectorAll('.isolate > div[aria-hidden]:not([data-glass-skip]) > span > :first-child')].filter((e) => e.scrollWidth > e.clientWidth + 1 && e.clientWidth < 34).map((e) => e.textContent)); ok(`${scene}, ${width} px, ${dir}: no name of one letter`, !stubs.length, stubs.join())
    const r = await q.evaluate(() => { const o = document.querySelector('.isolate').getBoundingClientRect(), all = [...document.querySelectorAll('.isolate > div[aria-hidden]:not([data-glass-skip]) > span')].map((e) => e.getBoundingClientRect()), pane = [...document.querySelectorAll('[data-glass-skip] [data-glass-host]')][1].getBoundingClientRect(), first = document.querySelector('rect[data-mark]').getBoundingClientRect()
      return { n: all.length, out: all.filter((e) => e.left < o.left - 1 || e.right > o.right + 1 || e.top < o.top - 1 || e.bottom > o.bottom + 1).length, laid: all.filter((e, i) => all.some((a, j) => j < i && a.left < e.right - 1 && a.right > e.left + 1 && a.top < e.bottom - 1.5 && a.bottom > e.top + 1.5)).length, start: Math.round(first.x - o.x), w: Math.round(o.width), left: pane.left, right: pane.right, page: document.documentElement.scrollWidth } })
    ok(`${scene}, ${width} px, ${dir}: names stand clear, the page no wider`, r.n > 1 && !r.out && !r.laid && r.page <= width && r.right <= width + 1 && r.left >= -1 && (dir === 'rtl' ? r.start > r.w / 2 : r.start === 0), JSON.stringify(r)); await q.done()
  }))

  // Motion: a bar grows, turns round half way, and does neither under reduced motion.
  const film = (page, o, ms) => page.evaluate(async ([o, ms]) => { const out = [], e = document.querySelector('#mine [data-mark="bar y"]'); window.use(o); const t = performance.now(); while (performance.now() - t < ms) { await new Promise((r) => requestAnimationFrame(r)); out.push(+e.getAttribute('height')) } return out }, [o, ms])
  const S1 = D(['a', 'mid', 60], ['b', 'mid', 40], ['mid', 'x', 20], ['mid', 'y', 70]), S2 = D(['a', 'mid', 60], ['b', 'mid', 40], ['mid', 'x', 70], ['mid', 'y', 20])
  const [a, s] = await Promise.all([open('sankey-chart/Driven', {}), open('sankey-chart/Driven', { reduced: true })])
  await settle(a, 1200); const full = await film(a, S1, 1500), end = full.at(-1); ok('new amounts: it goes there over many frames', full.filter((v) => v > end * 0.4 && v < end * 0.95).length > 2, `${full[0]} → ${end}, ${full.length} frames`)
  const half = await film(a, S2, 100), back = await film(a, S1, 1200); ok('turned round half way it goes on from there', Math.abs(back[0] - half.at(-1)) < end * 0.25 && near(back.at(-1), end), `${half.at(-1)} → ${back[0]} → ${back.at(-1)}`)
  const jump = await film(s, S1, 200); ok('reduced motion: it is there at once', near(jump[1], jump.at(-1), 0.5) && near(jump.at(-1), end), `${jump[1]} ${jump.at(-1)}`)
  await a.done(); await s.done()
}
