// The server's page without its script against the page alive. ONLY=dock
const lib = require('../../../tools/scenes.cjs')
const look = () => { const out = []; const w = document.createTreeWalker(document.querySelector('#root'), NodeFilter.SHOW_TEXT); const seen = (e) => { for (let x = e; x && x.nodeType === 1; x = x.parentElement) { const c = getComputedStyle(x); if (c.opacity < 0.05 || c.visibility === 'hidden' || c.display === 'none') return false } return true }
  while (w.nextNode()) { const t = w.currentNode, s = t.textContent.trim(); if (!s) continue; const r = document.createRange(); r.selectNodeContents(t); const b = r.getBoundingClientRect(); if (b.width < 2 || b.height < 2 || t.parentElement.closest('script,style') || /sr-only/.test(t.parentElement.closest('[class*=sr-only]')?.className ?? '')) continue; if (!seen(t.parentElement)) continue; out.push(s.slice(0, 30) + '@' + [b.x, b.y, b.width].map(Math.round)) }
  const m = document.querySelector('main').getBoundingClientRect(); return { out, h: Math.round(m.height), over: document.documentElement.scrollWidth - innerWidth } }
if (require.main === module) lib.run('main', ['srv', 'lay'], async ({ open, ok, browser, html, settle }) => {
  let p = await open('srv/P_dock', { nogl: true }); const css = await p.evaluate(() => [...document.styleSheets].flatMap((s) => [...s.cssRules]).map((r) => r.cssText).join('')); await p.done()
  for (const d of Object.keys(html).filter((k) => k.startsWith('srv/') && new RegExp(process.env.ONLY || '.').test(k))) for (const width of (process.env.W || '390,1000').split(',').map(Number)) {
    if (html[d].startsWith('ERROR')) { ok(d, false, html[d].slice(0, 300)); break }
    const c = await browser.newContext({ viewport: { width, height: 900 }, javaScriptEnabled: false }), q = await c.newPage(); await q.setContent(`<!doctype html><html lang="en" dir="ltr" data-theme="light"><head><style>${css.replace(/<\//g, '<\\/')}</style></head><body class="bg-stage"><div id="root">${html[d]}</div></body></html>`); const a = await q.evaluate(look); if (process.env.PIC) await q.screenshot({ path: `${__dirname}/s-${d.slice(4)}-${width}.png` }); await c.close()
    const p = await open(d, { nogl: true, width, height: 900, ssr: true, wait: 1500 }); const b = await p.evaluate(look); ok(`${d} ${width}: no hydration error`, !(await p.evaluate(() => window.errs.length)), await p.evaluate(() => window.errs.join())); await p.done()
    const only = (x, y) => x.out.filter((s) => !y.out.includes(s)); const A = only(a, b), B = only(b, a)
    ok(`${d} ${width}: the server's page is the page`, !A.length && !B.length && a.h === b.h, `height ${a.h} -> ${b.h}, over ${a.over} -> ${b.over}; server only: ${A.slice(0, 8).join(' ; ')} || alive only: ${B.slice(0, 8).join(' ; ')}`)
  }
}, { ssr: true })
