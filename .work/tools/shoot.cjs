// node shoot.cjs <tree> <demo id> [<demo id> …]   → out/<tree>/<demo>.png: light, dark, phone, no WebGL, in one sheet; and the automatic checks.
const L = require('./lib.cjs'), path = require('path'), fs = require('fs')
const [t, ...ids] = process.argv.slice(2)
const AUDIT = () => {
  const bad = [], seen = (e) => e.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && e.getClientRects().length
  const name = (e) => (e.getAttribute('aria-label') || (e.getAttribute('aria-labelledby') || '').split(' ').map((i) => document.getElementById(i)?.textContent ?? '').join('') || (e.labels && [...e.labels].map((l) => l.textContent).join('')) || e.textContent || e.title || e.querySelector('img[alt]')?.alt || '').trim()
  for (const e of document.querySelectorAll('button,a[href],input:not([type=hidden]),select,textarea,[role=button],[role=slider],[role=checkbox],[role=radio],[role=switch],[role=combobox],[role=tab],[role=menuitem],[role=progressbar],[role=dialog],[role=listbox],[role=grid],[role=tree],[role=toolbar],[role=meter],[role=spinbutton]')) if (seen(e) && !e.closest('[aria-hidden=true]') && !name(e)) bad.push('no name: ' + e.outerHTML.slice(0, 140))
  const ids = {}; for (const e of document.querySelectorAll('[id]')) ids[e.id] = (ids[e.id] ?? 0) + 1
  for (const [i, n] of Object.entries(ids)) if (n > 1) bad.push(`id twice: ${i}`)
  for (const a of ['aria-labelledby', 'aria-controls', 'aria-describedby']) for (const e of document.querySelectorAll(`[${a}]`)) for (const i of e.getAttribute(a).split(' ')) if (i && !document.getElementById(i) && !(a === 'aria-controls' && e.getAttribute('aria-expanded') !== 'true')) bad.push(`${a} → nothing: ${i} on ${e.outerHTML.slice(0, 80)}`)
  if (document.documentElement.scrollWidth > innerWidth + 1) bad.push(`page is ${document.documentElement.scrollWidth}px wide in ${innerWidth}`)
  for (const e of document.querySelectorAll('[data-stage] button,[data-stage] a[href],[data-stage] input:not([type=hidden])')) { const r = e.getBoundingClientRect(); if (seen(e) && !e.closest('[aria-hidden=true]') && r.width > 1 && (r.width < 20 || r.height < 20) && getComputedStyle(e).position !== 'absolute') bad.push(`small target ${Math.round(r.width)}×${Math.round(r.height)}: ${name(e).slice(0, 40)}`) }
  // Words on plain ground: 4.5:1 (3:1 from 24 px, or 18.7 px bold). Words on glass or over a picture are not judged here.
  const px = document.createElement('canvas').getContext('2d', { willReadFrequently: true }), rgba = (c) => { px.clearRect(0, 0, 1, 1); px.fillStyle = c; px.fillRect(0, 0, 1, 1); const d = px.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255] }
  const lum = ([r, g, b]) => { const f = (v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b) }, over = (a, b) => [0, 1, 2].map((i) => a[i] * a[3] + b[i] * (1 - a[3])).concat(1)
  const w = document.createTreeWalker(document.querySelector('main'), NodeFilter.SHOW_TEXT), said = new Set()
  while (w.nextNode()) { const n = w.currentNode, e = n.parentElement; if (!n.data.trim() || !seen(e) || e.closest('[data-glass-host],[data-glass-popup],[aria-hidden=true],:disabled,[data-disabled],[aria-disabled=true],canvas')) continue
    let ground = [255, 255, 255, 1], stack = [], o = 1; for (let x = e; x; x = x.parentElement) { const s = getComputedStyle(x); stack.push(rgba(s.backgroundColor)); o *= +s.opacity; if (s.backgroundImage !== 'none') { stack = null; break } } if (!stack) continue
    for (const c of stack.reverse()) ground = over(c, ground); const s = getComputedStyle(e), c = rgba(s.color); if (!c[3]) continue /* clear on purpose: the words are in a picture under it */; c[3] *= o; const a = lum(over(c, ground)), b = lum(ground), k = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05), z = parseFloat(s.fontSize), need = z >= 24 || (z >= 18.66 && +s.fontWeight >= 700) ? 3 : 4.5; const key = `${s.color}${ground}`; if (k < need - 0.05 && !said.has(key)) { said.add(key); bad.push(`contrast ${k.toFixed(2)} "${n.data.trim().slice(0, 30)}"`) } if (z < 10) bad.push(`text ${z}px "${n.data.trim().slice(0, 30)}"`) }
  return bad
}
L.run(t, async ({ open, ok, browser }) => {
  const dir = path.join(L.WORK, 'out', t); fs.mkdirSync(dir, { recursive: true })
  for (let i = 0; i < ids.length; i += 2) await Promise.all(ids.slice(i, i + 2).map(async (d) => {
    const pics = []
    for (const [n, o] of [['light', {}], ['dark', { theme: 'dark' }], ['phone', { phone: true }], ['no WebGL', { nogl: true }]]) { const p = await open(d, o); const f = path.join(dir, `.${d}-${n.replace(' ', '')}.png`); const bad = await p.evaluate(AUDIT); ok(`${d} ${n}: audit`, !bad.length, bad.slice(0, 8).join(' | ')); await p.locator('main').screenshot({ path: f }); pics.push([`${d} · ${n}`, f]); await p.context().close() }
    await L.montage(browser, path.join(dir, `${d}.png`), 4, 560, pics); pics.forEach(([, f]) => fs.rmSync(f)); console.log('picture:', path.join(dir, `${d}.png`))
  }))
})
