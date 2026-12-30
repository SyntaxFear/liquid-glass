const cp = require('child_process'), path = require('path')
/** boxes of all that shows, in document coordinates */
exports.boxes = (p) => p.evaluate(() => { const out = []; for (const el of document.querySelectorAll('#root *, body > *:not(#root) *')) { if (['PATH','CIRCLE','G','STYLE','SCRIPT'].includes(el.tagName.toUpperCase())) continue; const r = el.getBoundingClientRect(), s = getComputedStyle(el); if (!r.width || !r.height || s.visibility === 'hidden') continue
  const own = [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.data).join('').trim().slice(0, 30)
  out.push([el.tagName.toLowerCase(), own || el.getAttribute('aria-label') || el.dataset.slot || '', Math.round(r.left + scrollX), Math.round(r.top + scrollY), Math.round(r.width), Math.round(r.height), s.color, +(+s.opacity).toFixed(2), s.backgroundColor].join('|')) } return out })
exports.diffBoxes = (a, b) => { const A = new Map(), B = new Map(); for (const x of a) A.set(x, (A.get(x) ?? 0) + 1); for (const x of b) B.set(x, (B.get(x) ?? 0) + 1); return { gone: a.filter((x) => (B.get(x) ?? 0) < A.get(x)), extra: b.filter((x) => (A.get(x) ?? 0) < B.get(x)) } }
const py = `import sys\nfrom PIL import Image, ImageChops\na=Image.open(sys.argv[1]).convert('RGB');b=Image.open(sys.argv[2]).convert('RGB')\nif a.size!=b.size: print('size',a.size,b.size);sys.exit()\nd=ImageChops.difference(a,b).convert('L').point(lambda v:255 if v>14 else 0);n=sum(1 for v in d.getdata() if v)\nprint(n,d.getbbox())\nw=Image.new('RGB',(a.width*3,a.height));w.paste(a,(0,0));w.paste(b,(a.width,0));w.paste(d.convert('RGB'),(a.width*2,0));w.save(sys.argv[3])`
exports.pixels = (a, b, o) => cp.spawnSync('python3', ['-c', py, a, b, o], { encoding: 'utf8' }).stdout.trim() 
exports.count = (p) => p.evaluate(() => { window.pics = window.draws = 0; for (const [k, v] of [['texImage2D', 'pics'], ['texSubImage2D', 'pics'], ['drawArrays', 'draws']]) { const f = WebGL2RenderingContext.prototype[k]; WebGL2RenderingContext.prototype[k] = function (...a) { window[v]++; return f.apply(this, a) } } })
exports.idle = async (p, ms = 2000) => { await p.evaluate(() => { window.pics = window.draws = 0 }); await p.waitForTimeout(ms); return p.evaluate(() => [window.pics, window.draws]) }
/** The page as it is against the same loaded fresh with `seed`. */
exports.compare = async (open, p, d, o, seed, name, after) => {
  const P = path.join(__dirname, name), top = await p.evaluate(() => { document.activeElement?.blur?.(); scrollTo(0, 0) })
  await p.mouse.move(1, 1); await p.waitForTimeout(2000)
  const a = await exports.boxes(p); await p.screenshot({ path: P + '-1.png' })
  const q = await open(`${d}&seed=${encodeURIComponent(JSON.stringify(seed))}`, o); if (after) await after(q); await q.evaluate(() => { document.activeElement?.blur?.(); scrollTo(0, 0) }); await q.mouse.move(1, 1); await q.waitForTimeout(3500)
  const b = await exports.boxes(q); await q.screenshot({ path: P + '-2.png' }); await q.done()
  const { gone, extra } = exports.diffBoxes(a, b)
  console.log(`   ${name}: pixels ${exports.pixels(P + '-1.png', P + '-2.png', P + '-d.png')}; boxes used ${gone.length} / fresh ${extra.length}`); gone.slice(0, 8).forEach((x) => console.log('     used ', x)); extra.slice(0, 8).forEach((x) => console.log('     fresh', x))
}
const fs = require('fs')
/** Leaves the page as it is for fresh.cjs to compare. */
exports.used = async (p, d, o, seed, name) => { await p.evaluate(() => { document.activeElement?.blur?.(); scrollTo(0, 0) }); await p.mouse.move(1, 1); await p.waitForTimeout(2000); await p.screenshot({ path: path.join(__dirname, name + '-1.png') }); fs.writeFileSync(path.join(__dirname, name + '.json'), JSON.stringify({ d, o, seed, boxes: await exports.boxes(p) })) }
exports.fresh = async (open, name, after) => { const { d, o, seed, boxes: a } = JSON.parse(fs.readFileSync(path.join(__dirname, name + '.json'))), P = path.join(__dirname, name)
  const q = await open(`${d}&seed=${encodeURIComponent(JSON.stringify(seed))}`, o); if (after) await after(q); await q.evaluate(() => { document.activeElement?.blur?.(); scrollTo(0, 0) }); await q.mouse.move(1, 1); await q.waitForTimeout(4000)
  const b = await exports.boxes(q); await q.screenshot({ path: P + '-2.png' }); await q.done(); const { gone, extra } = exports.diffBoxes(a, b)
  console.log(`   ${name}: pixels ${exports.pixels(P + '-1.png', P + '-2.png', P + '-d.png')}; boxes used ${gone.length} / fresh ${extra.length}`); gone.slice(0, 8).forEach((x) => console.log('     used ', x)); extra.slice(0, 8).forEach((x) => console.log('     fresh', x)) }
