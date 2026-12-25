// node scroller.cjs <tree> [table]   Message Scroller: every case in which the place must hold, or the end must stay.
//   ONLY=a,b   PH=0,1 (desktop, phone)   SLOW=1,6   MODE=browser,none (as it ships; `overflow-anchor: none` forced, as Safari before 18)   DEV=1 (React's development build)
// Each frame is read in a ResizeObserver made last, so what counts is what is painted. PASS or FAIL per case; the numbers are px.
const lib = require('./lib.cjs'), fs = require('fs'), path = require('path'), cp = require('child_process')
lib.build = (t) => {
  const root = lib.tree(t), lab = path.join(root, '.lab', String(process.pid)), out = path.join(lib.WORK, 'out', t, `lab-${process.pid}`)
  process.on('exit', () => { for (const d of [lab, out]) try { fs.rmSync(d, { recursive: true, force: true }) } catch {} })
  fs.mkdirSync(lab, { recursive: true })
  fs.copyFileSync(path.join(__dirname, 'scroller-scenes.tsx'), path.join(lab, 'main.tsx'))
  fs.writeFileSync(path.join(lab, 'index.html'), `<!doctype html><html lang="en" data-theme="dark"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body><div id="root"></div><script type="module" src="./main.tsx"></script></body></html>`)
  fs.writeFileSync(path.join(lab, 'lab.css'), `@import '../../src/styles.css';\n@source '../../src/components/liquid-glass';\n@source './';\n`)
  fs.writeFileSync(path.join(lab, 'vite.config.ts'), `import tailwindcss from '@tailwindcss/vite'\nimport react from '@vitejs/plugin-react'\nimport { defineConfig } from 'vite'\nimport { resolve } from 'node:path'\nexport default defineConfig({ root: import.meta.dirname, base: './', logLevel: 'warn', resolve: { alias: { '@': resolve(import.meta.dirname, '../../src'), '#': resolve(import.meta.dirname, '../../src') } }, plugins: [tailwindcss(), react()], build: { outDir: ${JSON.stringify(out)}, emptyOutDir: true, chunkSizeWarningLimit: 9999, minify: false } })\n`)
  cp.execSync(`node_modules/.bin/vite build -c .lab/${process.pid}/vite.config.ts ${process.env.DEV ? '--mode development' : ''}`, { cwd: root, stdio: ['ignore', 'pipe', 'inherit'], env: { ...process.env, NODE_ENV: process.env.DEV ? 'development' : 'production' } })
  return out
}
const launch = lib.launch
// (As on a computer with a mouse: a turn of the wheel and Page Up glide. Headless leaves that out.)
lib.launch = () => { const { chromium } = (() => { for (const n of ['playwright', 'playwright-core', process.env.PLAYWRIGHT].filter(Boolean)) try { return require(n) } catch {} })(); return chromium.launch({ headless: true, args: ['--headless=new', '--enable-smooth-scrolling', '--mute-audio', '--disable-gpu'], ignoreDefaultArgs: ['--hide-scrollbars'] }).catch(() => launch()) }

