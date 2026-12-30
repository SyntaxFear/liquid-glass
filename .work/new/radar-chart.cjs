// Radar Chart: every way to read a spoke, the shapes themselves, and data that is not nice.
module.exports = async ({ open, ok, settle }) => {
  const S = '[role=slider]'
  const text = (p, n = 0) => p.locator(S).nth(n).getAttribute('aria-valuetext')
  const glass = (p) => p.evaluate(() => [...document.querySelectorAll('[data-glass-skip] [data-glass-host]')].filter((e) => !e.hasAttribute('data-ending-style')).map((e) => { const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2, left: r.left, right: r.right } }))
  const told = (p) => p.evaluate(() => JSON.stringify(window.told))
  const marks = (p) => p.evaluate(() => Object.fromEntries([...document.querySelectorAll('[data-mark]')].map((e) => [e.dataset.mark, e.getAttribute('d') ?? ''])))
  const bad = (p) => p.evaluate(() => /NaN|undefined|Infinity/.test([...document.querySelectorAll('.not-prose svg, .not-prose span')].map((e) => e.outerHTML).join('')))
  const size = (d) => { const n = d.match(/-?[\d.]+/g)?.map(Number) ?? []; const xs = n.filter((_, i) => i % 2 === 0); return Math.max(...xs) - Math.min(...xs) }

  const p = await open('radar-chart/Driven', { nogl: true })
  const use = async (o, ms = 120) => { await p.evaluate((o) => window.use(o), o); await settle(p, ms) }
  const b = await p.locator(S).boundingBox(), [cx, cy] = [b.x + b.width / 2, b.y + b.height / 2]
  await p.mouse.move(cx + 40, cy); await settle(p, 300)
  ok('the mouse reads the spoke on its side', (await text(p)) === 'Kitchen: Lake 4, Hill 9' && (await told(p)) === '[1]', `${await text(p)} ${await told(p)}`)
  let g = await glass(p); ok('the lens is on the outer shape, right of the middle and level with it', g[0].x > cx + 60 && Math.abs(g[0].y - cy) < 2, JSON.stringify(g))
  ok('its values beside it, not on it', g[1].left > g[0].right || g[1].right < g[0].left, JSON.stringify(g))
  await use({ className: 'max-w-2xl' }, 300); { const w = await p.locator(S).boundingBox(); await p.mouse.move(w.x + w.width / 2 + 40, cy); await settle(p, 300) } g = await glass(p); ok('and on the outer side where there is room', g[1].left > g[0].right, JSON.stringify(g)); await use({}, 300)
  await p.mouse.move(cx, cy - 50); await settle(p, 200); ok('over the middle: the top spoke', (await text(p)).startsWith('Quiet'), await text(p))
  await p.mouse.move(cx - 60, cy + 8); await settle(p, 300); g = await glass(p); ok('on the left the values stand to the left', (await text(p)).startsWith('Garden') && g[1].right < g[0].left, JSON.stringify(g))
  await p.mouse.move(b.x + 3, b.y + 3); await settle(p, 300); ok('beside the names nothing is read', (await glass(p)).length === 0 && (await told(p)).endsWith('null]'), await told(p))
  await p.mouse.move(cx + 40, cy); await p.mouse.move(cx + 40, cy + 400); await settle(p, 300); ok('the pointer goes, and so does the lens', (await glass(p)).length === 0)
  // Keys.
  await p.mouse.click(5, 740); await p.keyboard.press('Tab'); await settle(p, 60); ok('Tab reads where it was last', (await text(p)).startsWith('Kitchen') && (await glass(p)).length === 2, await text(p))
  const way = []; for (const k of ['ArrowRight', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'Home', 'End', 'PageUp', 'PageDown']) { await p.keyboard.press(k); await settle(p, 30); way.push((await text(p))[0]) }
  ok('arrows, Home, End and Page', way.join('') === 'BGGBKQGBG', way.join(''))
  await p.keyboard.press('Escape'); await settle(p, 250); ok('Escape puts the lens away and keeps the focus', (await glass(p)).length === 0 && (await p.evaluate(() => document.activeElement?.getAttribute('role') === 'slider')))
  await p.keyboard.press('ArrowRight'); await settle(p, 60); ok('the next key brings it back where it was', (await text(p)).startsWith('Garden') && (await glass(p)).length === 2, await text(p))
  // Data that changes while it is read.
  await use({ data: [{ of: 'x', a: 1, b: 2 }, { of: 'y', a: 2, b: 1 }, { of: 'z', a: 3, b: 3 }] }); ok('fewer spokes while it is read: one that is there', /^[xyz]: /.test(await text(p)), await text(p))
  await use({ data: [] }, 300); ok('emptied while it is read', (await glass(p)).length === 0 && /Nothing here/.test(await p.evaluate(() => document.body.innerText)))
  await use({}); await p.mouse.click(5, 740); await settle(p, 200)
  let m = await marks(p); ok('two shapes, closed and filled', m['fill 0'].endsWith('Z') && m['fill 1'].endsWith('Z') && m['line 0'].endsWith('Z') && !m['dots 0'], JSON.stringify(m))
  const row = (...a) => ({ data: a.map((v, i) => ({ of: 'abcdefgh'[i], a: v })), series: [{ key: 'a' }] })
  await use(row(3, null, 5, 6)); m = await marks(p); ok('a missing one leaves it open and without a fill', m['fill 0'] === '' && m['line 0'].split('M').length === 3 && !m['line 0'].includes('Z'), JSON.stringify(m))
  await use(row(3, null, 5, null)); m = await marks(p); ok('one alone is a dot', m['line 0'] === '' && m['dots 0'].split('M').length === 3, JSON.stringify(m))
  await p.keyboard.press('Tab'); for (const [name, o] of Object.entries({ one: row(5), two: row(5, 3), 'all zero': row(0, 0, 0), 'all alike': row(4, 4, 4), 'under zero': row(-3, -1, -7), 'huge and tiny': row(1e300, 1e-300, 0), 'no numbers among them': row(1, 'x', Infinity, NaN, 4), 'min over max': { min: 100, max: 0 }, 'min and max of nothing': { min: NaN, max: NaN } })) { await use(o); for (const k of ['Home', 'End', 'ArrowLeft']) { await p.keyboard.press(k); await settle(p, 20) } ok(`${name}: drawn and read, no NaN`, !(await bad(p)) && (await glass(p)).length === 2, await text(p)) }
  await use({ data: [1, 2, 3].map((a) => ({ of: 'same', a, b: a })) }); ok('three of one name are three', (await p.locator(S).getAttribute('aria-valuemax')) === '3')
  await use({ legend: false }); ok('without the legend', (await p.locator('#mine ul').count()) === 0)
  const rings = () => p.evaluate(() => { const svg = document.querySelector('#mine svg:not([viewBox])'), all = [...svg.querySelectorAll('g:first-child path')].slice(0, -1).map((e) => e.getBBox().width); return all.map((v) => Math.round((v / Math.max(...all)) * 100)) })
  await use({ max: 10 }); ok('out of ten the rim is ten: a ring at five and one at ten', (await rings()).join() === '50,100', (await rings()).join())
  await use({ max: 100 }); const small = size((await marks(p))['line 0']); await use({ max: 10 }); ok('a larger scale makes it smaller', small < size((await marks(p))['line 0']) / 5)
  await use({ format: { style: 'currency', currency: 'EUR' }, locale: 'de' }); ok('numbers by the language', /,00\s€/.test(await text(p)), await text(p))
  await use({}); ok('id, data, style and class of the user arrive', await p.evaluate(() => { const e = document.querySelector('#mine'); return 'mine' in e.dataset && e.style.marginTop === '7px' && e.offsetWidth <= 448 }))
  ok('a table says it all', await p.evaluate(() => { const t = document.querySelector('#mine table'); return t.querySelectorAll('tbody tr').length === 4 && t.querySelector('thead th').textContent === 'Mark for' && t.caption.textContent === 'Marks' }))
  await p.done()

  const n = await open('radar-chart/Basic', { nogl: true }); await n.keyboard.press('Tab'); await settle(n, 400); const faded = async () => n.evaluate(() => [...document.querySelectorAll('.isolate > div[aria-hidden]:not([data-glass-skip]) > span[dir]')].filter((e) => +getComputedStyle(e).opacity < 0.05).map((e) => e.textContent).join())
  await n.keyboard.press('ArrowRight'); await settle(n, 400); const near = await faded(); await n.keyboard.press('End'); await settle(n, 400); const away = await faded(); await n.keyboard.press('Escape'); await settle(n, 400); ok('a name the lens would lie on goes for as long', near === 'Kitchen' && away === '' && (await faded()) === '', `${near} / ${away}`); await n.done()

  // The parent keeps the row.
  const k = await open('radar-chart/Kept', { nogl: true, height: 900 })
  ok('given by the parent, it is there at once, and in two', (await text(k, 0)).startsWith('Kitchen') && (await glass(k)).length === 4)
  for (const [n, want, name] of [[0, 'Kitchen', 'one that refuses stays'], [1, 'Garden', 'one that is late comes']]) { const e = await k.locator(S).nth(n).boundingBox(); await k.mouse.move(e.x + e.width / 2 - 50, e.y + e.height / 2); await settle(k, 300); ok(name, (await text(k, n)).startsWith(want), await text(k, n)) }
  await k.evaluate(() => window.keep(99)); await settle(k, 250); ok('a row that is not there is none', (await glass(k)).length === 0)
  await k.done()

  // Finger: a tap stays, one that rests reads, one that scrolls the page does not, a touch elsewhere puts it away.
  const f = await open('radar-chart/Basic', { nogl: true, width: 390, touch: true }), c = await f.context().newCDPSession(f), fb = await f.locator(S).boundingBox(), [fx, fy] = [fb.x + fb.width / 2, fb.y + fb.height / 2]
  const touch = (type, x, y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] })
  await f.touchscreen.tap(fx + 50, fy); await settle(f, 300); g = await glass(f); ok('a tap reads, and it stays on the page', g.length === 2 && g.every((e) => e.left >= -0.5 && e.right <= 390.5), JSON.stringify(g))
  await f.touchscreen.tap(200, 740); await settle(f, 250); ok('a touch elsewhere puts it away', (await glass(f)).length === 0)
  await touch('touchStart', fx, fy - 60); await settle(f, 250); ok('a finger that rests reads', (await text(f)).startsWith('Quiet') && (await glass(f)).length === 2)
  await touch('touchMove', fx + 60, fy - 5); await settle(f, 100); await touch('touchEnd'); await settle(f, 200); ok('and goes round', (await text(f)).startsWith('Kitchen'), await text(f))
  // Resting at the side it goes round downwards, where a page would scroll; a quick swipe after a tap still does that.
  await f.evaluate(() => { document.body.style.minHeight = '3000px' }); await f.touchscreen.tap(200, 740); await settle(f, 200)
  await touch('touchStart', fx + 60, fy); await settle(f, 250); const seen = []; for (let i = 1; i <= 12; i++) { const a = Math.PI / 2 + (i / 12) * 1.5 * Math.PI; await touch('touchMove', fx + 60 * Math.sin(a), fy - 60 * Math.cos(a)); await settle(f, 40); seen.push((await text(f))[0]) } await touch('touchEnd'); await settle(f, 200)
  ok('rested at the right, it goes round downwards, and the page stays', [...new Set(seen)].join('') === 'KBGQ' && (await glass(f)).length === 2 && (await f.evaluate(() => scrollY)) === 0, `${seen.join('')} ${await f.evaluate(() => scrollY)}`)
  await touch('touchStart', fx, fy + 60); for (let i = 1; i <= 8; i++) await touch('touchMove', fx, fy + 60 - i * 25); await touch('touchEnd'); await settle(f, 500); ok('a quick swipe scrolls, also with the lens there', (await f.evaluate(() => scrollY)) > 50, String(await f.evaluate(() => scrollY)))
  await f.done()

  const l = await open('radar-chart/Basic', { nogl: true, dir: 'rtl' }), lb = await l.locator(S).boundingBox(); await l.keyboard.press('Tab'); await l.keyboard.press('ArrowRight'); await settle(l, 400); g = await glass(l); ok('right to left, the right arrow still goes to the right', (await text(l)).startsWith('Kitchen') && g[0].x > lb.x + lb.width / 2 + 20, `${await text(l)} ${JSON.stringify(g)}`); await l.done()

  // Names: long ones take two lines, none lies on another, none leaves its place.
  for (const [scene, width, dir] of [['Long', 390, 'ltr'], ['Long', 320, 'rtl'], ['Long', 900, 'ltr'], ['Many', 700, 'ltr'], ['Basic', 320, 'ltr'], ['Basic', 200, 'ltr']]) {
    const q = await open(`radar-chart/${scene}`, { nogl: true, width, dir }); await q.keyboard.press('Tab'); await settle(q, 300)
    const r = await q.evaluate(() => { const box = document.querySelector('.isolate').getBoundingClientRect(), all = [...document.querySelectorAll('.isolate > div[aria-hidden]:not([data-glass-skip]) > span[dir]')].map((e) => e.getBoundingClientRect()); let laid = 0, out = 0; all.forEach((a, i) => { if (a.left < box.left - 1 || a.right > box.right + 1 || a.top < box.top - 1 || a.bottom > box.bottom + 1) out++; all.slice(i + 1).forEach((b) => { if (a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom) laid++ }) }); const cut = all.length && [...document.querySelectorAll('.isolate > div[aria-hidden]:not([data-glass-skip]) > span[dir]')].filter((e) => { const r = document.createRange(); r.selectNodeContents(e); const wide = document.createElement('span'); wide.style.cssText = 'position:absolute;white-space:nowrap;font-size:12px'; const longest = Math.max(...e.textContent.split(' ').map((w) => { wide.textContent = w; document.querySelector('.isolate').append(wide); return wide.getBoundingClientRect().width })); wide.remove(); const two = e.offsetHeight > 20; return two ? longest > e.clientWidth : e.scrollWidth > e.clientWidth + 1 && longest <= e.clientWidth }).length; const pane = document.querySelector('[data-glass-skip] .group\\/glass'); return { n: all.length, laid, out, page: document.documentElement.scrollWidth, cut, pane: [pane.querySelector('p'), ...[...pane.querySelectorAll('p')].slice(1).map((p) => p.lastElementChild)].every((p) => { const r = document.createRange(); r.selectNodeContents(p); const at = p.matches('p') ? r.getBoundingClientRect() : p.getBoundingClientRect(); return at.right <= pane.getBoundingClientRect().right + 1 && at.left >= pane.getBoundingClientRect().left - 1 }), right: pane.getBoundingClientRect().right } })
    ok(`${scene}, ${width} px, ${dir}: names apart and inside, the page no wider`, r.n > 2 && !r.laid && !r.out && !r.cut && r.pane && r.page <= width && r.right <= width + 1, JSON.stringify(r)); await q.done()
  }

  // Motion: it opens from the middle, turns round half way, and does neither under reduced motion.
  const a = await open('radar-chart/Driven', {}); const width = () => a.evaluate(() => { const n = document.querySelector('[data-mark="line 0"]').getAttribute('d').match(/-?[\d.]+/g).map(Number).filter((_, i) => i % 2 === 0); return Math.max(...n) - Math.min(...n) })
  const film = async (page, o, ms = 900) => page.evaluate(async ([o, ms]) => { const out = [], size = () => { const n = document.querySelector('[data-mark="line 0"]').getAttribute('d').match(/-?[\d.]+/g).map(Number).filter((_, i) => i % 2 === 0); return Math.max(...n) - Math.min(...n) }; window.use(o); const t = performance.now(); while (performance.now() - t < ms) { await new Promise((r) => requestAnimationFrame(r)); out.push(size()) } return out }, [o, ms])
  await settle(a, 800); const from = await width(), way1 = await film(a, { max: 40 }, 2500), to = way1.at(-1)
  ok('a new scale: it goes there over many frames', to < from / 2 && way1.filter((v) => v < from - 3 && v > to + 3).length > 3, `${from} → ${to}, ${way1.length} frames`)
  const half = await film(a, { max: 10 }, 120), mid = half.at(-1), back = await film(a, { max: 40 }, 1500); ok('turned round half way it goes on from where it is', Math.abs(back[0] - mid) < from / 3 && Math.abs(back.at(-1) - to) < 2, `${mid} → ${back[0]} → ${back.at(-1)}`)
  await a.done()
  const s = await open('radar-chart/Driven', { reduced: true }); const jump = await film(s, { max: 40 }, 500); ok('reduced motion: it is there at once', new Set(jump.slice(1).map(Math.round)).size === 1, String([...new Set(jump.slice(1).map(Math.round))])); await s.done()

  const t = await open('radar-chart/Many', { nogl: true }), took = await t.evaluate(async () => { const e = document.querySelector('[role=slider]'), r = e.getBoundingClientRect(), t = performance.now(); for (let i = 0; i < 40; i++) { e.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, pointerType: 'mouse', clientX: r.x + r.width / 2 + 60 * Math.cos(i), clientY: r.y + r.height / 2 + 60 * Math.sin(i) })); await new Promise((r) => setTimeout(r)) } return performance.now() - t }); ok('a thousand spokes: forty steps in under two seconds', took < 2000, `${Math.round(took)} ms`); await t.done()
}
