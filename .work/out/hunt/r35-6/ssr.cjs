const lib = require('../../../tools/scenes.cjs')
if (require.main === module) lib.run('main', ['ssr'], async ({ open, ok, browser, html, settle }) => {
  let p = await open('ssr/Tilt', { nogl: true }); const css = await p.evaluate(() => [...document.styleSheets].flatMap((s) => [...s.cssRules]).map((r) => r.cssText).join('')); await p.done()
  const look = () => [...document.querySelectorAll('body *')].filter((e) => !e.closest('script,style,svg svg *') && e.childNodes.length && [...e.childNodes].some((n) => n.nodeType === 3 && n.data.trim()) || ['BUTTON','INPUT'].includes(e.tagName) || (e.matches('svg'))).map((e) => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); let o = 1; for (let x = e; x; x = x.parentElement) o *= +getComputedStyle(x).opacity; return { t: e.tagName + ':' + (e.value ?? e.textContent).trim().slice(0, 24), x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height), v: s.visibility !== 'hidden' && r.width > 1 && o > 0.02 } })
  const names = Object.keys(html).map((k) => k.slice(4)).filter((n) => !process.env.ONLY || process.env.ONLY.split(',').includes(n))
  for (const n of names) for (const width of [390, 1000]) {
    if (html['ssr/' + n].startsWith('ERROR')) { ok(n + ' renders on a server', false, html['ssr/' + n].slice(0, 300)); continue }
    const c = await browser.newContext({ viewport: { width, height: 800 }, javaScriptEnabled: true }), q = await c.newPage()
    await q.setContent(`<!doctype html><html lang="en" data-theme="light"><head><style>${css}</style></head><body class="bg-stage"><div id="root">${html['ssr/' + n]}</div></body></html>`); await q.waitForTimeout(700)
    const a = await q.evaluate(look); if (width === 390) await q.screenshot({ path: `${__dirname}/s-${n}.png`, fullPage: true }); await c.close()
    p = await open('ssr/' + n, { nogl: true, width, height: 800, ssr: true, wait: 1200 }); const e = await p.evaluate(() => window.errs); ok(`${n} ${width}: hydrated without a word`, !e.length, e.join('|').slice(0, 300)); const b = await p.evaluate(look); await p.done()
    const d = []; const key = (l) => { const m = {}; return l.map((o) => { m[o.t] = (m[o.t] || 0) + 1; return [o.t + '#' + m[o.t], o] }) }, B = new Map(key(b)), A = new Map(key(a))
    for (const [k, o] of A) { const z = B.get(k); if (!z) d.push('gone ' + k + (o.v ? ' (was seen)' : '')); else if (o.v !== z.v || ['x', 'y', 'w', 'h'].some((s) => Math.abs(o[s] - z[s]) > 1)) d.push(`${k} ${[o.x, o.y, o.w, o.h, o.v]} -> ${[z.x, z.y, z.w, z.h, z.v]}`) }
    for (const k of B.keys()) if (!A.has(k)) d.push('new ' + k + (B.get(k).v ? ' seen' : ''))
    console.log(n, width, d.length ? d.slice(0, 14).join('\n    ') : 'same')
  }
}, { ssr: true })
