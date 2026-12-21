// Heatmap: every way to read a cell, what the steps say, and data that is not nice.
module.exports = async ({ open, ok, settle }) => {
  const S = '[role=slider]'
  const text = (p, n = 0) => p.locator(S).nth(n).getAttribute('aria-valuetext')
  const lens = (p) => p.evaluate(() => { const l = [...document.querySelectorAll('[data-glass-skip] [data-glass-host]')].filter((e) => !e.closest('[data-ending-style]') && !e.hasAttribute('data-ending-style')); return l.length ? l.map((e) => { const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2, left: r.left, right: r.right } }) : null })
  const told = (p) => p.evaluate(() => JSON.stringify(window.told))
  const steps = (p) => p.evaluate(() => [...document.querySelectorAll('svg path')].filter((e) => e.closest('.not-prose')).map((e) => ({ none: e.getAttribute('fill') === 'none', o: +e.getAttribute('fill-opacity'), n: (e.getAttribute('d').match(/M/g) ?? []).length, c: getComputedStyle(e).getPropertyValue('--glass-chart-ink').trim(), bad: /NaN|undefined|Infinity/.test(e.outerHTML) })))

  const p = await open('heatmap/Driven', { nogl: true })
  const use = async (o) => { await p.evaluate((o) => window.use(o), o); await settle(p, 120) }
  const box = await p.locator(S).boundingBox()
  const cell = (r, c) => [box.x + ((c + 0.5) * box.width) / 4, box.y + ((r + 0.5) * box.height) / 3]
  await p.mouse.move(...cell(2, 1)); await settle(p, 500)
  ok('the mouse reads the cell under it', (await text(p)) === 'c, y: 90' && (await told(p)) === '[{"row":2,"column":1}]', `${await text(p)} ${await told(p)}`)
  const at = (await lens(p))[0]
  ok('the lens stands on that cell', Math.abs(at.x - cell(2, 1)[0]) < 3 && Math.abs(at.y - cell(2, 1)[1]) < 3, JSON.stringify(at))
  await p.mouse.move(...cell(1, 1)); await settle(p, 200); ok('a cell with no value is read as one', (await text(p)) === 'b, y: No data', await text(p))
  await p.mouse.move(5, 500); await settle(p, 300); ok('the pointer goes, and so does the lens', (await lens(p)) === null && (await told(p)).endsWith('null]'), await told(p))
  // Keys, all four ways.
  await p.evaluate(() => (window.told = [])); await p.mouse.click(5, 500); await p.keyboard.press('Tab'); await settle(p, 60)
  const keys = async (list) => { const out = []; for (const k of list) { await p.keyboard.press(k); await settle(p, 30); out.push((await text(p)).slice(0, 4).replace(', ', '')) } return out.join(' ') }
  ok('Tab reads where it was last', (await text(p)).startsWith('b, y'), await text(p))
  const way = await keys(['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'End', 'ArrowRight', 'Home', 'ArrowLeft', 'PageDown', 'ArrowDown', 'PageUp', 'Control+End', 'Control+Home'])
  ok('arrows, Home, End, Page and Ctrl', way === 'bz cz cy by bv bv bx bx cx cx ax cv ax', way)
  await p.keyboard.press('Escape'); await settle(p, 250); ok('Escape puts the lens away and keeps the focus', (await lens(p)) === null && (await p.evaluate(() => document.activeElement?.getAttribute('role') === 'slider')))
  await p.keyboard.press('ArrowRight'); await settle(p, 60); ok('the next key brings it back where it was', (await text(p)).startsWith('a, x') && (await lens(p)) !== null, await text(p))
  await use({ rows: ['a'], columns: ['x', 'y'], data: [[1, 2]] }); ok('fewer cells while it is read: no error, and it says one that is there', /^a, [xy]: [12]$/.test(await text(p)), await text(p))
  await use({ rows: [], columns: [], data: [] }); ok('emptied while it is read', (await lens(p)) === null && /Nothing here/.test(await p.evaluate(() => document.body.innerText)))
  await use({}); await p.mouse.click(5, 500); await settle(p, 250)

  // The steps.
  let s = await steps(p)
  ok('one path a step, the missing one a frame', s.filter((x) => x.none).length === 1 && s.find((x) => x.none).n === 1 && s.reduce((n, x) => n + x.n, 0) === 12 && s.some((x) => x.o === 0.08 && x.n === 1), JSON.stringify(s))
  await use({ data: [[-10, -5, 0, 5], [10, 1, 2, 3], [4, 5, 6, 7]] }); s = await steps(p)
  ok('on both sides of zero: two colours, zero in between', new Set(s.map((x) => x.c)).size === 2 && s.find((x) => x.o === 0.08)?.n === 1, JSON.stringify(s))
  await use({ data: [[-10, -5, 0, 5], [10, 1, 2, 3], [4, 5, 6, 7]], middle: null }); s = await steps(p); ok('`middle={null}`: one colour', new Set(s.map((x) => x.c)).size === 1)
  for (const [name, data] of Object.entries({ 'all zero': [[0, 0, 0, 0]], 'all alike': [[5, 5, 5, 5]], 'all below zero': [[-1, -2, -3, -4]], 'huge and tiny': [[1e300, 1e-300, -1e300, 0]], 'no numbers among them': [[1, 'x', Infinity, NaN]], 'a row too long': [[1, 2, 3, 4, 5, 6]], 'a row too short': [[1]] })) { await use({ data }); s = await steps(p); ok(`${name}: twelve cells, no NaN`, s.reduce((n, x) => n + x.n, 0) === 12 && !s.some((x) => x.bad), JSON.stringify(s)) }
  await use({ steps: 1 }); const few = (await steps(p)).length; await use({ steps: 99 }); const lots = (await steps(p)).length; await use({ steps: NaN }); ok('steps of 1, 99 and NaN are kept within reason', few <= 4 && lots <= 11 && (await steps(p)).length > 3, `${few} ${lots}`)
  await use({ min: 100, max: 0 }); ok('min over max is not heard', !(await steps(p)).some((x) => x.bad))
  await use({ min: 0, max: 1000 }); s = await steps(p); ok('a larger scale makes them paler', s.filter((x) => !x.none).every((x) => x.o <= 0.2), JSON.stringify(s))
  const legend = () => p.evaluate(() => { const l = [...document.querySelectorAll('#mine .justify-end')].at(-1); return [l.querySelectorAll('.size-2\\.5').length, l.innerText.replace(/\s+/g, ' ').trim()].join(' | ') })
  for (const v of [7, 0]) { await use({ data: [[v, v, v, v], [v, v, v, v]] }); ok(`all ${v}: one swatch and one number`, (await legend()) === `1 | ${v}`, await legend()) }
  await use({ legend: false }); ok('without the legend', !/100/.test(await p.evaluate(() => document.querySelector('#mine').innerText.replace(/\n/g, ' ').split('v')[1] ?? '')))
  ok('id, data, style and class of the user arrive', await p.evaluate(() => { const m = document.querySelector('#mine'); return 'mine' in m.dataset && m.style.marginTop === '7px' && m.offsetWidth <= 448 }))
  ok('a table says it all', await p.evaluate(() => document.querySelectorAll('#mine table tbody tr').length === 3 && /No data/.test(document.querySelector('#mine table').textContent)))
  await p.done()

  const r = await open('heatmap/Driven', { nogl: true, dir: 'rtl' })
  await r.keyboard.press('Tab'); await settle(r, 60); const rb = await r.locator(S).boundingBox(); const l0 = (await lens(r))[0].x; await r.keyboard.press('ArrowLeft'); await settle(r, 700)
  ok('right to left: the first column is on the right and the left arrow goes on', l0 > rb.x + rb.width * 0.75 && (await text(r)).startsWith('a, y') && (await lens(r))[0].x < l0, `${l0} ${await text(r)}`)
  await r.evaluate(() => window.use({ format: (v) => `${v} guests` })); await settle(r, 80)
  ok('right to left the legend\'s words keep their order', await r.evaluate(() => { const e = [...document.querySelectorAll('#mine .justify-end > *')].at(-1), at = (n) => { const g = document.createRange(), t = document.createTreeWalker(e, 4).nextNode(); g.setStart(t, n); g.setEnd(t, n + 1); return g.getBoundingClientRect().left }; return at(0) < at(5) }))
  await r.done()

  // The parent keeps the cell.
  const k = await open('heatmap/Kept', { nogl: true })
  ok('given by the parent, it is there at once, and in two', (await text(k, 0)).startsWith('Tue, 9:00') && (await text(k, 1)).startsWith('Tue, 9:00') && (await lens(k)).length === 4, JSON.stringify(await lens(k)))
  const kb = await k.locator(S).first().boundingBox(); await k.mouse.move(kb.x + kb.width - 5, kb.y + 5); await settle(k, 200); ok('one that refuses stays', (await text(k, 0)).startsWith('Tue, 9:00'), await text(k, 0))
  const lb = await k.locator(S).nth(1).boundingBox(); await k.mouse.move(lb.x + 5, lb.y + 5); await settle(k, 300); ok('one that is late comes', (await text(k, 1)).startsWith('Mon, 8:00'), await text(k, 1))
  await k.evaluate(() => window.keep({ row: 99, column: 99 })); await settle(k, 250); ok('a cell that is not there is none', (await lens(k)) === null)
  await k.done()

  // Days: 2028 has a 29 February. On a phone it scrolls, from its newest end.
  const d = await open('heatmap/Days', { nogl: true })
  const put = async (o) => { await d.evaluate((o) => window.days(o), o); await settle(d, 150) }
  const cells = async () => (await steps(d)).reduce((n, x) => n + x.n, 0)
  ok('366 days, each once', (await cells()) === 366 && (await d.evaluate(() => /February 29, 2028/.test(document.querySelector('table').textContent))), String(await cells()))
  await put({ active: '2028-02-29' }); ok('a day is read by its date', /Tue, February 29, 2028: 4/.test(await text(d)), await text(d))
  await put({ active: '2030-01-01' }); ok('a day outside is none', (await lens(d)) === null)
  await put({ data: [{ date: '2026-10-12', value: 3 }, { date: 'nonsense', value: 4 }, { date: '2026-02-30', value: 4 }, { date: '2026-10-12T09:30', value: 8 }] }); ok('one day, some that are none, one twice: the last counts', (await cells()) === 1 && /: 8$/.test(await text(d)), await text(d))
  await put({ data: [{ date: '2026-10-12', value: 3 }], from: '2026-10-01', to: '2026-10-31' }); s = await steps(d); ok('days that are not in the data are missing', s.find((x) => x.none)?.n === 30, JSON.stringify(s))
  await put({ data: [{ date: '2026-10-12', value: 3 }], from: '2026-10-01', to: '2026-10-31', missing: 0 }); s = await steps(d); ok('or zero, if you say so', !s.some((x) => x.none) && s.find((x) => x.o === 0.08)?.n === 30, JSON.stringify(s))
  await put({ from: '2026-12-01', to: '2026-01-01' }); ok('from after to: nothing here', /Nothing here/.test(await d.evaluate(() => document.body.innerText)))
  await put({ from: '0001-01-01', to: '2026-01-01', missing: 0 }); const far = await cells(); ok('two thousand years: the last twenty', far > 7000 && far < 7320, String(far))
  await put({ locale: 'de-DE' }); const mon = await d.evaluate(() => document.querySelector('.not-prose [aria-hidden]').textContent); await put({ locale: 'en-US' }); const sun = await d.evaluate(() => document.querySelector('.not-prose [aria-hidden]').textContent)
  ok('a week begins where the language has it', mon !== sun && /Mon/.test(sun) && !/Mon/.test(mon), `${mon} | ${sun}`)
  await put({}); await d.keyboard.press('Tab'); await d.keyboard.press('Control+Home'); await d.keyboard.press('ArrowUp'); ok('up from the first day: there is no day there', /January 1, 2028/.test(await text(d)), await text(d))
  await d.keyboard.press('Home'); await d.keyboard.press('PageUp'); await settle(d, 50); ok('Home and Page end on days that are', /2028: \d+$/.test(await text(d)), await text(d))
  await d.done()
  const y = await open('heatmap/Days', { nogl: true }); await y.keyboard.press('Tab'); await settle(y, 50); ok('Tab begins at the newest day', /December 31, 2028/.test(await text(y)), await text(y)); await y.done()
  for (const dir of ['ltr', 'rtl']) {
    const t = await open('heatmap/Days', { nogl: true, width: 390, touch: true, dir })
    const scroll = () => t.evaluate(() => Math.abs(document.querySelector('.overflow-x-auto').scrollLeft)), end = await t.evaluate(() => { const e = document.querySelector('.overflow-x-auto'); return e.scrollWidth - e.clientWidth })
    ok(`phone, ${dir}: it scrolls and begins at the newest end`, end > 100 && Math.abs((await scroll()) - end) < 2, `${await scroll()} of ${end}`)
    ok(`phone, ${dir}: the side fades`, await t.evaluate(() => !!document.querySelector('.overflow-x-auto').style.maskImage))
    const v = await t.locator('.overflow-x-auto').boundingBox(); await t.touchscreen.tap(v.x + v.width / 2, v.y + 40); await settle(t, 600)
    const g = await lens(t), named = await text(t); ok(`phone, ${dir}: a tap reads, and it stays`, !!g && Math.abs(g[0].x - v.x - v.width / 2) < 9, JSON.stringify(g))
    ok(`phone, ${dir}: the pane is on the page`, g && g[1].left >= -0.5 && g[1].right <= 390.5, JSON.stringify(g))
    await t.evaluate(() => { document.querySelector('.overflow-x-auto').scrollLeft += document.documentElement.dir === 'rtl' ? 22 : -22 }); await settle(t, 200); const h = await lens(t); ok(`phone, ${dir}: scrolled, the lens stays on its cell`, (await text(t)) === named && Math.abs(Math.abs(h[0].x - g[0].x) - 22) < 1.5, JSON.stringify([g[0].x, h?.[0].x]))
    await t.evaluate(() => { document.querySelector('.overflow-x-auto').scrollLeft = 0 }); await settle(t, 300); ok(`phone, ${dir}: scrolled away, it goes`, (await lens(t)) === null)
    await t.locator(S).focus(); await t.keyboard.press('Control+End'); await settle(t, 700); const e = await lens(t); ok(`phone, ${dir}: a key brings the cell into sight`, e && e[0].x > v.x - 1 && e[0].x < v.x + v.width + 1, JSON.stringify(e))
    await t.done()
  }
  // A finger that rests reads; one that scrolls the page does not.
  const f = await open('heatmap/Basic', { nogl: true, width: 390, touch: true }), c = await f.context().newCDPSession(f), fb = await f.locator(S).boundingBox()
  const touch = (type, x, y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] })
  await touch('touchStart', fb.x + 60, fb.y + 40); await settle(f, 250); ok('a finger that rests reads', (await lens(f)) !== null)
  await touch('touchMove', fb.x + 160, fb.y + 42); await settle(f, 100); const moved = await text(f); await touch('touchEnd'); await settle(f, 200); ok('and goes on along the row, and what it read stays', (await lens(f)) !== null && (await text(f)) === moved, moved)
  await f.touchscreen.tap(200, 700); await settle(f, 250); ok('a touch elsewhere puts it away', (await lens(f)) === null)
  await f.done()

  // The lens on its way: between two cells, at once with reduced motion.
  for (const reduced of [false, true]) {
    const q = await open('heatmap/Driven', { reduced }); await q.keyboard.press('Tab'); await settle(q, 300); const a = (await lens(q))[0].x; await q.evaluate(() => { window.xs = []; const l = document.querySelector('[data-glass-skip] [data-glass-host]'); const t0 = performance.now(); (function f() { window.xs.push(l.getBoundingClientRect().x + l.getBoundingClientRect().width / 2); if (performance.now() - t0 < 900) requestAnimationFrame(f) })() }); await q.keyboard.press('End'); await settle(q, 1000)
    const xs = await q.evaluate(() => window.xs), z = xs[xs.length - 1], mid = xs.filter((x) => x > a + 5 && x < z - 5).length; ok(reduced ? 'reduced motion: it is there at once' : 'the lens travels', reduced ? mid === 0 && z > a + 50 : mid > 1, `${mid} of ${xs.length}`); await q.done()
  }
  // Six thousand cells: drawn once, and quick to read.
  const m = await open('heatmap/Many', { nogl: true, wait: 1500 }), mb = await m.locator(S).boundingBox()
  ok('six thousand cells are a few paths', (await m.evaluate(() => document.querySelectorAll('.not-prose svg path').length)) <= 7)
  const took = await m.evaluate(async ({ x, y }) => { const e = document.querySelector('[role=slider]'); const t = performance.now(); for (let i = 0; i < 40; i++) { e.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, pointerType: 'mouse', clientX: x + 20 + i * 11, clientY: y + 30 })); await new Promise((r) => setTimeout(r)) } return performance.now() - t }, mb)
  ok('forty steps over them in under two seconds', took < 2000, `${Math.round(took)} ms`); await m.done()
  const n = await open('heatmap/Long', { nogl: true, width: 320 }); await n.keyboard.press('Tab'); await settle(n, 500)
  ok('long names: the words stay in the pane', await n.evaluate(() => { const c = [...document.querySelectorAll('[data-glass-skip] .group\\/glass')][0]; return !!c && [...c.querySelectorAll('p')].every((p) => p.scrollWidth <= p.clientWidth + 1) && document.documentElement.scrollWidth <= 320 })); await n.done()
  // On a light panel, on narrow pages, with glass and (faster to draw here) without: over the first cell and the last the glass and its pane make the page no wider.
  for (const [scene, width] of [['Basic', 500], ['Basic', 320], ['Days', 500], ['Days', 320]]) {
    const p = await open(`heatmap/${scene}`, { in: 'Panel', width, nogl: (scene === 'Basic') === (width === 500), wait: 1500 })
    await p.evaluate(() => { window.wide = 0; (function f() { window.wide = Math.max(window.wide, document.documentElement.scrollWidth); requestAnimationFrame(f) })() })
    const b = await p.locator(S).first().boundingBox(), right = Math.min(b.x + b.width, width - 20), read = []
    for (const [x, y] of [[Math.max(b.x, 20) + 60, b.y + 6], [right - 4, b.y + 6], [right - 4, b.y + b.height - 50], [Math.max(b.x, 20) + 60, b.y + b.height - 50]]) { await p.mouse.move(x, y, { steps: 5 }); await settle(p, 350); read.push(await p.evaluate(() => document.querySelectorAll('[data-glass-skip] .group\\/glass').length)) }
    ok(`${scene} on a panel, ${width} px: the page gets no wider`, (await p.evaluate(() => window.wide)) <= width && read.some(Boolean), `${await p.evaluate(() => window.wide)} ${read}`); await p.done()
  }
}
