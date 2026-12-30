// Shared: draws counted, the picture and boxes against the same page freshly loaded.
const fs = require('fs'), path = require('path'), cp = require('child_process')
const OUT = path.join(__dirname, 'pics'); fs.mkdirSync(OUT, { recursive: true })
const boxes = (p) => p.evaluate(() => { const r = {}; let n = 0; const seen = {}; for (const e of document.querySelectorAll('#root *')) { if (e.closest('svg') && e.tagName !== 'svg') continue; if (/CANVAS|OPTION/.test(e.tagName)) continue; const b = e.getBoundingClientRect(); if (!b.width || !b.height) continue; const key = `${e.tagName}|${(e.getAttribute('aria-label') ?? '')}|${(e.textContent ?? '').slice(0, 40)}`; seen[key] = (seen[key] ?? 0) + 1; r[key + '#' + seen[key]] = [b.x, b.y, b.width, b.height].map(Math.round) } return r })
exports.boxes = boxes
exports.shot = (p, name) => p.screenshot({ path: path.join(OUT, name + '.png') })
exports.count = async (p, ms = 2000) => { await p.evaluate(() => { if (window.draws === undefined) { window.draws = 0; for (const k of ['drawArrays', 'drawElements']) { const f = WebGL2RenderingContext.prototype[k]; WebGL2RenderingContext.prototype[k] = function (...a) { window.draws++; return f.apply(this, a) } } } window.draws = 0; window.who = {} }); await p.waitForTimeout(ms); return p.evaluate(() => window.draws) }
exports.fresh = async (p, ok, name, rest = 2500) => {
  await p.mouse.move(1, 1); await p.evaluate(() => document.activeElement?.blur?.()); await p.waitForTimeout(rest)
  const a = await boxes(p), ys = await p.evaluate(() => scrollY); await exports.shot(p, name + '-used')
  if (!process.env.NOGL && !process.env.ONE) { fs.writeFileSync(path.join(OUT, name + '.json'), JSON.stringify({ a, ys, state: await p.evaluate(() => window.state ?? {}) })); console.log('saved', name); return }
  await p.evaluate(() => sessionStorage.setItem('init', JSON.stringify(window.state ?? {}))); await p.reload();
  await against(p, ok, name, a, ys)
}
exports.cmp = async (open, ok, scene, name, O) => { const { a, ys, state } = JSON.parse(fs.readFileSync(path.join(OUT, name + '.json'))); const p = await open(scene, { ...O, wait: 0 }); await p.evaluate((s) => sessionStorage.setItem('init', JSON.stringify(s)), state); await p.reload(); await against(p, ok, name, a, ys); await p.done() }
const against = async (p, ok, name, a, ys) => {
  await p.waitForSelector('#root > *'); await p.waitForTimeout(1500); await p.evaluate((y) => scrollTo({ top: y, behavior: 'instant' }), ys); await p.waitForTimeout(3000)
  const b = await boxes(p); await exports.shot(p, name + '-fresh')
  const off = []; for (const k in a) if (!(k in b)) off.push('gone ' + k); else if (a[k].some((v, i) => Math.abs(v - b[k][i]) > 1)) off.push(`${k} ${a[k]} -> ${b[k]}`); for (const k in b) if (!(k in a)) off.push('new ' + k)
  const px = cp.spawnSync('python3', ['-c', `
from PIL import Image,ImageChops;import numpy as n,sys
a=Image.open(sys.argv[1]).convert('RGB');b=Image.open(sys.argv[2]).convert('RGB')
d=n.asarray(ImageChops.difference(a,b)).max(2)>24
ys,xs=n.nonzero(d);print(int(d.sum()),(int(xs.min()),int(ys.min()),int(xs.max()),int(ys.max())) if len(xs) else '')
g=[(int(d[y:y+40,x:x+40].sum()),x,y) for y in range(0,d.shape[0],40) for x in range(0,d.shape[1],40)];g.sort(reverse=True);print(g[:6])`, `${OUT}/${name}-used.png`, `${OUT}/${name}-fresh.png`], { encoding: 'utf8' }).stdout.trim()
  ok(`${name}: boxes as freshly loaded`, off.length === 0, off.slice(0, 12).join(' || ').slice(0, 1800)); ok(`${name}: picture as freshly loaded`, +px.split(' ')[0] < 60, px)
}
