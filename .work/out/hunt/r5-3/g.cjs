const { pg, L } = require('./util.cjs')
module.exports = async ({ browser, url }) => { const T = process.argv[2]; let p = await pg(browser, url, 'host')
  await p.go('chips&c=w-full'); await p.locator('[data-h=filters]').screenshot({ path: __dirname + `/filt-${T}-a.png` })
  L(T, await p.evaluate(async () => { const box = document.querySelector('[data-h=filters]'); const at = () => [...box.querySelectorAll('[data-glass-chip]')].filter((e) => !e.inert).map((e) => { const r = e.getBoundingClientRect(); return e.textContent.slice(0, 6) + '@' + Math.round(r.left) + ',' + Math.round(r.top) + 'w' + Math.round(r.width) }).join(' '); const out = [at()], t0 = performance.now(); document.getElementById('rm').click(); while (performance.now() - t0 < 700) { await new Promise(requestAnimationFrame); out.push(Math.round(performance.now() - t0) + ': ' + at() + ' h' + box.offsetHeight) } return out.filter((x, i) => i < 8 || i % 5 === 0 || i === out.length - 1).join('\n') }))
  await p.locator('[data-h=filters]').screenshot({ path: __dirname + `/filt-${T}-b.png` })
  for (const [c, way] of [['max-w-xs', 'narrow'], ['max-w-md', 'narrow'], ['max-w-full', 'block'], ['max-w-full', 'narrow'], ['w-full', 'row'], ['', 'narrow']]) { await p.go(`max&c=${encodeURIComponent(c)}&way=${way}`, 500)
      L(T, c, '|', way, await p.evaluate(() => [...document.querySelectorAll('[data-h]')].map((h) => { const e = h.firstElementChild, r = e.getBoundingClientRect(), b = h.getBoundingClientRect(); return `${h.dataset.h}:${Math.round(r.width)}${r.right > b.right + 1 ? '!PAST' : ''}` }).join(' '))) }
  L(p.errs); await p.done()
  // the clear button of the fields, and what else is a droplet, under reduced motion
  p = await pg(browser, url, 'host', { gl: 1, reduced: 1 }); await p.go('liquid&surface=hybrid&only=input,combobox', 2500); await p.screenshot({ path: __dirname + `/redfield-${T}.png` }); await p.done() }
