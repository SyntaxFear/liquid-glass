// Candlestick Chart: what a candle looks like, every way to read one, and prices that are not nice.
module.exports = async ({ open, ok, settle }) => {
  const S = '[role=slider]'
  const text = (p, n = 0) => p.locator(S).nth(n).getAttribute('aria-valuetext')
  const glass = (p) => p.evaluate(() => [...document.querySelectorAll('[data-glass-skip] [data-glass-host]')].filter((e) => !e.hasAttribute('data-ending-style')).map((e) => { const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, left: r.left, right: r.right, top: r.top, bottom: r.bottom } }))
  const told = (p) => p.evaluate(() => JSON.stringify(window.told))
  // Each candle's body: where it is, how tall, and whether it is hollow; and how many lines stand over and under them.
  const candles = (p) => p.evaluate(() => { const one = (way) => { const d = document.querySelector(`#mine [data-mark="bodies ${way}"]`), l = document.querySelector(`#mine [data-mark="lines ${way}"]`), probe = d.cloneNode(); d.parentNode.append(probe); const bodies = (d.getAttribute('d') || '').split('Z').filter(Boolean).map((s) => { probe.setAttribute('d', s + 'Z'); const b = probe.getBBox(); return [b.x + b.width / 2, b.y, b.height, b.width].map((v) => Math.round(v * 10) / 10) }); probe.remove(); return { bodies, lines: (l.getAttribute('d') || '').split('M').length - 1, hollow: getComputedStyle(d).fill === 'none', ink: getComputedStyle(d)[getComputedStyle(d).fill === 'none' ? 'stroke' : 'fill'] } }; return { up: one('up'), down: one('down') } })
  const scale = (p) => p.evaluate(() => [...document.querySelectorAll('#mine .isolate > div[aria-hidden]:not([data-glass-skip]) > span')].map((e) => e.textContent).filter(Boolean).join(' '))
  const bad = (p) => p.evaluate(() => /NaN|undefined|Infinity/.test([...document.querySelectorAll('.not-prose svg, .not-prose span')].map((e) => e.outerHTML).join('')))

  const p = await open('candlestick-chart/Driven', { nogl: true })
  const use = async (o, ms = 120) => { await p.evaluate((o) => window.use(o), o); await settle(p, ms) }
  let c = await candles(p)
  ok('three up and one down, hollow and filled, green and red', c.up.bodies.length === 3 && c.down.bodies.length === 1 && c.up.hollow && !c.down.hollow && c.up.ink === 'rgb(26, 143, 70)' && c.down.ink === 'rgb(224, 50, 47)', JSON.stringify(c))
  ok('one that closed where it opened is a line across', c.up.bodies.some((b) => b[2] < 0.1 && b[3] > 8), JSON.stringify(c.up.bodies))
  ok('lines over and under, none where the body ends there', c.up.lines === 4 && c.down.lines === 2, `${c.up.lines} ${c.down.lines}`)
  ok('the scale begins where the prices do', (await scale(p)).startsWith('80 100 120 140'), await scale(p))
  ok('what you draw is where the prices are', await p.evaluate(() => { const own = document.querySelector('[data-own]').getBBox().y, line = [...document.querySelectorAll('#mine .isolate > div[aria-hidden]:not([data-glass-skip]) > span')]; const at = line.findIndex((e) => e.textContent === '100'); return Math.abs(line[at - 1].offsetTop - own) < 1 }))
  const b = await p.locator(S).boundingBox(), at = async (i, n = 4) => { const [l, r] = await p.evaluate(() => { const e = document.querySelector('[data-own]').getBoundingClientRect(); return [e.left, e.right] }); return l + ((r - l) * (i + 0.5)) / n }, y = b.y + b.height / 2
  await p.mouse.move(await at(1), y); await settle(p, 300)
  ok('the mouse reads the candle it is on', (await text(p)) === 'Fri, Oct 2, 2026: Open 110, High 115, Low 95, Close 100, Change -9.09%' && (await told(p)) === '[1]', `${await text(p)} ${await told(p)}`)
  let g = await glass(p); ok('the lens stands on it and the values beside it', Math.abs(g[0].x - (await at(1))) < 1 && (g[1].left > g[0].right || g[1].right < g[0].left), JSON.stringify(g))
  await p.mouse.move(await at(3), y); await settle(p, 300); g = await glass(p); ok('at the end they stand before it', (await text(p)).includes('+40%') && g[1].right < g[0].left, `${await text(p)} ${JSON.stringify(g)}`)
  await p.mouse.move(await at(3), y + 400); await settle(p, 300); ok('the pointer goes, and so does the lens', (await glass(p)).length === 0)
  // Keys.
  await p.mouse.click(5, 740); await p.keyboard.press('Tab'); await settle(p, 60); ok('Tab reads where it was last', (await text(p)).includes('Oct 6') && (await glass(p)).length === 2)
  const way = []; for (const k of ['Home', 'ArrowRight', 'ArrowUp', 'ArrowLeft', 'ArrowDown', 'End', 'PageDown', 'PageUp']) { await p.keyboard.press(k); await settle(p, 30); way.push((await text(p)).match(/Oct (\d)/)[1]) }
  ok('arrows, Home, End and Page', way.join('') === '12521656', way.join(''))
  await p.keyboard.press('Escape'); await settle(p, 250); ok('Escape puts the lens away and keeps the focus', (await glass(p)).length === 0 && (await p.evaluate(() => document.activeElement?.getAttribute('role') === 'slider')))
  await p.keyboard.press('ArrowLeft'); await settle(p, 60); ok('the next key brings it back where it was', (await text(p)).includes('Oct 6') && (await glass(p)).length === 2)
  // Data that changes while it is read.
  const d = (...rows) => ({ data: rows.map(([open, high, low, close], i) => ({ day: `2026-10-0${i + 1}`, open, high, low, close })) })
  await use(d([1, 2, 0.5, 1.5], [1.5, 3, 1, 2])); ok('fewer rows while it is read', /^Thu|^Fri/.test(await text(p)), await text(p))
  await use({ data: [] }, 300); ok('emptied while it is read', (await glass(p)).length === 0 && /Nothing here/.test(await p.evaluate(() => document.body.innerText)))
  await use(d([10, 12, 8, 11], [null, 12, 8, 11], [10, null, null, 12])); c = await candles(p); ok('a row with no opening price is a gap, one with no highest or lowest has no lines', c.up.bodies.length === 2 && c.up.lines === 2 && (await p.locator(S).getAttribute('aria-valuemax')) === '2', JSON.stringify(c))
  await use(d([10, 5, 20, 12])); await p.mouse.move(await at(0, 1), y); await settle(p, 100); ok('highest and lowest the wrong way round are never inside the body', (await text(p)).includes('High 20, Low 5'), await text(p))
  await use(d([0, 3, 0, 2])); ok('from nothing there is no change in per cent', !(await text(p)).includes('Change'), await text(p))
  await use({ ...d([50, 50, 50, 50], [50, 50, 50, 50]), format: { style: 'currency', currency: 'USD' } }); ok('a price that never moved has room on both sides, and no zero', !/\$0/.test(await scale(p)) && /\$49\.00.*\$50\.00.*\$51\.00/.test(await scale(p)), await scale(p))
  await use({ ...d([3, 3.7, 2.8, 3.2]), format: { style: 'currency', currency: 'USD' } }); ok('money on the scale has both its digits', (await scale(p)).startsWith('$2.75 $3.00 $3.25 $3.50 $3.75'), await scale(p))
  await use(d([70, 130, 60, 120])); ok('low prices beside high ones do not bring zero in', !(await scale(p)).startsWith('0 '), await scale(p)); await use({ min: 0 }); ok('min does', (await scale(p)).startsWith('0 '), await scale(p))
  for (const [name, o] of Object.entries({ 'all alike': d([4, 4, 4, 4], [4, 4, 4, 4]), 'under zero': d([-3, -1, -7, -5]), 'huge and tiny': d([1e300, 1e300, 1, 5], [1e-300, 1, 0, 0]), 'no numbers among them': d([1, 2, 1, 2], ['x', 1, 1, 1], [NaN, 1, 1, Infinity]), 'one day twice': { data: [1, 2].map((v) => ({ day: '2026-10-01', open: v, high: 3, low: 0, close: 2 })) }, 'nonsense days': { data: [1, 2].map((v) => ({ day: `2026-13-4${v}`, open: v, high: 3, low: 0, close: 2 })) }, 'min over max': { min: 200, max: 0 } })) { await use(o); await p.mouse.click(5, 740); await p.keyboard.press('Tab'); for (const k of ['Home', 'End']) { await p.keyboard.press(k); await settle(p, 20) } ok(`${name}: drawn and read, no NaN`, !(await bad(p)) && (await glass(p)).length === 2, await text(p)) }
  await use({ upTone: 'red', downTone: 'green' }); c = await candles(p); ok('the colours the other way round', c.up.ink === 'rgb(224, 50, 47)' && c.up.hollow && c.down.ink === 'rgb(26, 143, 70)', JSON.stringify([c.up.ink, c.down.ink]))
  await use({ format: { style: 'currency', currency: 'EUR' }, locale: 'de', openLabel: 'Anfang', changeLabel: 'Wandel' }); ok('words, numbers and days by the language', /Okt.*Anfang 100,00\s€.*Wandel \+40\s%/.test(await text(p)), await text(p))
  await use({}); ok('id, data, style and class of the user arrive', await p.evaluate(() => { const e = document.querySelector('#mine'); return 'mine' in e.dataset && e.style.marginTop === '7px' && e.offsetWidth <= 448 }))
  ok('a table says it all', await p.evaluate(() => { const t = document.querySelector('#mine table'); return [...t.rows].map((r) => [...r.cells].map((c) => c.textContent).join('|')).slice(0, 2).join(' ') === 'Day|Open|High|Low|Close|Change Thu, Oct 1, 2026|100|120|90|110|+10%' && t.rows.length === 5 }))
  await p.done()

  const k = await open('candlestick-chart/Kept', { nogl: true, height: 900 })
  ok('given by the parent, it is there at once, and in two', (await text(k, 0)).includes('Oct 2') && (await glass(k)).length === 4)
  for (const [n, want, name] of [[0, 'Oct 2', 'one that refuses stays'], [1, 'Oct 6', 'one that is late comes']]) { const e = await k.locator(S).nth(n).boundingBox(); await k.mouse.move(e.x + e.width - 20, e.y + e.height / 2); await settle(k, 300); ok(name, (await text(k, n)).includes(want), await text(k, n)) }
  await k.evaluate(() => window.keep(99)); await settle(k, 250); ok('a row that is not there is none', (await glass(k)).length === 0)
  await k.done()

  const f = await open('candlestick-chart/Basic', { nogl: true, width: 390, touch: true }), cdp = await f.context().newCDPSession(f), fb = await f.locator(S).boundingBox()
  const touch = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] })
  await f.touchscreen.tap(fb.x + fb.width / 2, fb.y + 90); await settle(f, 300); g = await glass(f); ok('a tap reads, and it stays on the page', g.length === 2 && g.every((e) => e.left >= -0.5 && e.right <= 390.5), JSON.stringify(g))
  await f.touchscreen.tap(200, 740); await settle(f, 250); ok('a touch elsewhere puts it away', (await glass(f)).length === 0)
  await touch('touchStart', fb.x + 60, fb.y + 90); await touch('touchMove', fb.x + 80, fb.y + 92); await touch('touchMove', fb.x + fb.width - 20, fb.y + 92); await settle(f, 100); await touch('touchEnd'); ok('a finger that goes sideways reads along', (await text(f)).includes('Oct 6'), await text(f)); await f.done()

  for (const [scene, width, dir] of [['Long', 390, 'ltr'], ['Long', 320, 'rtl'], ['Long', 320, 'ltr'], ['Many', 700, 'ltr'], ['Many', 320, 'rtl'], ['Basic', 320, 'ltr']]) {
    const q = await open(`candlestick-chart/${scene}`, { nogl: true, width, dir }); await q.keyboard.press('Tab')
    for (const key of ['Home', 'End']) { await q.keyboard.press(key); await settle(q, 300)
      const r = await q.evaluate(() => { const pane = [...document.querySelectorAll('[data-glass-skip] [data-glass-host]')][1], box = pane.getBoundingClientRect(), labels = [...document.querySelectorAll('.isolate > div[aria-hidden]:not([data-glass-skip]) > span')].filter((e) => e.textContent).map((e) => e.getBoundingClientRect()); let laid = 0; labels.forEach((a, i) => labels.slice(i + 1).forEach((b) => { if (a.left < b.right && b.left < a.right && a.top < b.bottom - 2 && b.top < a.bottom - 2 && a.width && b.width) laid++ })); return { laid, cut: [...pane.querySelectorAll('p')].slice(1).filter((e) => { const c = e.lastElementChild.getBoundingClientRect(); return c.right > box.right - 8 || c.left < box.left + 8 }).length, left: box.left, right: box.right, page: document.documentElement.scrollWidth } })
      ok(`${scene}, ${width} px, ${dir}, ${key}: numbers inside the pane, names apart, the page no wider`, !r.laid && !r.cut && r.page <= width && r.right <= width + 1 && r.left >= -1, JSON.stringify(r)) } await q.done()
  }

  const narrow = await open('candlestick-chart/Driven', { nogl: true, width: 320 }); await narrow.evaluate(() => window.use({ data: Array.from({ length: 22 }, (_, i) => ({ day: `2026-09-${String(i + 7).padStart(2, '0')}`, open: 3 + Math.sin(i) / 3, close: 3 + Math.sin(i + 1) / 3, high: 3.6, low: 2.5 })), format: { style: 'currency', currency: 'USD' } })); await settle(narrow, 200); await narrow.keyboard.press('Tab'); await narrow.keyboard.press('Home'); const short = []
  for (let i = 0; i < 22; i++) { await settle(narrow, 250); short.push(...(await narrow.evaluate(() => [...document.querySelectorAll('[data-glass-skip] [data-glass-host] p > span.truncate')].filter((e) => { const r = document.createRange(); r.selectNodeContents(e); return r.getBoundingClientRect().width > e.getBoundingClientRect().width + 0.01 }).map((e) => e.textContent)))); await narrow.keyboard.press('ArrowRight') } ok('at 320 px no row cuts the word of a price', !short.length, short.join()); await narrow.done()

  // In a pane that opens the lens still shows what is under it, on the pane's own ground.
  for (const [scene, o] of [['Basic', {}], ['Basic', { in: 'Dialog' }], ['Basic', { in: 'Dialog', theme: 'dark' }], ['Basic', { in: 'Sheet' }], ['Popped', {}]]) {
    const q = await open(`candlestick-chart/${scene}`, { ...o, width: 700, height: 460 }); await settle(q, 700); const e = await q.locator(S).boundingBox(); await q.mouse.move(e.x + e.width * 0.45, e.y + 60); await q.mouse.move(e.x + e.width * 0.46, e.y + 60); await settle(q, 1500)
    const lens = (await glass(q)).sort((a, b) => a.right - a.left - (b.right - b.left))[0], shot = (await q.screenshot()).toString('base64')
    const r = await q.evaluate(async ([shot, l]) => { const i = await createImageBitmap(await (await fetch(`data:image/png;base64,${shot}`)).blob()), c = new OffscreenCanvas(i.width, i.height).getContext('2d', { willReadFrequently: true }), k = i.width / innerWidth; c.drawImage(i, 0, 0); const at = (x, y) => [...c.getImageData(Math.round(x * k), Math.round(y * k), 1, 1).data].slice(0, 3); let red = 0; for (let y = l.top + 8; y < l.bottom - 8; y++) { const [r, g, b] = at((l.left + l.right) / 2, y); if (r > g + 60 && r > b + 60) red++ } const inside = at(l.x + 9, l.bottom - 25), out = at(l.left - 8, l.bottom - 25); return { red, off: Math.max(...inside.map((v, i) => Math.abs(v - out[i]))), inside, out } }, [shot, lens])
    ok(`${scene} ${JSON.stringify(o)}: the candle is seen through the lens, on the ground it stands on`, r.red > 20 && r.off < 9, JSON.stringify(r)); await q.done()
  }

  // Motion: drawn from the first on; new prices go to their place on a spring; neither under reduced motion.
  const film = async (page, o, ms) => page.evaluate(async ([o, ms]) => { const out = [], e = document.querySelector('#mine [data-mark="bodies up"]'); window.use(o); const t = performance.now(); while (performance.now() - t < ms) { await new Promise((r) => requestAnimationFrame(r)); out.push(e.getBBox().height) } return out }, [o, ms])
  const a = await open('candlestick-chart/Driven', {}); await settle(a, 1200)
  const from = await film(a, { max: 900 }, 2200), to = from.at(-1); ok('a new scale: it goes there over many frames', from.filter((v) => v > to * 1.3).length > 2 && from[0] > to * 2, `${from[0]} → ${to}, ${from.length} frames`)
  const half = await film(a, {}, 120), back = await film(a, { max: 900 }, 1500); ok('turned round half way it goes on from where it is', Math.abs(back[0] - half.at(-1)) < from[0] / 2 && Math.abs(back.at(-1) - to) < 2, `${half.at(-1)} → ${back[0]} → ${back.at(-1)}`)
  await a.done()
  const s = await open('candlestick-chart/Driven', { reduced: true }); const jump = await film(s, { max: 900 }, 400); ok('reduced motion: it is there at once', new Set(jump.slice(1).map(Math.round)).size === 1, String([...new Set(jump.slice(1).map(Math.round))])); await s.done()

  const t = await open('candlestick-chart/Many', { nogl: true }), took = await t.evaluate(async () => { const e = document.querySelector('[role=slider]'), r = e.getBoundingClientRect(), t = performance.now(); for (let i = 0; i < 40; i++) { e.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, pointerType: 'mouse', clientX: r.x + 40 + i * 9, clientY: r.y + 80 })); await new Promise((r) => setTimeout(r)) } return performance.now() - t }); ok('three thousand candles: forty steps in under two seconds', took < 2000, `${Math.round(took)} ms`); await t.done()
}
