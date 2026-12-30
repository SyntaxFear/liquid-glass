// What a page looks like after it changed, beside the same state freshly loaded.
const fs = require('fs'), path = require('path')
const boxes = (p) => p.evaluate(() => { const col = (v) => { const m = /srgb ([\d.]+) ([\d.]+) ([\d.]+)(?: \/ ([\d.]+))?/.exec(v); return m ? `rgb(${[1, 2, 3].map((i) => Math.round(m[i] * 255)).join(', ')})${m[4] && m[4] < 0.99 ? m[4] : ''}` : v }; return [...document.querySelectorAll('[data-rig], [data-rig] *, body > :not(#root):not(script), body > :not(#root):not(script) *')].filter((e) => !/^(STYLE|SCRIPT|CANVAS)$/.test(e.tagName) && !e.closest('.sr-only')).map((e) => { const r = e.getBoundingClientRect(), c = getComputedStyle(e); return [e.tagName.toLowerCase() + (e.dataset.slot ? '.' + e.dataset.slot : '') + '#' + (e.getAttribute('class') || '').slice(0, 40), [r.x, r.y, r.width, r.height].map((v) => Math.round(v * 2) / 2).join(' '), Math.round(c.opacity * 100) / 100, col(c.color), col(c.backgroundColor), c.visibility, e.children.length ? '' : (e.textContent || '').slice(0, 30), e.dataset.glassTone ?? '', e.tagName === 'path' ? (e.getAttribute('d') || '').slice(0, 120) : '', e.disabled ? 'off' : ''] }) })
const cmp = async (p, a, b) => p.evaluate(async ([a, b]) => { const get = async (u) => { const i = await createImageBitmap(await (await fetch('data:image/png;base64,' + u)).blob()), k = new OffscreenCanvas(i.width, i.height), x = k.getContext('2d'); x.drawImage(i, 0, 0); return x.getImageData(0, 0, i.width, i.height) }; const A = await get(a), B = await get(b); let n = 0, x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1; for (let i = 0; i < A.data.length; i += 4) if (Math.max(Math.abs(A.data[i] - B.data[i]), Math.abs(A.data[i + 1] - B.data[i + 1]), Math.abs(A.data[i + 2] - B.data[i + 2])) > 24) { n++; const q = i / 4, x = q % A.width, y = (q / A.width) | 0; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y) } return { n, at: [x0, y0, x1, y1] } }, [a.toString('base64'), b.toString('base64')])
const calm = async (p, least) => { await p.waitForTimeout(least); let was = '', n = 0; for (let i = 0; i < 12; i++) { const now = JSON.stringify(await boxes(p)); if (now === was) { if (++n > 1) return } else n = 0; was = now; await p.waitForTimeout(450) } }
exports.calm = calm
/** same(p, name, { after: runs on the fresh one, rest }) */
exports.same = (ok) => async (p, name, { after, rest = 1300, keep, px = 60 } = {}) => {
  await p.mouse.move(2, 2); await calm(p, rest); const b1 = await boxes(p), s1 = await p.screenshot()
  await p.evaluate(() => window.mount(false)); await p.waitForTimeout(150); await p.evaluate(() => window.mount(true)); if (after) await after(); await calm(p, rest)
  const b2 = await boxes(p), s2 = await p.screenshot(), d = await cmp(p, s1, s2), off = []
  if (b1.length !== b2.length) off.push(`parts ${b1.length} -> fresh ${b2.length}`)
  else b1.forEach((x, i) => { const y = b2[i]; if (JSON.stringify(x) !== JSON.stringify(y)) off.push(x[0] + ': ' + x.map((v, k) => (k && v !== y[k] ? v + ' => ' + y[k] : '')).filter(Boolean).join(' ; ')) })
  const bad = off.length || d.n > px; const f = name.replace(/\W+/g, '-')
  if (bad || keep) { fs.writeFileSync(path.join(__dirname, '..', f + '-1.png'), s1); fs.writeFileSync(path.join(__dirname, '..', f + '-2.png'), s2) }
  ok(name, !bad, bad ? `${d.n} px at ${d.at}; ${off.length} off: ${off.slice(0, 5).join(' | ')}` : `${d.n} px`)
}
exports.put = (p, o) => p.evaluate((o) => window.put(new Function('return (' + o + ')')()), typeof o === 'string' ? o : JSON.stringify(o))
exports.page = (p, o) => p.evaluate((o) => window.page(o), o)
exports.html = (p, o) => p.evaluate((o) => { const r = document.documentElement; if (o.dir) r.dir = o.dir; if (o.lang) r.lang = o.lang; if (o.theme) r.dataset.theme = o.theme }, o)
exports.cmp = cmp
