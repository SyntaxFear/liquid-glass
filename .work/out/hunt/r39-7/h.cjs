// twin: the state after a change, against the same state mounted anew. Pictures only of what differs.
const fs = require('fs'), path = require('path'), cp = require('child_process')
const T = path.join(__dirname, 'tmp'); fs.mkdirSync(T, { recursive: true })
const PY = `
import sys
from PIL import Image, ImageChops
a,b,o=[*sys.argv[1:4]]
A=Image.open(a).convert('RGB');B=Image.open(b).convert('RGB')
if A.size!=B.size: print('size',A.size,B.size);sys.exit()
d=ImageChops.difference(A,B).convert('L').point(lambda v:255 if v>28 else 0)
n=d.histogram()[255];box=d.getbbox()
print(n,box or '')
if o!='-' and n>60:
  w,h=A.size;S=Image.new('RGB',(w*2+10,h),(255,0,255));S.paste(A,(0,0));S.paste(B,(w+10,0));S.save(o)
`
const diff = (a, b, o = '-') => cp.spawnSync('python3', ['-I', '-c', PY, a, b, o], { encoding: 'utf8' }).stdout.trim()
let n = 0
const rest = async (p, max = 9000) => { const t = Date.now(); await p.mouse.move(2, 2); let was = path.join(T, `r${process.pid}-${n++}.png`); await p.screenshot({ path: was }); for (;;) { await p.waitForTimeout(350); const now = path.join(T, `r${process.pid}-${n++}.png`); await p.screenshot({ path: now }); const same = +diff(was, now).split(' ')[0] < 15; fs.rmSync(was); was = now; if (same || Date.now() - t > max) return { file: was, ms: Date.now() - t, same } } }
const boxes = (p) => p.evaluate(() => [...document.querySelectorAll('#root *, body > [data-floating-ui-portal] *, body > div:not(#root) *')].filter((e) => e.checkVisibility?.({ opacityProperty: true, visibilityProperty: true }) && !e.closest('.sr-only') && !['path', 'g', 'circle', 'CANVAS'].includes(e.tagName)).map((e) => { const r = e.getBoundingClientRect(); return [e.tagName + '.' + (e.getAttribute('class') ?? '').slice(0, 34) + '|' + (e.childElementCount ? '' : (e.textContent ?? '').slice(0, 20)), Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)] }))
const LOG = path.join(__dirname, 'log.txt'); if (!fs.existsSync(LOG)) fs.writeFileSync(LOG, '')
const from = Date.now()
exports.has = (name) => fs.readFileSync(LOG, 'utf8').includes(`${process.env.TAG ?? ''} ${name}:`)
exports.late = () => Date.now() - from > (+process.env.FOR || 75) * 1000
/** Runs the steps of every scene, two pages at a time, until the time is up; what is in log.txt is skipped. scenes: [scene, first, steps, opts]. */
exports.all = async (open, file, scenes, { theme = 'light' } = {}) => {
  if (process.env.RUN && process.env.RUN !== file) return
  const jobs = scenes.map(([scene, first, steps, o = {}]) => ({ scene, first, o, steps: steps.filter(([n]) => !exports.has(`${scene} ${theme} ${n}`)) })).filter((j) => j.steps.length && (!process.env.ONLY || process.env.ONLY.split(',').includes(j.scene)))
  let left = jobs.reduce((a, j) => a + j.steps.length, 0); const next = () => jobs.shift()
  const work = async () => { for (let j; (j = next()) && !exports.late(); ) {
    const p = await open(file + '/' + j.scene, { theme, wait: 2000, height: 800, width: 900, ...j.o })
    for (const [name, patches, extra] of j.steps) { if (exports.late()) break
      await p.evaluate(({ f, theme }) => { window.S = f; window.mount(false); const r = document.documentElement; r.dataset.theme = theme; r.dir = 'ltr'; r.lang = 'en' }, { f: j.first, theme }); await p.waitForTimeout(150); await p.evaluate(() => window.mount(true)); await p.waitForTimeout(1300)
      try { await exports.twin(p, `${j.scene} ${theme} ${name}`, async () => { for (const x of [].concat(patches)) { if (typeof x === 'number') await p.waitForTimeout(x); else if (typeof x === 'function') await x(p); else await exports.put(p, x) } }, { ...j.o, ...extra, again: (extra?.again ?? j.o.again) && (() => (extra?.again ?? j.o.again)(p)), log: (l) => { console.log(l); fs.appendFileSync(LOG, `${process.env.TAG ?? ''} ${l.replace(/^(same|DIFF) (.*?): /, '$2: $1 ')}\n`) } }) } catch (e) { console.log('ERR', j.scene, name, e.message.slice(0, 1600)) }
      left-- }
    await p.done() } }
  await Promise.all([work(), work()]); console.log('left', left)
}
exports.put = (p, patch) => p.evaluate((x) => window.put(x), patch)
exports.rest = rest; exports.diff = diff; exports.T = T
/** Does \`act\`, waits for rest, mounts anew with the same state, compares. again: brings a fresh one to the same state (opens it). */
exports.twin = async (p, name, act, { again, wait = 1300, log = console.log, max } = {}) => {
  await act(); await p.mouse.move(2, 2); if (!process.env.KEEP) await p.evaluate(() => document.activeElement?.blur?.()); await p.waitForTimeout(wait)
  const a = await rest(p, max), A = await boxes(p)
  const at = await p.evaluate(() => [scrollY, ...[...document.querySelectorAll('[data-keep]')].map((e) => e.scrollTop)]); await p.evaluate(() => { window.mount(false) }); await p.waitForTimeout(250); await p.evaluate(() => { window.mount(true) }); await p.waitForTimeout(300); await p.evaluate((at) => { scrollTo(0, at[0]); document.querySelectorAll('[data-keep]').forEach((e, i) => (e.scrollTop = at[i + 1])) }, at); await p.waitForTimeout(wait)
  if (again) { await again(); await p.waitForTimeout(wait) }
  const b = await rest(p, max), B = await boxes(p)
  const out = path.join(__dirname, 'tmp', name.replace(/\W+/g, '-') + '.png'); const d = diff(a.file, b.file, out); fs.rmSync(a.file); fs.rmSync(b.file)
  const off = []; if (A.length !== B.length) off.push(`parts ${A.length}/${B.length}`)
  else A.forEach((x, i) => { if (off.length < 4 && x.slice(1).some((v, k) => Math.abs(v - B[i][k + 1]) > 1)) off.push(JSON.stringify(x) + ' fresh ' + JSON.stringify(B[i].slice(1))) })
  const bad = !(parseInt(d) <= 60) || off.length
  log(`${bad ? 'DIFF' : 'same'} ${name}: px ${d}${a.same && b.same ? '' : ' (not at rest)'} ${off.join(' ; ')}`)
  return !bad
}

const turn = (p) => p.evaluate(() => { const r = document.documentElement; r.dataset.theme = r.dataset.theme === 'dark' ? 'light' : 'dark' })
const rtl = (p) => p.evaluate(() => { document.documentElement.dir = 'rtl'; document.documentElement.lang = 'ar' })
exports.page = { turn, rtl, steps: [['rtl', rtl], ['narrow', { pageWidth: 340 }], ['above', { above: 160 }], ['hide-show', [{ hidden: true }, 500, { hidden: false }]], ['theme', turn], ['theme and back', [turn, 700, turn]]] }
