// node scroll.cjs <main|tree> [demo …]   PART=0/3 a third of them.
// A finger comes down on every kind of control of every component's first example and draws up 200 px, as one does who scrolls the page: the page (or a box in it) must
// scroll, and nothing may be changed by it. `KEEPS`: what a finger is meant to hold there. React's development build under StrictMode.
const lib = require('./lib.cjs'), fs = require('fs'), path = require('path'), cp = require('child_process')
const [tree = 'main', ...asked] = process.argv.slice(2), [part, parts] = (process.env.PART || '0/1').split('/').map(Number)
const KEEPS = {
  // (It follows the page.)
  'glass-table-of-contents-basic': /./,
  // (They are drawn: a crop, a wheel of days or of hours, a window by whatever part of it, a signature.)
  'glass-image-cropper-basic': /^slider/,
  'glass-date-reel-basic': /^spinbutton/,
  'glass-wheel-picker-basic': /^(listbox|option)/, 'glass-duration-picker-basic': /^(listbox|option)/,
  'glass-floating-window-basic': /./,
  'glass-signature-pad-basic': /^img/, 'glass-drawing-canvas-basic': /^application/,
  // (Dragged on: a pad, a stick, sliders that stand up, a button one pulls a ring out of.)
  'glass-xy-pad-basic': /^CANVAS/, 'glass-joystick-basic': /^(slider|CANVAS)/, 'glass-equalizer-basic': /^CANVAS/, 'glass-radial-menu-basic': /^BUTTON "Add/,
  'glass-carousel-vertical': /./,
  // (It scrolls itself, and says which sheet is there.)
  'glass-pdf-viewer-basic': /./,
}
const run = cp.execSync
cp.execSync = (c, o) => {
  const lab = /\.lab\/\d+/.exec(c)?.[0]
  if (!lab) return run(c, o)
  const main = path.join(o.cwd, lab, 'main.tsx')
  fs.writeFileSync(main, `import { StrictMode } from 'react'\n${fs.readFileSync(main, 'utf8').replace('render(<main className="', "render(<StrictMode><main style={{ paddingBlock: '700px 1500px' }} className=\"").replace('</main>)', '</main></StrictMode>)')}`)
  return run(c + ' --mode development', { ...o, env: { ...process.env, NODE_ENV: 'development' } })
}
const wait = (ms) => new Promise((r) => setTimeout(r, ms))
const CONTROLS = 'button,input,textarea,select,a[href],[role=slider],[role=switch],[role=combobox],[role=option],[role=radio],[role=tab],[role=gridcell],[role=treeitem],[role=separator][tabindex],[tabindex="0"],[aria-expanded],canvas,li,tr'
/** What each control says of itself; the second time, what one of those that were there says otherwise. */
const state = (again) => {
  // (An upload goes on by itself.)
  const now = new Map([...document.querySelectorAll('[data-stage] :not([role=progressbar])')].map((e) => {
    const says = ['aria-checked', 'aria-selected', 'aria-pressed', 'aria-expanded', 'aria-valuenow', 'aria-current', 'data-open'].filter((n) => e.hasAttribute(n)).map((n) => `${n}=${e.getAttribute(n)}`)
    if (typeof e.value === 'string' && e.tagName !== 'BUTTON') says.push('value=' + e.value)
    if (e.checked) says.push('checked')
    return [e, says.join()]
  }))
  if (!again) return void (window.was = now)
  return [...now].filter(([e, says]) => window.was.has(e) && window.was.get(e) !== says).slice(0, 2).map(([e, says]) => `${e.getAttribute('role') ?? e.tagName} "${(e.getAttribute('aria-label') ?? e.textContent.trim()).slice(0, 16)}" ${window.was.get(e)} > ${says}`)
}
lib.run(tree, async ({ open, ok }) => {
  const all = [...new Set([...fs.readFileSync(path.join(lib.tree(tree), 'src/docs/content.ts'), 'utf8').matchAll(/\bhero: '([\w-]+)'/g)].map((m) => m[1]))]
  const jobs = (asked.length ? all.filter((id) => asked.some((a) => id.includes(a))) : all).filter((_, i) => i % parts === part)
  const one = async (id) => {
    const p = await open(id, { nogl: true, phone: true }), touch = await p.context().newCDPSession(p), bad = []
    const send = (type, ...touchPoints) => touch.send('Input.dispatchTouchEvent', { type, touchPoints })
    const draw = async ({ x, y }, sl = 0) => {
      await send('touchStart', { x, y }); for (let s = 1; s <= 10; s++) { await send('touchMove', { x: x + sl * s * 20, y: y - s * 20 }); await wait(14) } await send('touchEnd')
      for (let last = -1, k = 0; k < 14; k++) { await wait(120); const y = await p.evaluate(() => scrollY); if (y === last && k > 3) break; last = y }
    }
    // (The first scroll of a page that has just come falls short, whatever is under it.)
    await draw({ x: 8, y: 480 })
    // One of each kind, fourteen at most.
    const n = await p.evaluate((all) => { const seen = new Set(); let i = 0; for (const e of document.querySelector('[data-stage]').querySelectorAll(all)) { const b = e.getBoundingClientRect(), kind = [e.getAttribute('role'), e.tagName, e.type, e.getAttribute('aria-haspopup'), String(e.className).slice(0, 60)].join(); if (!e.checkVisibility() || b.width < 8 || b.height < 8 || seen.has(kind)) continue; seen.add(kind); e.dataset.probe = i++ } addEventListener('scroll', (e) => { if (e.target !== document) window.inner++ }, true); return i }, CONTROLS)
    // (Straight up, then slanted by 19 degrees, as a thumb draws.)
    for (const sl of [0, 0.35]) for (let i = 0; i < Math.min(n, 14); i++) {
      const at = await p.evaluate((i) => { const e = document.querySelector(`[data-probe="${i}"]`); if (!e) return null; const mid = () => { const b = e.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + Math.min(b.height, 200) / 2 } }; scrollTo(0, scrollY + mid().y - 480); return { ...mid(), from: scrollY, name: `${e.getAttribute('role') ?? e.tagName} "${(e.getAttribute('aria-label') ?? e.textContent.trim()).slice(0, 18)}"` } }, i)
      if (!at || at.x < 0 || at.x > 389) continue
      // (What the gesture before it set going, a flicked wheel say, comes to rest first.)
      await wait(120); await p.evaluate(state); for (let k = 0; k < 8; k++) { await wait(300); const still = !(await p.evaluate(state, true)).length; await p.evaluate(state); if (still) break }
      await p.evaluate(() => { window.inner = 0 })
      await draw(at, at.x > 260 ? -sl : sl)
      const other = (await p.evaluate(state, true)).filter((o) => { const m = String(o).match(/valuenow=(\d+) > .*valuenow=(\d+)/); return !(m && +m[1] > 500 && Math.abs(m[1] - m[2]) <= 3) }), { to, inner } = await p.evaluate(() => ({ to: scrollY, inner: window.inner }))
      if (KEEPS[id]?.test(at.name)) continue
      if (to - at.from < 120 && !inner) bad.push(`${at.name} holds the page (${Math.round(to - at.from)} px)`)
      if (other.length) bad.push(`${sl ? 'slanted: ' : ''}${at.name} changes ${other.join(', ')}`)
    }
    await p.context().close()
    ok(id, !bad.length, bad.join('; '))
  }
  await Promise.all([0, 1, 2].map(async () => { while (jobs.length) { const id = jobs.shift(); await one(id).catch((e) => ok(id, false, 'NOT TESTED ' + e.message.slice(0, 160))) } }))
})
