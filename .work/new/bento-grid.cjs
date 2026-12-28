// Bento Grid: how many columns by its own room, what a tile takes of them, and that no gap is left where it is narrow.
module.exports = async ({ open, ok, settle }) => {
  const S = JSON.stringify
  /** The board as a drawing: a letter for each tile in each cell, '.' for a gap. */
  const draw = (p) => p.evaluate(() => { const g = document.querySelector('[data-bento-grid]>div'), s = getComputedStyle(g), cols = s.gridTemplateColumns.split(' ').map(parseFloat), rows = s.gridTemplateRows.split(' ').map(parseFloat), gap = parseFloat(s.columnGap), b = g.getBoundingClientRect(), out = []; let y = b.top; for (const h of rows) { let x = b.left, row = ''; for (const c of cols) { const i = [...g.children].findIndex((t) => { const r = t.getBoundingClientRect(); return x + c / 2 > r.left && x + c / 2 < r.right && y + h / 2 > r.top && y + h / 2 < r.bottom }); row += i < 0 ? '.' : 'abcdefghijklmnop'[i]; x += c + gap } out.push(row); y += h + gap } return out.join('/') })
  let p = await open('bento-grid/Driven', { nogl: true, width: 1000 })
  const set = async (tiles) => { await p.evaluate((t) => window.set(t), tiles); await settle(p, 60); return draw(p) }
  const own = await p.evaluate(() => { const e = document.getElementById('mine'); return [window.el === e, e.style.marginTop, !!window.el] }); ok('id, style and ref arrive', own.every(Boolean), S(own))
  const A = (across, down) => ({ ...(across ? { across } : {}), ...(down ? { down } : {}) })
  const lunch = [A(2, 2), A(), A(), A(2)]
  let d = await set(lunch); ok('four columns', d === 'aabc/aadd', d); ok('a tile has its ref and its data', await p.evaluate(() => window.tile?.dataset.n === '0'))
  d = await set([A(2), A(3), A(), A()]); ok('later tiles move up into the gaps', d === 'aacd/bbb.', d)
  d = await set([A(4), A(4, 3)]); ok('as wide as the board', d === 'aaaa/bbbb/bbbb/bbbb', d)
  await p.evaluate(() => window.use({ columns: 3 })); d = await set(lunch); ok('three columns', d === 'aab/aac/dd.', d)
  await p.evaluate(() => window.use({ columns: 2 })); d = await set([A(4), A(1, 3), A()]); ok('`columns` 2: 4 across is 2, three rows stay three, and no gap is left either', d === 'aa/bc/bc/bc', d); await p.evaluate(() => window.use({}))
  await p.setViewportSize({ width: 560, height: 800 }); await settle(p, 100)
  // Narrow, on purpose every shape of end: no gap may be left.
  const shapes = { lunch, 'three': [A(), A(), A()], 'one': [A()], 'one tall': [A(1, 2)], 'tall, then one': [A(1, 2), A()], 'one, then tall': [A(), A(1, 3)], 'wide and one': [A(2), A(), A(3)], 'two tall, one': [A(1, 2), A(1, 2), A()], 'one, wide, tall': [A(), A(2), A(1, 2)], 'tall, wide, one, one, one': [A(1, 2), A(2), A(), A(), A()] }
  for (const [name, tiles] of Object.entries(shapes)) { d = await set(tiles); ok(`narrow, ${name}: two columns and no gap`, d.split('/').every((r) => r.length === 2 && !r.includes('.')) && tiles.every((_, i) => d.includes('abcdefgh'[i])), d) }
  let bad = []; let seed = 7; const rnd = (n) => (seed = (seed * 16807) % 2147483647) % n
  for (let k = 0; k < 60; k++) { const tiles = Array.from({ length: 1 + rnd(9) }, () => A(1 + rnd(3), 1 + rnd(3))); d = await set(tiles); if (d.includes('.') || !tiles.every((_, i) => d.includes('abcdefghijkl'[i]))) bad.push(S(tiles) + d) } ok('narrow, sixty boards at random: no gap', !bad.length, bad.slice(0, 2).join(' '))
  await set([A(), A(), A()]); d = await set([A(), A()]); ok('one goes: what had stretched is itself again', d === 'ab', d)
  await p.setViewportSize({ width: 1000, height: 800 }); await settle(p, 100); d = await set([A(), A(), A()]); ok('wide again: nothing stretches', d === 'abc.', d)
  await p.setViewportSize({ width: 390, height: 800 }); await settle(p, 100); d = await set([A(4), A(1, 3), A()]); ok('a phone: one column, and words are as high as one row', d === 'a/b/c', d)
  // By its own room, and not by the window.
  await p.setViewportSize({ width: 1000, height: 800 }); await p.evaluate(() => window.use({ className: 'w-80' })); d = await set(lunch); ok('w-80 in a wide window: one column', d === 'a/b/c/d', d); await p.done()

  p = await open('bento-grid/Room', { nogl: true, width: 1000 })
  const room = await p.evaluate(() => { const [a, b] = document.querySelector('[data-bento-grid]>div').children, words = a.lastElementChild, m = a.querySelector('img').parentElement, s = getComputedStyle(words), r = a.getBoundingClientRect(), i = a.querySelector('img').getBoundingClientRect(), mb = getComputedStyle(b.querySelector('[class*=overflow-clip]')); return { gap: getComputedStyle(a.parentElement).columnGap, top: s.paddingTop, side: s.paddingLeft, corner: getComputedStyle(a).borderTopLeftRadius, h: Math.round(r.height), img: Math.round(i.width - r.width), fits: Math.round(i.height - m.offsetHeight), bottom: mb.borderBottomLeftRadius, full: b.offsetHeight - b.querySelector('[class*=overflow-clip]').offsetHeight } })
  ok('gap, room, corners and pictures of yours', room.gap === '24px' && room.top === '8px' && room.side === '40px' && room.corner === '8px' && room.h === 176 && Math.abs(room.img) <= 2 && room.fits === 0 && room.bottom === '20px' && room.full <= 2, S(room)); await p.done()
  p = await open('bento-grid/Long', { nogl: true, width: 1000 }); const cut = await p.evaluate(() => [...document.querySelectorAll('[data-across]')].map((t) => [t.scrollHeight - t.clientHeight, t.scrollWidth - t.clientWidth, t.querySelector('[class*=overflow-clip]')?.offsetHeight])); ok('much in it: the row grows, nothing is cut, the picture keeps its 96 px', cut.every(([h, x, m]) => h <= 1 && x <= 1 && (m ?? 96) >= 96), S(cut)); await p.done()
  p = await open('bento-grid/Basic', { nogl: true, width: 1000 }); await p.keyboard.press('Tab'); ok('what is in a tile can be reached', (await p.evaluate(() => document.activeElement.textContent)) === 'A button'); await p.done()
  p = await open('bento-grid/Basic', { nogl: true, width: 390 }); d = await draw(p); ok('a phone: a picture keeps two rows', d === 'a/a/b/c/d', d); await p.done()
  p = await open('bento-grid/Driven', { nogl: true, width: 560, dir: 'rtl' }); d = await set([A(), A(), A()]); ok('right to left: from the right', d === 'ba/cc', d); await p.done()
}