/** In the page. */
const TOOLS = () => {
  const W = window
  W.w = (ms) => new Promise((r) => setTimeout(r, ms))
  W.b = () => document.querySelector('[data-slot=scroll-area-viewport]')
  W.el = (q) => (typeof q === 'number' ? document.querySelector(`[data-id="${q}"]`) : typeof q === 'string' ? document.querySelector(q) : q)
  W.y = (q) => { const e = W.el(q); return e ? e.getBoundingClientRect().top - W.b().getBoundingClientRect().top : NaN }
  W.foot = (q) => { const e = W.el(q); return e ? e.getBoundingClientRect().bottom - W.b().getBoundingClientRect().top - W.b().clientHeight : NaN }
  W.gap = () => b().scrollHeight - b().clientHeight - b().scrollTop
  W.go = async (props = {}) => { W.slow = 300; W.loads = 0; document.documentElement.style.fontSize = ''; mount(props); await w(500 * K) }
  /** Puts it `edge` px under the top, and waits until all is at rest. */
  W.at = async (q, edge = 30) => { for (let i = 0; i < 3; i++) { b().scrollTop += W.y(q) - edge; await w(140 * K) } await w(150) }
  W.up = async (d) => { for (let i = 0; i < 100 && gap() >= 2; i++) await w(50); b().scrollTop -= d; await w(300 * K) }
  /** Something is made ready, and has come to rest. */
  W.ready = async (id, f) => { upd(id, f); await w(900) }
  W.upd = (id, f) => set((a) => a.map((m) => (m.id === id ? { ...m, ...f } : m)))
  /** Reads `f` in every painted frame until it is asked: how far it went, where it ended, all of it. */
  W.watch = (f) => {
    const d = document.body.appendChild(document.createElement('i')); d.style.cssText = 'position:fixed;left:0;top:0;height:1px;visibility:hidden'
    const y0 = f(), all = []; let odd = 0, on = true
    const ro = new ResizeObserver(() => all.push(f() - y0)); ro.observe(d)
    const tick = () => { if (!on) return; d.style.width = (odd ^= 1) + 1 + 'px'; requestAnimationFrame(tick) }; tick()
    return () => { on = false; ro.disconnect(); d.remove(); const r = Math.round; return { max: r(all.reduce((m, v) => (Math.abs(v) > Math.abs(m) ? v : m), 0)), end: r(all.at(-1) ?? 0), all: all.map(r), y0: r(y0) } }
  }
  /** What stands at `q` must not move in any frame. */
  W.still = async (q, act, ms = 500, tol = 1) => { const e = W.el(q), t = watch(() => W.y(e)); window.LOG = []; await act(); await w(ms * K); const r = t(); return [Math.abs(r.max) <= tol && Math.abs(r.end) <= tol, `at ${r.y0}: ${r.max} at most, ${r.end} in the end` + (W.DBG && Math.abs(r.max) > tol ? ' ' + r.all.filter((v, i) => v !== r.all[i - 1]).join(' ') + ' ' + (W.LOG ?? []).join('\n') : '')] }
  /** At the end: what is last on the screen must not move, the end stays, and no button comes. */
  W.quiet = async (act, ms = 700, tol = 1) => { const e = [...document.querySelectorAll('[data-id]')].at(-1), t = watch(() => W.foot(e)), a = watch(away); await act(); await w(ms * K); const r = t(), s = a(); return [Math.abs(r.max) <= tol && gap() < 2 && !s.max, `${r.max} at most, ${Math.round(gap())} from the end${s.max ? ', the button came' : ''}`] }
  /** Sends a question, and an answer with a Trace is written, `by` letters every `every` ms. Its words go on for some 3 s after the Trace has folded. Whether the box is with the end, and no button came. */
  W.answered = async (by, every, id, before = () => {}) => {
    const words = 'One reads this line of the letter, and it goes on for a while. '.repeat(200).slice(0, Math.max(700, Math.round((4000 * K / every) * by)))
    before(); set((a) => [...a, { id: id + 'q', from: 'me', text: 'And which way is best?' }]); await w(300)
    set((a) => [...a, { id, plain: true, kind: 'work', busy: true, streaming: true, text: '' }]); await w(400)
    let n = 0, came = 0; const t0 = performance.now(), t = watch(away)
    upd(id, { busy: false })
    while (n < words.length && performance.now() - t0 < 4000 * K) { await w(every); n += by; upd(id, { text: words.slice(0, n) }) }
    upd(id, { streaming: false }); await w(900 * K); for (let i = 0; i < 40 && gap() >= 2 && !away(); i++) await w(50)
    came = t().max; return [gap() < 2 && !came, came ? `lost, ${Math.round(gap())} from the end` : `${Math.round(gap())}`]
  }
  W.times = async (n, f) => { const l = []; for (let i = 0; i < n; i++) l.push(await f(i)); return [l.every((r) => r[0]), l.map((r) => r[1]).join(' | ')] }
  W.away = () => (document.querySelector('[data-glass-skip] > div:not([inert]) button[aria-label]') && [...document.querySelectorAll('button[aria-label]')].some((x) => /newest|new message/.test(x.ariaLabel) && !x.closest('[inert]')) ? 1 : 0)
  /** At the end something comes: it moves up smoothly, never back, and is at the end. `kept` is what stood there. */
  W.smooth = async (act, ms = 900) => { const e = [...document.querySelectorAll('[data-id]')].at(-1), t = watch(() => W.y(e)), a = watch(away); await act(); await w(ms * K); for (let i = 0; i < 40 && gap() >= 2; i++) await w(50); const r = t(), s = a(); let step = 0, back = 0; r.all.reduce((p, v) => (step = Math.min(step, v - p), back = Math.max(back, v - p), v), 0); return [gap() < 2 && back <= 1 && r.end < -20 && step > r.end * 0.4 && !s.max, `moved ${r.end}, ${step} at once at most, ${back} back, ${Math.round(gap())} from the end${s.max ? ', the button came' : ''}`] }
}

