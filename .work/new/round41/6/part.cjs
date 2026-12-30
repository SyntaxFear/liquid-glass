module.exports = async ({ open, ok }) => { const out = {}
 for (const width of [1280, 390]) { const p = await open('part/Parts', { nogl: true, width, height: 1100, quiet: true }); const L = await p.evaluate(() => window.L)
  const K = 'brand links group link end small actions cgroup ctoggle cslider cbutton ctile plain block lang button'.split(' ')
  for (const c of ['', ...L]) { const row = []; for (const k of K) { await p.evaluate(([a, b]) => window.put(a, b), [k, c]); await p.waitForTimeout(40)
    row.push(await p.evaluate((k) => { const x = document.querySelector('.x-' + k); if (!x) return k + ':gone'; const b = x.getBoundingClientRect(), s = getComputedStyle(x), P = x.offsetParent?.getBoundingClientRect() ?? { left: 0, top: 0 }; return `${k}:${s.display === 'none' ? '-' : s.position.slice(0, 3) + ' ' + Math.round(b.left - P.left) + ',' + Math.round(b.top-P.top) + ' ' + Math.round(b.width) + 'x' + Math.round(b.height)}${document.documentElement.scrollWidth > innerWidth ? ' WIDER' : ''}` }, k)) }
   console.log(`${width} "${c}" ` + row.join(' | ')) }
  await p.done() } ok('done', true) }