// same state reached by changing, and freshly loaded: boxes and picture alike?
const fs = require('fs'), path = require('path')
const boxes = () => { const out = []; for (const el of document.querySelectorAll('body *')) { if (/^(SCRIPT|STYLE|OPTION|DEFS|MASK|HEAD)$/i.test(el.tagName) || el.closest('template')) continue; const r = el.getBoundingClientRect(); if (!r.width && !r.height) continue; const c = getComputedStyle(el); let o = 1; for (let e = el; e; e = e.parentElement) o *= +getComputedStyle(e).opacity; out.push({ k: `${el.tagName.toLowerCase()}${el.getAttribute('role') ? '[' + el.getAttribute('role') + ']' : ''} ${(el.getAttribute('aria-label') || (el.children.length ? '' : el.textContent) || '').slice(0, 24)}`, r: [r.x, r.y, r.width, r.height].map((v) => Math.round(v * 10) / 10), o: Math.round(o * 100) / 100, v: c.visibility }) } return out }
const same = async (p, a, b) => p.evaluate(async ([a, b]) => { const im = async (s) => { const i = new Image(); i.src = 'data:image/png;base64,' + s; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const x = c.getContext('2d'); x.drawImage(i, 0, 0); return x.getImageData(0, 0, i.width, i.height) }; const [x, y] = [await im(a), await im(b)]; let n = 0, hard = 0, l = 1e9, t = 1e9, r = 0, d = 0; for (let i = 0; i < x.data.length; i += 4) { const m = Math.max(Math.abs(x.data[i] - y.data[i]), Math.abs(x.data[i + 1] - y.data[i + 1]), Math.abs(x.data[i + 2] - y.data[i + 2])); if (m > 12) { n++; if (m > 40) hard++; const q = i / 4, X = q % x.width, Y = (q / x.width) | 0; l = Math.min(l, X); t = Math.min(t, Y); r = Math.max(r, X); d = Math.max(d, Y) } } return { n, hard, at: n ? [l, t, r, d] : null } }, [a.toString('base64'), b.toString('base64')])
const rest = async (p, ms) => p.waitForTimeout(ms)
const T0 = Date.now()
module.exports = (file, { open, ok }) => {
  const L = {}
  const url = (scene, s) => `${file}/${scene}/${encodeURIComponent(JSON.stringify(s))}`
  const split = (st) => { const page = {}, own = {}; for (const [k, v] of Object.entries(st)) k[0] === '@' ? (page[k.slice(1)] = v) : (own[k] = v); return [page, own] }
  L.open = (scene, st = {}, o = {}) => { const [pg, own] = split(st); return open(url(scene, own), { nogl: false, height: 540, width: 680, quiet: true, ...o, ...pg }) }
  L.put = async (p, st) => { const [pg, own] = split(st); if (pg.width || pg.height) { const v = p.viewportSize(); await p.setViewportSize({ width: pg.width ?? v.width, height: pg.height ?? v.height }) } await p.evaluate(([pg, own]) => { const r = document.documentElement; if (pg.dir) r.dir = pg.dir; if (pg.lang) r.lang = pg.lang; if (pg.theme) r.dataset.theme = pg.theme; if (Object.keys(own).length) window.put(own) }, [pg, own]) }
  L.snap = async (p) => ({ b: await p.evaluate(boxes), s: await p.screenshot() })
  L.cmp = async (p, name, a, b, lim = 400) => {
    const bad = []; if (a.b.length !== b.b.length) bad.push(`count ${a.b.length}/${b.b.length}: ` + (() => { const c = (l) => l.reduce((m, x) => ((m[x.k] = (m[x.k] ?? 0) + 1), m), {}), [x, y] = [c(a.b), c(b.b)]; return [...new Set([...Object.keys(x), ...Object.keys(y)])].filter((k) => x[k] !== y[k]).slice(0, 6).map((k) => `${k}:${x[k] ?? 0}/${y[k] ?? 0}`).join(' ; ') })())
    else a.b.forEach((x, i) => { const y = b.b[i]; if (x.k !== y.k || x.r.some((v, j) => Math.abs(v - y.r[j]) > 1) || Math.abs(x.o - y.o) > 0.02 || x.v !== y.v) bad.push(`${x.k} ${x.r} o${x.o} ${x.v} | ${y.k} ${y.r} o${y.o} ${y.v}`) })
    const d = await same(p, a.s, b.s); const good = !bad.length && d.n < lim
    ok(((Date.now()-T0)/1000|0)+'s '+name, good, good ? `px ${d.n}` : `px ${d.n} hard ${d.hard} at ${d.at} | ${bad.length} boxes: ${bad.slice(0, 4).join('  //  ')}`.slice(0, 900))
    if (!good || process.env.KEEP) { const f = path.join(__dirname, 'x-' + name.replace(/[^\w]+/g, '-')); fs.writeFileSync(f + '-a.png', a.s); fs.writeFileSync(f + '-b.png', b.s) }
    return good
  }
  // steps: [patch, wait ms] …; `then`: what a hand does in both at the end
  L.case = async (name, scene, from, steps, { wait = 2200, then, o, lim } = {}) => {
    if (process.env.ONLY && !name.match(process.env.ONLY)) return
    try {
      let st = { ...from }; for (const [x] of steps) if (typeof x !== 'function') st = { ...st, ...x }
      const [p, q] = await Promise.all([L.open(scene, from, o), L.open(scene, st, o)])
      for (const [x, ms] of steps) { if (typeof x === 'function') await x(p); else await L.put(p, x); await rest(p, ms) }
      if (then) { await then(p); await then(q); await rest(q, wait) } for (const w of [p, q]) { await w.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))); await rest(w, 1200) }
      const [a, b] = [await L.snap(p), await L.snap(q)]; await L.cmp(q, name, a, b, lim)
      if (p.errs.length) ok(name + ': console', false, p.errs.slice(0, 2).join(' | ').slice(0, 400)); await p.done(); await q.done()
    } catch (e) { ok(name + ': ran', false, e.message.slice(0, 400)) }
  }
  return L
}