const C = {
  // ── Reading, further up; nobody moves ──
  'older ones come, at the very start (3 times)': async () => { await go({ older: true }); const l = []; let ok = true; for (let k = 0; k < 3; k++) { b().scrollTop = 0; await w(60); const id = [...document.querySelectorAll('[data-id]')].find((e) => y(e) >= 0); const n = loads; const [p, s] = await still(id, async () => { while (loads === n) await w(20) }); ok &&= p; l.push(s) } return [ok, l.join(' | ')] },
  'older ones come, 100 px from the start': async () => { await go({ older: true }); b().scrollTop = 100; await w(60); const id = [...document.querySelectorAll('[data-id]')].find((e) => y(e) >= 0); return still(id, async () => { while (!loads) await w(20) }) },
  'older ones come whose pictures load late': async () => { await go({ older: true, lateOlder: true }); b().scrollTop = 0; await w(60); const id = [...document.querySelectorAll('[data-id]')].find((e) => y(e) >= 0); return still(id, async () => { while (!loads) await w(20) }, 900) },
  'a picture above loads': async () => { await go(); upd(45, { kind: 'img', h: 0 }); await ready(20, { kind: 'img', h: 0 }); await at(31); return still(32, async () => { await ready(20, { h: 220 }); upd(45, { h: 180 }) }) },
  'a picture in the message at the edge loads, over its text': async () => { await go(); await ready(31, { kind: 'img', h: 0, cap: 1 }); await at(31, -30); return still('[data-id="31"] [data-cap]', () => upd(31, { h: 200 })) },
  'a picture in view loads: what is over it stays': async () => { await go(); await ready(32, { kind: 'img', h: 0 }); await at(31, 30); return still(31, () => upd(32, { h: 200 })) },
  'one above shorter by what one below is taller': async () => { await go(); upd(20, { kind: 'img', h: 200 }); await ready(45, { kind: 'img', h: 0 }); await at(31); return still(32, () => set((a) => a.map((m) => (m.id === 20 ? { ...m, h: 0 } : m.id === 45 ? { ...m, h: 200 } : m)))) },
  'one above is edited, longer and shorter': async () => { await go(); await at(31); return still(32, async () => { upd(22, { text: 'x '.repeat(400) }); await w(250); upd(22, { text: 'x' }) }) },
  'a reaction above': async () => { await go(); await at(31, -10); return still(32, () => upd(25, { r: [{ emoji: '👍' }] })) },
  'a reaction to the one at the edge: it stays, or its next does': async () => { await go(); await at(31, -10); const o = watch(() => y(31)), [p, s] = await still(32, () => upd(31, { r: [{ emoji: '👍' }] })), r = o(); return [p || Math.abs(r.max) <= 1, `itself ${r.max}, its next ${s}`] },
  'several above are deleted': async () => { await go(); await at(31); return still(32, () => set((a) => a.filter((m) => m.id < 18 || m.id > 24))) },
  'the one at the edge is deleted': async () => { await go(); await at(31, -10); return still(33, () => set((a) => a.filter((m) => m.id !== 31))) },
  'the one at the edge is deleted, it is long': async () => { await go(); await ready(31, { kind: 'tall', n: 18 }); await at(32, 150); return still(33, () => set((a) => a.filter((m) => m.id !== 31))) },
  'the one at the edge is deleted, a photo; its next is far down': async () => { await go(); await ready(31, { kind: 'img', h: 600 }); await at(32, 300); return still(32, () => set((a) => a.filter((m) => m.id !== 31))) },
  'the one at the edge becomes “was deleted”': async () => { await go(); await ready(31, { kind: 'tall', n: 18 }); await at(32, 150); return still(33, () => upd(31, { kind: 'text', text: 'This message was deleted' })) },
  'the edge and eleven above it go': async () => { await go(); await at(31, -10); return still(32, () => set((a) => a.filter((m) => m.id < 20 || m.id > 31))) },
  'one below is deleted': async () => { await go(); await at(31); return still(31, () => set((a) => a.filter((m) => m.id !== 33))) },
  'only the newest are kept: one goes, one comes (6 times)': async () => { await go({ days: false, line: true }); await at(31); return still(32, async () => { for (let i = 0; i < 6; i++) { set((a) => [...a.slice(1), { id: a.at(-1).id + 1, text: 'Line', from: 'them' }]); await w(120) } }) },
  'only the newest are kept, five at a time': async () => { await go({ days: false }); await at(31); return still(32, async () => { for (let i = 0; i < 4; i++) { set((a) => [...a.slice(5), ...Array.from({ length: 5 }, (_, k) => ({ id: a.at(-1).id + 1 + k, from: 'them' }))]); await w(120) } }) },
  'a Trace that goes out over the edge folds': async () => { await go(); upd(31, { kind: 'trace', running: true }); await w(700 * K); await at(32, 170); return still(32, () => upd(31, { running: false }), 1700) },
  'a Trace in the answer one reads folds': async () => { await go(); set((a) => [...a, { id: 60, plain: true, kind: 'answer', streaming: true, n: 24 }]); await w(900 * K); await at('[data-id="60"] [data-p="2"]', 40); return still('[data-id="60"] [data-p="3"]', () => upd(60, { streaming: false }), 1700) },
  'a Trace in the short answer at the foot folds': async () => { await go(); set((a) => [...a, { id: 60, plain: true, kind: 'answer', streaming: true, n: 7 }]); await w(900 * K); await at('[data-id="60"] [data-p="2"]', 200); const g0 = gap(); const e = el('[data-id="60"] [data-p="3"]'); const t = watch(() => y(e)); upd(60, { streaming: false }); await w(1700 * K); const r = t(); return [Math.abs(r.max) <= 24, `${r.max} at most; from the end ${Math.round(g0)} > ${Math.round(gap())} (its actions come: 24 allowed)`] },
  'a Trace in view folds: what is over it stays': async () => { await go(); upd(31, { kind: 'trace', running: true }); await w(700 * K); await at(31, 60); return still(30, () => upd(31, { running: false }), 1700) },
  'near the end, several above are deleted': async () => { await go(); await up(130); return still(58, () => set((a) => a.filter((m) => m.id < 18 || m.id > 24))) },
  'near the end, a Trace whose head is at the top folds': async () => { await go(); upd(57, { kind: 'trace', running: true }); await w(900 * K); await up(gap() < 2 ? -y('[data-id="57"] button') + 2 : 0); const h = watch(() => y('[data-id="57"] button')); upd(57, { running: false }); await w(1700 * K); const r = h(); return [gap() < 2 || Math.abs(r.max) < 2, `its head ${r.end}, ${Math.round(gap())} from the end`] },
  'near the end, a Trace that goes out over the edge folds': async () => { await go(); upd(57, { kind: 'trace', running: true }); await w(900 * K); await up(30); return still(59, () => upd(57, { running: false }), 1700) },
  'a new message comes': async () => { await go(); await at(31); return still(32, () => set((a) => [...a, { id: 60, from: 'them' }])) },
  'an answer is written further down': async () => { await go(); await at(31); return still(32, async () => { for (let i = 1; i < 20; i++) { set((a) => [...a.filter((m) => m.id < 60), { id: 60, plain: true, streaming: true, text: 'Some words of an answer. '.repeat(i * 2) }]); await w(40) } upd(60, { streaming: false }) }) },
  'in the middle of an answer that is being written': async () => { await go(); const g = (i, s = true) => set((a) => [...a.filter((m) => m.id < 60), { id: 60, plain: true, kind: 'tall', streaming: s, n: i }]); g(20); await w(700 * K); await up(300); return still('[data-id="60"] [data-p="15"]', async () => { for (let i = 21; i < 40; i++) { g(i); await w(40) } g(40, false) }) },
  'in the middle of an answer that is HTML from a string': async () => { await go(); const g = (i, s = true) => set((a) => [...a.filter((m) => m.id < 60), { id: 60, plain: true, acts: true, kind: 'html', streaming: s, n: i }]); g(20); await w(700 * K); await up(300); const q = '[data-id="60"] [data-p="15"]', t = watch(() => y(q)); for (let i = 21; i < 40; i++) { g(i); await w(40) } g(40, false); await w(500 * K); const r = t(); return [Math.abs(r.max) <= 1 && Math.abs(r.end) <= 1, `at ${r.y0}: ${r.max} at most, ${r.end} in the end`] },
  // (The element the finger began on is out of the page by the next token.)
  'a finger gets away from the end of such an answer': async () => { await go(); const g = (i) => set((a) => [...a.filter((m) => m.id < 60), { id: 60, plain: true, acts: true, kind: 'html', streaming: true, n: i }]); g(20); await w(900 * K); const on = [...document.querySelectorAll('[data-id="60"] [data-p]')].at(-1); let Y = 200; const say = (type, n = 1) => on.dispatchEvent(new TouchEvent(type, { bubbles: true, cancelable: true, touches: n ? [new Touch({ identifier: 1, target: on, clientX: 100, clientY: Y })] : [] })); say('touchstart'); g(21); await w(40); for (let k = 0; k < 10; k++) { Y += 8; b().scrollTop -= 8; say('touchmove'); await w(16) } say('touchend', 0); await w(150); const at = b().scrollTop; for (let i = 22; i < 36; i++) { g(i); await w(40) } await w(300 * K); return [Math.abs(b().scrollTop - at) < 3 && gap() > 60, `${Math.round(b().scrollTop - at)} from where it was let go, ${Math.round(gap())} from the end`] },
  'the same as one long text, with a message under it': async () => { await go(); const g = (i, s = true) => set((a) => [...a.filter((m) => m.id < 60), { id: 60, plain: true, streaming: s, text: 'Some words of an answer. '.repeat(i) }, ...Array.from({ length: 6 }, (_, k) => ({ id: 61 + k, from: 'them' }))]); g(120); await w(700 * K); await at(61, 200); return still(60, async () => { for (let i = 121; i < 150; i++) { g(i); await w(40) } }) },
  'Read more is pressed in the message at the edge': async () => { await go(); await ready(31, { kind: 'more1' }); await at('[data-id="31"] [data-p]', -40); return still('[data-id="31"] [data-p]', () => [...el(31).querySelectorAll('button')].find((x) => /more/i.test(x.innerText)).click()) },
  'something is opened in the message at the edge': async () => { await go(); await ready(31, { kind: 'fold' }); await at('[data-id="31"] [data-p]', -10); return still('[data-id="31"] [data-p]', () => el('[data-open-it]').click()) },
  'Show less at the foot of a long text': async () => { await go(); await ready(31, { kind: 'more' }); await at(31, 20); const btn = () => [...el(31).querySelectorAll('button')].find((x) => /more|less/i.test(x.innerText)); btn().click(); await w(700 * K); await at(btn(), 200); btn().click(); await w(700 * K); const p = y('[data-id="31"] [data-p="0"]'), q = y(btn()); return [p > -8 && p < 250 && q > 0 && q < 260, `its first line at ${Math.round(p)}, the button at ${Math.round(q)} (it was at 200)`] },
  'larger type, and back': async () => { await go(); await at(31); return still(31, async () => { document.documentElement.style.fontSize = '20px'; await w(350); document.documentElement.style.fontSize = '' }) },
  'a narrower column': async () => { await go(); await at(31); return still(31, () => cls('h-96 max-w-64!')) },
  'the keyboard of a phone, up and down': async () => { await go(); await at(31); return still(31, async () => { cls('h-48'); await w(350); cls('h-96') }) },
  'a list of your own elements: above it grows, goes': async () => { await go({ feed: true, days: false }); await at(31); return still(32, async () => { upd(20, { kind: 'tall' }); await w(250); set((a) => a.filter((m) => m.id > 4)) }) },
  'your code goes to a message in the same step as older ones come': async () => { await go(); await at(31); set((a) => [...Array.from({ length: 20 }, (_, i) => ({ id: i - 20 })), ...a]); await new Promise((r) => { const o = new MutationObserver(() => { o.disconnect(); r() }); o.observe(b(), { childList: true, subtree: true }) }); el(-10).scrollIntoView({ block: 'center' }); await w(400 * K); return [Math.abs(y(-10) + el(-10).offsetHeight / 2 - b().clientHeight / 2) < 40, `it stands at ${Math.round(y(-10))}`] },
  'the same, before anything has seen them': async () => { await go(); await at(31); flushSync(() => set((a) => [...Array.from({ length: 20 }, (_, i) => ({ id: i - 20 })), ...a])); el(-10).scrollIntoView({ block: 'center' }); await w(400 * K); return [Math.abs(y(-10) + el(-10).offsetHeight / 2 - b().clientHeight / 2) < 40, `it stands at ${Math.round(y(-10))}`] },
  'a long text one is in the middle of, a narrower column': async () => { await go(); await ready(31, { kind: 'one', from: 'them' }); const t = () => el('[data-id="31"] [data-one]'); await at(31, -500); const word = () => { const r = new Range(), n = t().firstChild; let a = 0, z = n.length; const line = b().getBoundingClientRect().top + 4; while (z - a > 1) { const m = (a + z) >> 1; r.setStart(n, m); r.setEnd(n, m + 1); if (r.getBoundingClientRect().bottom < line) a = m; else z = m } return a }; const a = word(); cls('h-96 max-w-72!'); await w(400 * K); const z = word(); return [Math.abs(a - z) < 260, `letter ${a} at the top, then ${z}`] },
  'your code goes to a message while the box is on its way to the end': async () => { await go(); set((a) => [...a, ...Array.from({ length: 6 }, (_, k) => ({ id: 60 + k, from: 'them' }))]); await w(120); el(20).scrollIntoView({ block: 'start' }); await w(1200 * K); return [Math.abs(y(20)) < 60, `it stands at ${Math.round(y(20))}`] },
  'your own message goes to the end': async () => { await go(); await at(31); set((a) => [...a, { id: 60, from: 'me' }]); await w(1400 * K); return [gap() < 2 && !away(), `${Math.round(gap())} from the end`] },
  '1,000 messages: 20 come above, 3 under': async () => { await go({ n: 1000 }); await w(1500 * K); await at(960); return still(961, async () => { for (let i = 0; i < 3; i++) { set((a) => [...a, { id: a.at(-1).id + 1, from: 'them' }]); await w(100) } set((a) => [...Array.from({ length: 20 }, (_, i) => ({ id: i - 20 })), ...a]) }, 900) },
  // ── On its way ── (the first is what the others are measured with)
  'wheel: nothing else happens': ['wheel', null],
  'wheel: older ones come': ['wheel', 'older'],
  'wheel: a picture above loads': ['wheel', 'img'],
  'wheel: one above is deleted': ['wheel', 'del'],
  'wheel: one under it comes': ['wheel', 'new'],
  'Page Up: nothing else happens': ['key', null],
  'Page Up: older ones come': ['key', 'older'],
  'Page Up: a picture above loads': ['key', 'img'],
  'Page Up: one above is deleted': ['key', 'del'],
  'finger: nothing else happens': ['finger', null],
  'finger: older ones come': ['finger', 'older'],
  'finger: a picture above loads': ['finger', 'img'],
  'finger: one above is deleted': ['finger', 'del'],
  'a flick: nothing else happens': ['fling', null],
  'a flick: older ones come': ['fling', 'older'],
  'a flick: a picture above loads': ['fling', 'img'],
  'the bar is taken by hand while a Trace folds at the end (5 times)': ['bar', 'fold'],
  'Home on a message, older ones come on the way': async () => { await go(); el(59).focus({ preventScroll: true }); await up(600); el(40).focus({ preventScroll: true }); el(40).dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true, cancelable: true })); window.LOG = []; const t = watch(() => b().scrollTop); await w(90); set((a) => [...Array.from({ length: 20 }, (_, i) => ({ id: i - 20 })), ...a]); await w(1500 * K); const p = y(0); return [p > -2 && p < 60 && document.activeElement === el(0), `it stands at ${Math.round(p)}` + (DBG ? document.activeElement.dataset.id + ' ' + t().all.filter((v, i, a) => v !== a[i - 1]).join(' ') + LOG.join('; ') : '')] },
  'Home on a message while an answer is written': async () => { await go(); upd(59, { kind: 'tall', n: 2, from: 'them' }); await w(900 * K); let n = 3; const i = setInterval(() => upd(59, { n: n++ }), 50); await w(300); el(59).focus({ preventScroll: true }); el(59).dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true, cancelable: true })); await w(1700 * K); clearInterval(i); const p = y(0); return [p > -2 && p < 60, `it stands at ${Math.round(p)}`] },
  'Home on a message, a picture above it loads on the way': async () => { await go(); await ready(2, { kind: 'img', h: 0 }); await at(20); el(20).focus({ preventScroll: true }); el(20).dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true, cancelable: true })); window.LOG = []; const t = watch(() => b().scrollTop); await w(90); upd(2, { h: 300 }); await w(1500 * K); const p = y(0); return [p > -2 && p < 60, `it stands at ${Math.round(p)}` + (DBG ? document.activeElement.dataset.id + t().all.filter((v, i, a) => v !== a[i - 1]).join(' ') + LOG.join('; ') : '')] },
  'the button is pressed, one above grows on the way': async () => { await go(); await up(900); [...document.querySelectorAll('button[aria-label]')].find((x) => /newest/.test(x.ariaLabel)).click(); await w(80); upd(20, { kind: 'tall' }); await w(1400 * K); return [gap() < 2 && !away(), `${Math.round(gap())} from the end`] },
  // ── At the end ──
  'end: older ones come above': async () => { await go(); return quiet(() => set((a) => [...Array.from({ length: 20 }, (_, i) => ({ id: i - 20 })), ...a])) },
  'end: a conversation of five opens and loads what is older': async () => { slow = 500; mount({ n: 5, older: true }); slow = 500; await w(350); const e = el(4), t = watch(() => foot(e)); await w(2600 * K); const r = t(); return [Math.abs(r.max) <= 1 && gap() < 2 && loads > 0, `${loads} loads, ${r.max} at most, ${Math.round(gap())} from the end`] },
  'end: one far above grows, and shrinks': async () => { await go(); return quiet(async () => { upd(20, { kind: 'tall' }); await w(400 * K); upd(20, { kind: 'text' }) }) },
  'end: a picture above loads': async () => { await go(); await ready(20, { kind: 'img', h: 0 }); return quiet(() => { el('[data-id="20"] .bg-red-600').style.height = '220px' }) },
  'end: several above are deleted': async () => { await go(); return quiet(() => set((a) => a.filter((m) => m.id < 18 || m.id > 24))) },
  'end: the keyboard of a phone, up and down': async () => { await go(); return quiet(async () => { cls('h-48'); await w(400 * K); cls('h-96') }) },
  'end: larger type, a narrower column': async () => { await go(); document.documentElement.style.fontSize = '20px'; await w(500 * K); const g = gap(); document.documentElement.style.fontSize = ''; cls('h-96 max-w-64!'); await w(500 * K); return [g < 2 && gap() < 2 && !away(), `${Math.round(g)}, ${Math.round(gap())} from the end`] },
  'end: a message comes, smoothly': async () => { await go(); return smooth(() => set((a) => [...a, { id: 60, from: 'them' }])) },
  'end: one comes and the oldest goes, smoothly': async () => { await go({ days: false, line: true }); return smooth(() => set((a) => [...a.slice(1), { id: 60, from: 'them', text: 'Line' }])) },
  'end: five times one comes and the oldest goes': async () => { await go({ days: false }); return smooth(async () => { for (let i = 0; i < 5; i++) { set((a) => [...a.slice(1), { id: a.at(-1).id + 1, from: 'them' }]); await w(110) } }) },
  'end: a message comes while one above grows': async () => { await go(); return smooth(() => set((a) => [...a.map((m) => (m.id === 20 ? { ...m, kind: 'tall' } : m)), { id: 60, from: 'them' }])) },
  'end: an answer is written, its Trace folds': async () => { await go(); let worst = 0; const g = watch(() => gap()), a = watch(away); set((l) => [...l, { id: 60, plain: true, kind: 'answer', streaming: true, n: 1 }]); await w(700 * K); for (let i = 2; i < 24; i++) { upd(60, { n: i }); await w(60) } upd(60, { streaming: false }); await w(1700 * K); const s = a(); return [gap() < 2 && !s.max, `${Math.round(gap())} from the end${s.max ? ', the button came' : ''}`] },
  'end: words go on after the Trace has folded, 14 every 40 ms (5 times)': () => times(5, async () => { await go({ n: 20 }); return answered(14, 40, 900) }),
  'end: words go on after the Trace has folded, 5 every 25 ms (12 times)': () => times(12, async () => { await go({ n: 20 }); return answered(5, 25, 900) }),
  'end: words go on after the Trace has folded, 60 every 200 ms (5 times)': () => times(5, async () => { await go({ n: 20 }); return answered(60, 200, 900) }),
  'end: the same after Retry: the old answer goes (5 times)': () => times(5, async () => { await go({ n: 20 }); set((a) => [...a, { id: 899, plain: true, kind: 'work', text: 'One reads this line of the letter. '.repeat(40) }]); await w(900 * K); return answered(14, 40, 900, () => set((a) => a.filter((m) => m.id !== 899))) }),
  // (Less room at rest, and words in the very moment before the scroll that made is heard: UI SDK takes it for a hand.)
  'end: at rest one above folds and words come at once (8 times)': () => times(8, async (i) => { await go({ n: 30 }); upd(29, { text: 'Word '.repeat(200) }); upd(20, { text: 'x '.repeat(400) }); await w(1200 * K); const t = watch(away); await new Promise((r) => requestAnimationFrame(() => { flushSync(() => upd(20, { text: 'x '.repeat(400 - 40 * (i + 1)) })); setTimeout(() => { flushSync(() => upd(29, { text: 'Word '.repeat(300) })); r() }, 0) })); await w(900 * K); const c = t().max; return [gap() < 2 && !c, `${c ? 'lost, ' : ''}${Math.round(gap())}`] }),
  // (Gliding to the end: a fold takes the box up, something reads the layout, words come, and only then we hear of any of it.)
  'end: gliding there one above folds and words come at once (8 times)': () => times(8, async (i) => { await go({ n: 30 }); upd(29, { text: 'Word '.repeat(200) }); upd(20, { text: 'x '.repeat(400) }); await w(1200 * K); const t = watch(away); upd(29, { text: 'Word '.repeat(260) }); await w(140); await new Promise((r) => setTimeout(() => { const e = el('[data-id="20"] [data-glass-message-body]') ?? el(20); e.style.display = 'none'; void b().scrollHeight; void b().scrollTop; flushSync(() => upd(29, { text: 'Word '.repeat(320 + 10 * i) })); r() }, 0)); await w(900 * K); const c = t().max; return [gap() < 2 && !c, `${c ? 'lost, ' : ''}${Math.round(gap())}`] }),
  'end: your code scrolls up a little, right after one above folded': async () => { await go({ n: 30 }); upd(20, { text: 'x '.repeat(400) }); await w(1200 * K); flushSync(() => upd(20, { text: 'x' })); await w(300 * K); const at = b().scrollTop - 150; b().scrollTop = at; await w(900 * K); return [Math.abs(b().scrollTop - at) < 2, `${Math.round(b().scrollTop - at)} from where it was put`] },
  'your code goes to a message from a timer while words come (10 times)': () => times(10, async (i) => { await go({ n: 30 }); let text = 'Word '.repeat(60); upd(29, { text }); await w(700 * K); const t = setInterval(() => { text += 'and more words '; upd(29, { text }) }, 30); await w(300 + 23 * i); el(10).scrollIntoView({ block: 'center' }); await w(700 * K); clearInterval(t); const r = el(10).getBoundingClientRect(), b0 = b().getBoundingClientRect(), off = Math.round(r.top + r.height / 2 - b0.top - b0.height / 2); return [Math.abs(off) < 40, `${off}`] }),
  'end: three questions in a row': async () => { await go({ n: 20 }); return times(3, (i) => answered(14, 40, 900 + i)) },
  // ── Not on the screen ──
  'hidden while one reads, two come, shown again': async () => { await go({ n: 60, older: true }); await at(31, 30); loads = 0; hide(true); await w(300); set((a) => [...a, { id: 60, from: 'them' }]); await w(100); set((a) => [...a, { id: 61, from: 'them' }]); await w(1500 * K); const l = loads; hide(false); await w(500 * K); const b2 = [...document.querySelectorAll('button[aria-label]')].find((x) => /new message/.test(x.ariaLabel))?.ariaLabel; return [Math.abs(y(31) - 30) <= 1 && !l && b2 === '2 new messages', `at ${Math.round(y(31))} (30 before), ${l} loads, the button says ${b2}`] },
  'hidden while one reads, one above grows, shown again': async () => { await go(); await at(31, 30); hide(true); await w(200); upd(20, { kind: 'tall' }); await w(200); hide(false); await w(500 * K); return [Math.abs(y(31) - 30) <= 1, `at ${Math.round(y(31))} (30 before)`] },
  'a list of your own elements: hidden, one comes, shown; one above grows': async () => { await go({ feed: true, days: false }); await at(31, -10); hide(true); await w(200); set((a) => [...a, { id: 60, from: 'them' }]); await w(200); hide(false); await w(500 * K); return still(31, () => upd(20, { kind: 'img', h: 200 })) },
  'end: hidden, two come, shown again': async () => { await go({ n: 60, older: true }); loads = 0; hide(true); await w(300); set((a) => [...a, { id: 60, from: 'them' }]); await w(100); set((a) => [...a, { id: 61, from: 'them' }]); await w(1500 * K); const l = loads; hide(false); await w(900 * K); return [gap() < 2 && !away() && !l, `${Math.round(gap())} from the end, ${l} loads`] },
  'end: hidden from the first, shown': async () => { mount({ n: 60, older: true, hidden: true }); loads = 0; await w(1500 * K); const l = loads; hide(false); await w(900 * K); return [gap() < 2 && !away() && !l, `${Math.round(gap())} from the end, ${l} loads`] },
  'the panel is folded to no width, and opened': async () => { await go(); await at(31, 30); cls('h-96 max-w-0! border-0!'); await w(400 * K); cls('h-96'); await w(500 * K); return [Math.abs(y(31) - 30) <= 30, `at ${Math.round(y(31))} (30 before)`] },
}
/** One moves by hand, and something happens meanwhile: what one looked at ends where it does when nothing happens. */
const moved = {}
async function onTheWay(p, how, what, phone, K) {
  if (how === 'bar') { // The box is still on its way to the end, and must not go on against the hand.
    const l = []; let ok = true
    for (let i = 0; i < 5; i++) {
      await p.evaluate(async (late) => { await go({ n: 20 }); set((a) => [...a, { id: 900, plain: true, kind: 'work', busy: true, streaming: true, text: '' }]); await w(400); let n = 0; upd(900, { busy: false }); clearInterval(window.words); window.words = setInterval(() => upd(900, { text: 'One reads this line of the letter, and it goes on for a while. '.repeat(60).slice(0, (n += 25)) }), 50); await w(900 + late) }, i * 70)
      const [x, y, from] = await p.evaluate(() => { const r = b().parentElement.querySelector('[data-slot=scroll-area-thumb]').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2, b().scrollTop] })
      await p.mouse.move(x, y); await p.mouse.down(); for (let k = 1; k <= 10; k++) { await p.mouse.move(x, y - k * 6); await p.waitForTimeout(25) } await p.waitForTimeout(500)
      const held = await p.evaluate(() => b().scrollTop); await p.mouse.up(); await p.waitForTimeout(500 * K)
      const end = await p.evaluate(() => { clearInterval(words); return b().scrollTop }); ok &&= held < from - 60 && end <= held + 2; l.push([from, held, end].map(Math.round).join(' → '))
    }
    return [ok, l.join(' | ')]
  }
  await p.evaluate(`window.N = ${how === 'fling' ? 9 : 11}`)
  await p.evaluate(async (w) => { await go({ older: w === 'older' }); if (w !== 'older') { upd(5, { kind: 'img', h: w === 'img' ? 0 : 100 }) } await w_(900); if (w === 'older') { slow = 150; window.loads = 0 } await at(w === 'older' ? N : 34, 200); window.E = el(w === 'older' ? N : 34); window.Y = y(E); window.T = watch(() => y(E)) }, what).catch((e) => { throw e })
  const act = () => p.evaluate((w) => { if (w === 'img') upd(5, { h: 260 }); if (w === 'del') set((a) => a.filter((m) => m.id !== 5)); if (w === 'new') set((a) => [...a, { id: 60, from: 'them' }]) }, what)
  const r = await p.locator('[data-slot=scroll-area-viewport]').boundingBox(), x = r.x + 150
  if (how === 'wheel') { await p.mouse.move(x, r.y + 200); for (let i = 0; i < 6; i++) { await p.mouse.wheel(0, -100); await p.waitForTimeout(50); if (i === 2) await act() } }
  else if (how === 'key') { await p.evaluate(() => b().focus({ preventScroll: true })); await p.keyboard.press('PageUp'); await p.waitForTimeout(60); await act(); await p.waitForTimeout(500 * K); await p.keyboard.press('PageUp') }
  else {
    const flick = how === 'fling', c = await p.context().newCDPSession(p), t = (type, y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: y === undefined ? [] : [{ x, y: r.y + y }] })
    if (flick) await p.slow(1) // (or the last touch comes late, and there is no swing in it)
    for (let k = 0; k < 3; k++) { await t('touchStart', 60); for (let i = 1; i <= (flick ? 6 : 10); i++) { await t('touchMove', 60 + i * (flick ? 45 : 22)); await p.waitForTimeout(flick ? 8 : 16); if (k === 1 && i === 5 && how === 'finger') await act() } if (how === 'finger') { for (let i = 0; i < 6; i++) { await t('touchMove', 280); await p.waitForTimeout(30) } } await t('touchEnd'); if (flick) { await p.slow(); await p.waitForTimeout(120); await act() } await p.waitForTimeout(how === 'fling' ? 700 : 120) ; if (how === 'fling') break }
  }
  await p.waitForTimeout(1300 * K)
  const [end, back, n, s] = await p.evaluate(() => { const r = T(); let back = 0; r.all.reduce((p, v) => (back = Math.min(back, v - p), v), 0); return [Math.round(y(E) - Y), back, loads, r.all.filter((v, i) => i % 3 === 0 && v !== r.all[i - 3])] })
  if (!what) moved[how] = end
  const want = moved[how], tol = how === 'finger' ? 24 : 2
  // (A flick is never the same twice, and on a busy machine none at all, so it has four tries: it has to go on, well after the hand has let go and the other thing has happened.)
  if (how === 'fling') return [end > 330 && back >= -2 && (what !== 'older' || n > 0), `went ${end}, ${back} back at most${what === 'older' ? `, ${n} loads` : ''}${process.env.DBG ? ' ' + s.join(' ') : ''}`]
  return [Math.abs(end - want) <= tol && back >= -2 && want > 100 && (what !== 'older' || n > 0), `went ${end}${what ? ` (alone ${want})` : ''}, ${back} back at most${what === 'older' ? `, ${n} loads` : ''}${process.env.DBG ? ' ' + s.join(' ') : ''}`]
}

