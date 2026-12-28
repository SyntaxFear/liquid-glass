// Masonry Grid: which column each one is in, how far down, and that it closes up whatever changes.
module.exports = async ({ open, ok, settle }) => {
  const S = JSON.stringify
  /** For each: its column from the left, its top, its height; and how far apart those over each other are. */
  const at = (p) => p.evaluate(() => { const g = document.querySelector('[data-masonry-grid]'), b = g.getBoundingClientRect(), all = [...g.children].filter((e) => getComputedStyle(e).position !== 'absolute').map((e) => ({ r: e.getBoundingClientRect(), n: e.dataset.n })), lefts = [...new Set(all.map(({ r }) => Math.round(r.left - b.left)))].sort((x, y) => x - y), cols = lefts.map((l) => all.filter(({ r }) => Math.round(r.left - b.left) === l).sort((x, y) => x.r.top - y.r.top)); return { draw: cols.map((c) => c.map((x) => x.n).join('')).join('|'), gaps: [...new Set(cols.flatMap((c) => c.slice(1).map((x, i) => Math.round(x.r.top - c[i].r.bottom))))], tops: cols.map((c) => Math.round(c[0].r.top - b.top)), count: getComputedStyle(g).gridTemplateColumns.split(' ').length, tail: Math.round(b.bottom - Math.max(...all.map(({ r }) => r.bottom))), wide: Math.round(all[0]?.r.width ?? 0), page: document.documentElement.scrollWidth - innerWidth } })
  let p = await open('masonry-grid/Driven', { nogl: true, width: 700 }), a = await at(p)
  ok('id, data and ref arrive', await p.evaluate(() => window.el === document.getElementById('mine') && window.el.dataset.mine === ''))
  ok('each under the shortest column, as far apart as you say, and as high as the longest', a.draw === '0|13|24' && S(a.gaps) === '[10]' && S(a.tops) === '[0,0,0]' && a.tail === 0, S(a))
  const set = async (heights, wait = 80) => { await p.evaluate((h) => window.set(h), heights); await settle(p, wait); return at(p) }
  a = await set([100, 100, 100, 50, 60, 70]); ok('all of one height: from left to right', a.draw === '03|14|25', S(a))
  a = await set([100, 40, 80, 50, 60, 30, 30]); ok('more come', a.draw === '05|136|24' || a.gaps.length === 1, S(a))
  a = await set([-1, 40, 80, 50, 60]); ok('one goes: it closes up', a.draw === '14|2|3' && S(a.gaps) === '[10]', S(a))
  a = await set([100, 200, 80, 50, 60]); ok('one grows by itself: all find their place anew', a.draw === '04|1|23', S(a))
  // Under a hand, or with the focus in it, nothing jumps to another column.
  await set([100, 40, 80, 50, 60]); await p.locator('[data-n="1"]').hover(); a = await set([100, 200, 80, 50, 60]); ok('one grows under the pointer: every one stays in its column', a.draw === '0|13|24' && S(a.gaps) === '[10]', S(a))
  await p.mouse.move(1, 700); await settle(p, 50); await p.locator('[data-n="1"]').focus(); a = await set([100, 260, 80, 50, 60]); ok('one grows that has the focus: the same', a.draw === '0|13|24' && S(a.gaps) === '[10]', S(a)); await p.evaluate(() => document.activeElement.blur())
  a = await set([100, 261, 80, 50, 60]); ok('and the next change by itself puts it right', a.draw === '04|1|23', S(a))
  await set([100, 40, 80, 50, 60]); await p.locator('[data-n="0"]').hover(); a = await set([-1, 40, 80, 50, 60]); ok('taken away under the pointer: the others stay in their columns', a.draw === '13|24' && a.gaps.length === 1, S(a)); await p.mouse.move(1, 700)
  await set([100, 40, 80, 50, 60]); for (const [width, count] of [[500, 2], [300, 1], [1000, 4], [700, 3]]) { await p.setViewportSize({ width, height: 700 }); await settle(p, 120); a = await at(p); ok(`${width} px: ${count} of them`, a.count === count && a.gaps.every((g) => g === 10) && a.page <= 0 && a.tail === 0, S(a)) }
  await p.evaluate(() => window.use({ columns: 2 })); await settle(p, 80); a = await at(p); ok('`columns` 2: at most two, and as wide as there is room', a.count === 2 && a.wide > 300 && a.gaps.every((g) => g === 10), S(a))
  await p.evaluate(() => window.use({ columns: NaN, columnWidth: -4 })); await settle(p, 80); a = await at(p); ok('NaN and below 0: as if you had said nothing', a.count === 2, S(a))
  await p.evaluate(() => window.use({ className: 'gap-8' })); await settle(p, 80); a = await at(p); ok('another gap', S(a.gaps) === '[32]', S(a))
  await p.evaluate(() => window.use({ className: 'w-60', columnWidth: 500 })); await settle(p, 80); a = await at(p); ok('a column that is wider than the grid: as wide as it', a.count === 1 && a.wide === 240 && a.page <= 0, S(a)); await p.done()

  p = await open('masonry-grid/Late', { nogl: true, width: 700 }); await p.evaluate(async () => { for (const img of document.querySelectorAll('[data-late]')) { img.src = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='${img.dataset.late}'/%3E`; await new Promise((r) => setTimeout(r, 60)) } }); await settle(p, 200); a = await at(p); ok('pictures that load late', a.draw === '0|1|23' && a.gaps.length === 1 && a.gaps[0] === 12, S(a)); await p.done()
  p = await open('masonry-grid/Driven', { nogl: true, width: 700, dir: 'rtl' }); a = await at(p); ok('right to left: the first at the right', a.draw === '24|13|0', S(a)); await p.done()
  p = await open('masonry-grid/Crowd', { nogl: true }); a = await at(p); const slow = await p.evaluate(async () => { const g = document.querySelector('[data-masonry-grid]'), t = performance.now(), n = 5; for (let i = 0; i < n; i++) { g.children[0].style.height = 60 + i * 40 + 'px'; await new Promise((r) => requestAnimationFrame(() => setTimeout(r))) } return (performance.now() - t) / n }); await settle(p, 100); ok('a thousand: one that grows costs less than 60 ms', slow < 60 && S((await at(p)).gaps) === '[12]', slow.toFixed(1) + ' ms'); await p.done()
  p = await open('masonry-grid/Basic', { nogl: true, in: 'Accordion' }); a = await at(p); ok('opened in an accordion it has its place', a.tail <= 1 && a.gaps.every((g) => g === 12), S(a)); await p.done()
  p = await open('masonry-grid/Basic', { ssr: true, nogl: true, width: 700, quiet: true }); a = await at(p); ok('after the server\'s page', a.tail === 0 && !p.errs.length, S(a)); await p.done()
}
