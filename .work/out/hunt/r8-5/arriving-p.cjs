// node arriving.cjs <tree>   How the words of an answer come in while it is written, at every speed.
//   ONLY=125,markdown   DEV=1 (React's development build)   DUMP=<file> (every step of every case, to compare two trees with)   SHOT=<folder> (pictures on the way)
// The clock of the page is ours: a step is 10 ms whatever the machine does, so two trees can be compared frame by frame.
// (In Markdown a sign that turns into a heading or a list takes letters away, so a few of the next may be seen first.)
// What must hold: the words one waits for are never more than a quarter of a second behind, none is seen before the one before it, and 500 ms after the last letters none is unseen.
const lib = require('/home/user/liquid-glass/.work/tools/lib.cjs'), fs = require('fs'), path = require('path'), cp = require('child_process')
const PP = `{ name: "patch", enforce: "pre", transform(code, id) { const n = id.split("/").pop().split("?")[0]; let c = code; for (const [f, a, b] of ${JSON.stringify(require("./patches.cjs")[process.env.PATCH])}) if (f === n) { if (!c.includes(a)) throw new Error("patch misses " + a); c = c.replace(a, () => b) } return c } },`
lib.build = (t) => {
  const root = lib.tree(t), lab = path.join(root, '.lab', String(process.pid)), out = path.join(lib.WORK, 'out', t, `lab-${process.pid}`)
  process.on('exit', () => { for (const d of [lab, out]) try { fs.rmSync(d, { recursive: true, force: true }) } catch {} })
  fs.mkdirSync(lab, { recursive: true })
  fs.copyFileSync('/home/user/liquid-glass/.work/tools/arriving-scenes.tsx', path.join(lab, 'main.tsx'))
  fs.writeFileSync(path.join(lab, 'index.html'), `<!doctype html><html lang="en" data-theme="dark"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body><div id="root"></div><script type="module" src="./main.tsx"></script></body></html>`)
  fs.writeFileSync(path.join(lab, 'lab.css'), `@import '../../src/styles.css';\n@source '../../src/components/liquid-glass';\n@source './';\n`)
  fs.writeFileSync(path.join(lab, 'vite.config.ts'), `import tailwindcss from '@tailwindcss/vite'\nimport react from '@vitejs/plugin-react'\nimport { defineConfig } from 'vite'\nimport { resolve } from 'node:path'\nexport default defineConfig({ root: import.meta.dirname, base: './', logLevel: 'warn', resolve: { alias: { '@': resolve(import.meta.dirname, '../../src'), '#': resolve(import.meta.dirname, '../../src') } }, plugins: [${PP}tailwindcss(), react()], build: { outDir: ${JSON.stringify(out)}, emptyOutDir: true, chunkSizeWarningLimit: 9999, minify: false } })\n`)
  cp.execSync(`node_modules/.bin/vite build -c .lab/${process.pid}/vite.config.ts ${process.env.DEV ? '--mode development' : ''}`, { cwd: root, stdio: ['ignore', 'pipe', 'inherit'], env: { ...process.env, NODE_ENV: process.env.DEV ? 'development' : 'production' } })
  return out
}
/** In the page: which letters of the answer are in which shade now (0 is unseen, 9 is whole). */
const LOOK = () => { window.look = () => {
  const el = [...document.querySelectorAll('[data-glass-message-body]')].at(-1), walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), from = new Map(); let n = 0, last = 0
  for (let t = walk.nextNode(); t; t = walk.nextNode()) { from.set(t, n); n += t.data.length }
  const a = new Uint8Array(n).fill(9)
  for (let i = 0; i < 9; i++) for (const r of CSS.highlights.get(`glass-fresh-${i}`) ?? []) if (from.has(r.startContainer)) for (let k = from.get(r.startContainer) + r.startOffset; k < from.get(r.endContainer) + r.endOffset; k++) a[k] = i
  // (Spaces are not seen anyway.)
  const text = el.textContent; let early = 0; last = 9
  for (let k = 0; k < n; k++) if (text[k].trim()) { if (a[k] > last) early++; last = Math.min(last, a[k]) }
  const caret = [...el.closest('[data-glass-message]').querySelectorAll('span[aria-hidden]')].find((s) => /translate/.test(s.style.transform))
  return { n, unseen: [...a].filter((s, k) => !s && text[k].trim()).length, early, shades: [...a].map((s) => s).join('').replace(/^9+/, (m) => m.length + '+'), caret: caret?.style.transform ?? '' }
} }
// name: [kind, letters at a time, ms between them, how much is written]
const CASES = { 'plain, 30 letters a second': ['plain', 3, 100, 200], 'plain, 60 letters a second': ['plain', 3, 50, 300], 'plain, 125 letters a second': ['plain', 5, 40, 700], 'plain, 200 letters a second': ['plain', 8, 40, 1200], 'plain, 350 letters a second': ['plain', 14, 40, 2000], 'plain, 750 letters a second': ['plain', 30, 40, 3000], 'plain, 750 letters a second, five times a second': ['plain', 150, 200, 3000], 'plain, 2,000 letters a second': ['plain', 32, 16, 6000], 'plain, 4,000 letters in one piece': ['plain', 4000, 40, 4000], 'plain, 125 letters a second, then 750': ['plain', [5, 30], 40, 2400], 'bubble, 350 letters a second': ['bubble', 14, 40, 1500], 'markdown, 125 letters a second': ['markdown', 5, 40, 900], 'markdown, 350 letters a second': ['markdown', 14, 40, 2600], 'markdown, 750 letters a second': ['markdown', 30, 40, 3000], 'the thoughts of a Trace, 350 letters a second': ['trace', 14, 40, 900] }
const only = (process.env.ONLY ?? '').split(',').filter(Boolean)
lib.run(process.argv[2], async ({ ok, browser, url }) => {
  const dump = {}
  for (const reduced of [false, true]) {
    const c = await browser.newContext({ viewport: { width: 720, height: 680 }, colorScheme: 'dark', reducedMotion: reduced ? 'reduce' : 'no-preference' })
    await c.addInitScript(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { return /webgl/.test(t) ? null : g.call(this, t, ...a) } })
    const p = await c.newPage(); p.setDefaultTimeout(60000); const errors = []; p.on('pageerror', (e) => errors.push(e.message)); p.on('console', (m) => m.type() === 'error' && !/404|favicon/.test(m.text()) && errors.push(m.text().slice(0, 300)))
    await p.clock.install({ time: 0 }); await p.goto(url + 'index.html'); await p.waitForSelector('[data-glass-message]', { state: 'attached' }); await p.clock.pauseAt(5000); await p.evaluate(`(${LOOK})()`)
    for (const [name, [kind, by, every, all]] of Object.entries(CASES)) {
      if ((only.length && !only.some((o) => name.includes(o))) || (reduced && !/350|one piece/.test(name))) continue
      await p.evaluate((kind) => mount({ kind }), kind); await p.clock.runFor(1000)
      const steps = []; let n = 0, worst = 0, early = 0, wait = 0, blink = 0, before = 0, t = 0; const born = []
      const text = await p.evaluate(([kind, all]) => (kind === 'markdown' ? MARK : PLAIN).slice(0, all), [kind, all])
      const step = async () => { await p.clock.runFor(10); t += 10; const s = await p.evaluate(() => look()); steps.push(s.shades + '|' + s.caret); worst = Math.max(worst, s.unseen); early = Math.max(early, s.early); if (s.unseen) while (born.length && born[0][1] <= s.n - s.unseen) born.shift(); else born.length = 0; if (born.length) wait = Math.max(wait, t - born[0][0]); blink = Math.max(blink, before - s.unseen); before = s.unseen; return s }
      while (n < text.length) { const b = Array.isArray(by) ? by[n < text.length / 2 ? 0 : 1] : by; n = Math.min(text.length, n + b); const len = await p.evaluate(([s, on]) => { say(s, on); return [...document.querySelectorAll('[data-glass-message-body]')].at(-1).textContent.length }, [text.slice(0, n), true]); born.push([t, len]); for (let k = 0; k < Math.max(1, Math.round(every / 10)); k++) { await step(); if (process.env.SHOT && n >= text.length * 0.6 && !born.shot && k === 0) { born.shot = 1; await p.screenshot({ path: path.join(process.env.SHOT, `${name.replace(/[ ,]+/g, '-')}${reduced ? '-reduced' : ''}.png`) }) } } }
      await p.evaluate((s) => say(s, false), text); let left; for (let k = 0; k < 50; k++) left = await step()
      const later = left.unseen; let ms = 500; while (left.unseen && ms < 30000) { left = await step(); ms += 10 }
      dump[(reduced ? 'reduced, ' : '') + name] = steps
      ok(`${reduced ? 'reduced motion, ' : ''}${name} ::`, !later && (!early || kind === 'markdown') && wait <= 300, `${later} letters unseen 500 ms after the last${later ? ` (all of them after ${ms} ms)` : ''}; ${worst} unseen at most, ${wait} ms the longest wait, ${early} seen before those before them, ${blink} come at once at most`)
    }
    if (errors.length) ok('no error in the page ::', false, errors.slice(0, 3).join(' / ')); await c.close()
  }
  if (process.env.DUMP) fs.writeFileSync(process.env.DUMP, JSON.stringify(dump))
})