const names = (process.env.ONLY ?? '').split(',').filter(Boolean)
if (process.argv[3] === 'table') {
  // node scroller.cjs x table <log> <log> …: one table of the runs
  const rows = {}, heads = []; for (const f of process.argv.slice(4)) for (const l of fs.readFileSync(f, 'utf8').split('\n')) { const m = l.match(/^(PASS|FAIL) \[(.*?)\] (.*?) :: (.*)$/); if (!m) continue; const h = path.basename(f).split('.')[0] + ' ' + m[2]; if (!heads.includes(h)) heads.push(h); (rows[m[3]] ??= {})[h] = m[1] === 'PASS' ? '·' : 'F' }
  heads.forEach((h, i) => console.log(String.fromCharCode(97 + i), h)); console.log(''.padEnd(66), heads.map((_, i) => String.fromCharCode(97 + i)).join(' ')); for (const [k, v] of Object.entries(rows)) console.log(k.padEnd(66), heads.map((h) => v[h] ?? ' ').join(' ')); console.log('FAILED'.padEnd(66), heads.map((h) => Object.values(rows).filter((v) => v[h] === 'F').length).join(' ')); process.exit()
}
{ const l = lib.launch; lib.launch = async () => lib.inside(await l()) }
lib.run(process.argv[2], async ({ ok, browser, url }) => {
  for (const ph of (process.env.PH ?? '0,1').split(',')) for (const slow of (process.env.SLOW ?? '1,6').split(',')) for (const mode of (process.env.MODE ?? 'browser,none').split(',')) {
    const phone = ph === '1', K = +slow > 1 ? 2 : 1
    const c = await browser.newContext({ viewport: phone ? { width: 390, height: 844 } : { width: 900, height: 700 }, ...(phone ? { hasTouch: true, isMobile: true, deviceScaleFactor: 2 } : { hasTouch: true }), colorScheme: 'dark' })
    await c.addInitScript(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { return /webgl/.test(t) ? null : g.call(this, t, ...a) } })
    const p = await c.newPage(); p.setDefaultTimeout(60000); const head = `[${phone ? 'phone' : 'desktop'} x${slow} ${mode}]`
    const errors = []; p.on('pageerror', (e) => errors.push(e.message)); p.on('console', (m) => m.type() === 'error' && !/404|favicon/.test(m.text()) && errors.push(m.text().slice(0, 300)))
    await p.goto(url + 'index.html'); await p.waitForSelector('[data-glass-message]'); await p.evaluate(`(${TOOLS})();window.K=${K};window.w_=window.w;window.DBG=${!!process.env.DBG};window.LOG=[]`)
    if (mode === 'none') await p.addStyleTag({ content: '[data-slot=scroll-area-viewport]{overflow-anchor:none!important}' })
    if (mode === 'auto') await p.addStyleTag({ content: '[data-slot=scroll-area-viewport]{overflow-anchor:auto!important}' })
    const cdp = await c.newCDPSession(p); p.slow = (rate = +slow) => cdp.send('Emulation.setCPUThrottlingRate', { rate }); if (+slow > 1) await p.slow()
    for (const [name, f] of Object.entries(C)) {
      const alone = Array.isArray(f) && !f[1]
      if (names.length && !names.some((n) => name.includes(n)) && !(alone && names.some((n) => n.startsWith(name.split(':')[0] + ':')))) continue
      if (Array.isArray(f) && (f[0] === 'wheel' || f[0] === 'bar') && phone) continue
      let r; try { for (let n = 0; n < (f[0] === 'fling' ? 4 : 1) && !r?.[0]; n++) r = await (Array.isArray(f) ? onTheWay(p, f[0], f[1], phone, K) : p.evaluate(`(${f})()`)) } catch (e) { r = [false, 'ERR ' + e.message.slice(0, 200)] }
      ok(`${head} ${name} ::`, r[0], r[1])
    }
    if (errors.length) ok(`${head} no error in the page ::`, false, errors.slice(0, 3).join(' / '))
    await c.close()
  }
})
