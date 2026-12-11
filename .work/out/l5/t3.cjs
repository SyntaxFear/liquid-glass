const { pg, L } = require('../hunt/r5-3/util.cjs')
module.exports = async ({ browser, url }) => { const T = process.argv[2]
  const size = (p) => p.evaluate(() => [...document.querySelectorAll('[data-h]')].map((h) => { const e = h.firstElementChild, r = e.getBoundingClientRect(), b = h.getBoundingClientRect(), n = [...h.children].at(-1).getBoundingClientRect(); return `${h.dataset.h}:${Math.round(r.width)}x${Math.round(r.height)}${Math.max(r.right, n.right) > b.right + 1 ? '!PAST' : ''}` }).join(' '))
  const p = await pg(browser, url, 'host', { viewport: { width: 900, height: 900 } })
  for (const c of ['w-full', 'w-1/2', 'max-w-xs', 'max-w-full', '', 'w-40', 'w-full shrink-0']) for (const way of ['block', 'row', 'narrow']) { await p.go(`max&c=${encodeURIComponent(c)}&way=${way}`, 500); L(T, c, '|', way, await size(p)) }
  for (const c of ['max-w-xs', 'max-w-full', 'w-full', '']) for (const way of ['block', 'row', 'narrow']) { await p.goto(`${url}index.html?strict=1&d=more&c=${c}&way=${way}`); await p.waitForTimeout(900); L(T, 'more', c, '|', way, await size(p)) }
  for (const c of ['w-full', 'max-w-xs', '', 'w-full h-14!']) { await p.goto(`${url}index.html?strict=1&d=low&c=${encodeURIComponent(c)}`); await p.waitForTimeout(900); L(T, 'low', c, '|', await size(p)) }
  L(p.errs); await p.context().close() }
