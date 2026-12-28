// Shared by the tools: a browser, a static server, and the lab page built from a worktree's demos.
const http = require('http'), fs = require('fs'), path = require('path'), cp = require('child_process'), os = require('os')
const pw = (() => { for (const n of ['playwright', 'playwright-core', process.env.PLAYWRIGHT].filter(Boolean)) try { return require(n) } catch {} throw new Error('no playwright: run .work/setup.sh') })()
const mac = process.platform === 'darwin'
/** `.work` in the checkout this file is in. */
exports.WORK = path.resolve(__dirname, '..')
exports.tree = (t) => (t === 'main' ? path.resolve(exports.WORK, '..') : path.join(exports.WORK, 'trees', t))
// (A cloud machine has no graphics card: there Chromium draws WebGL in software. It looks the same and is several times slower: no measuring of frames there.)
const GL = mac ? ['--use-angle=metal'] : ['--use-angle=swiftshader', '--enable-unsafe-swiftshader']
exports.launch = (name = 'chromium') => name === 'chromium'
  ? pw.chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), headless: true, args: ['--headless=new', ...GL, '--ignore-gpu-blocklist', '--mute-audio', ...(process.env.BARS ? [] : ['--hide-scrollbars'])], ...(process.env.BARS ? { ignoreDefaultArgs: ['--hide-scrollbars'] } : {}) })
  : pw[name].launch()
const T = { html: 'text/html; charset=utf-8', js: 'text/javascript', mjs: 'text/javascript', pdf: 'application/pdf', css: 'text/css', png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp', svg: 'image/svg+xml', mp4: 'video/mp4', mp3: 'audio/mpeg', wav: 'audio/wav' }
exports.serve = (dir) => new Promise((ok) => { const s = http.createServer((q, r) => { const f = path.join(dir, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); return r.end() } r.writeHead(200, { 'content-type': T[f.split('.').pop()] ?? 'application/octet-stream', 'content-length': d.length }); r.end(d) }) }).listen(0, '127.0.0.1', () => ok({ url: `http://127.0.0.1:${s.address().port}/`, close: () => s.close() })) })
/** Builds the lab: every demo of the worktree, one at a time on the docs' stage (`?d=<demo id>&theme=dark`). About two seconds. */
exports.build = (t) => {
  const root = exports.tree(t), lab = path.join(root, '.lab', String(process.pid)), out = path.join(exports.WORK, 'out', t, `lab-${process.pid}`)
  process.on('exit', () => { for (const d of [lab, out]) try { fs.rmSync(d, { recursive: true, force: true }) } catch {} })
  fs.mkdirSync(lab, { recursive: true })
  fs.writeFileSync(path.join(lab, 'index.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>lab</title><script>const q=new URLSearchParams(location.search);document.documentElement.dataset.theme=q.get('theme')||'light';document.documentElement.dir=q.get('dir')||'ltr'</script></head><body><div id="root"></div><script type="module" src="./main.tsx"></script></body></html>`)
  fs.writeFileSync(path.join(lab, 'main.tsx'), `import { createRoot } from 'react-dom/client'\nimport './lab.css'\nconst demos = import.meta.glob<{ default: React.ComponentType }>('../../src/docs/demos/*.tsx')\nconst q = new URLSearchParams(location.search)\nconst ids = (q.get('d') ?? '').split(',')\nPromise.all(ids.map((d) => demos[\`../../src/docs/demos/\${d}.tsx\`]?.() ?? Promise.reject(new Error('no demo ' + d)))).then((m) =>\n  createRoot(document.getElementById('root')!).render(<main className="mx-auto flex max-w-[860px] flex-col gap-6 p-4">{m.map(({ default: D }, i) => <section key={i} data-stage={ids[i]} className="relative flex min-h-[340px] flex-col items-center justify-center rounded-2xl bg-stage px-4 py-10 sm:px-8 [&:has(>[data-bleed])]:px-0"><D /></section>)}</main>),\n)\n`)
  fs.writeFileSync(path.join(lab, 'lab.css'), `@import '../../src/styles.css';\n@source '../../src/docs/demos';\n@source '../../src/components/liquid-glass';\n@source './';\n`)
  fs.writeFileSync(path.join(lab, 'vite.config.ts'), `import tailwindcss from '@tailwindcss/vite'\nimport react from '@vitejs/plugin-react'\nimport { defineConfig } from 'vite'\nimport { resolve } from 'node:path'\nexport default defineConfig({ root: import.meta.dirname, base: './', publicDir: '../../public', logLevel: 'warn', resolve: { alias: { '@': resolve(import.meta.dirname, '../../src'), '#': resolve(import.meta.dirname, '../../src') } }, plugins: [tailwindcss(), react()], build: { outDir: ${JSON.stringify(out)}, emptyOutDir: true, chunkSizeWarningLimit: 9999, minify: false } })\n`)
  cp.execSync(`node_modules/.bin/vite build -c .lab/${process.pid}/vite.config.ts`, { cwd: root, stdio: ['ignore', 'pipe', 'inherit'] })
  return out
}
const NOGL = () => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { return /webgl/.test(t) ? null : g.call(this, t, ...a) } }
const SLOTS = +process.env.SLOTS || os.cpus().length + 1
/** So many runs at a time on this machine, whoever asks: the rest wait their turn (a slot whose owner is gone is free). */
const turn = async () => {
  const dir = path.join(exports.WORK, 'out', '.slots'); fs.mkdirSync(dir, { recursive: true }); let said = false
  // (First come, first served: a run waits while an older one, still alive, is waiting too.)
  const line = path.join(exports.WORK, 'out', '.line'), mine = path.join(line, `${String(Date.now()).padStart(15, '0')}-${process.pid}`); fs.mkdirSync(line, { recursive: true }); fs.writeFileSync(mine, ''); const leave = () => { try { fs.unlinkSync(mine) } catch {} }; process.on('exit', leave)
  const first = () => { for (const f of fs.readdirSync(line).sort()) { if (path.join(line, f) === mine) return true; try { process.kill(+f.split('-')[1], 0); return false } catch { try { fs.unlinkSync(path.join(line, f)) } catch {} } } return true }
  for (;;) {
    if (first())
    for (let i = 0; i < SLOTS; i++) { const f = path.join(dir, String(i)); try { fs.writeFileSync(f, String(process.pid), { flag: 'wx' }); const free = () => { try { if (fs.readFileSync(f, 'utf8') === String(process.pid)) fs.unlinkSync(f) } catch {} }; process.on('exit', free); for (const s of ['SIGINT', 'SIGTERM', 'SIGHUP']) process.on(s, () => process.exit(1)); leave(); return } catch { try { process.kill(+fs.readFileSync(f, 'utf8'), 0) } catch (e) { if (e.code === 'ESRCH') try { fs.unlinkSync(f) } catch {} } } }
    if (!said) { said = true; console.log('(waiting for a free slot: another builder is testing)') }
    await new Promise((r) => setTimeout(r, 700))
  }
}
/** `run(async ({ open, ok, browser }) => …)`: open(demo, { theme, phone, reduced, nogl, dir, width, height, ...context }) gives a page with the demo ready. */
exports.run = async (t, fn, { engine = 'chromium', build = true } = {}) => {
  await turn()
  const dir = exports.build(t)
  const s = await exports.serve(dir), b = await exports.launch(engine); let failed = 0
  const ok = (name, value, extra = '') => { if (!value) failed++; console.log(value ? 'PASS' : 'FAIL', name, extra) }
  const open = async (d, { theme = 'light', phone, reduced, nogl, dir: way = 'ltr', width = 900, height = 760, ...o } = {}) => {
    const c = await b.newContext({ viewport: phone ? { width: 390, height: 844 } : { width, height }, ...(phone ? { hasTouch: true, ...(engine === 'firefox' ? {} : { isMobile: true }), deviceScaleFactor: 2 } : {}), colorScheme: theme, reducedMotion: reduced ? 'reduce' : 'no-preference', ...o })
    if (nogl) await c.addInitScript(NOGL)
    const p = await c.newPage(); p.setDefaultTimeout(mac ? 5000 : 45000)
    p.on('pageerror', (e) => ok(`no page error (${d})`, false, e.message.slice(0, 300)))
    p.on('console', (m) => m.type() === 'error' && !/404|favicon/.test(m.text()) && ok(`no console error (${d})`, false, m.text().slice(0, 300)))
    await p.goto(`${s.url}index.html?d=${d}&theme=${theme}&dir=${way}`); await p.waitForSelector('[data-stage] > *', { state: 'attached', timeout: 60000 }); await p.waitForTimeout(1100)
    return p
  }
  try { await fn({ open, ok, browser: b, url: s.url }) } catch (e) { ok('ran to the end', false, e.message.slice(0, 600)) }
  await b.close(); s.close(); console.log(failed ? `${failed} FAILED` : 'ALL PASS'); process.exitCode = failed ? 1 : 0
}
/** A contact sheet of pictures. */
exports.montage = async (b, out, cols, width, files) => { const p = await b.newPage({ viewport: { width: cols * width, height: 400 } }); await p.setContent(`<body style="margin:0;display:grid;grid-template-columns:repeat(${cols},1fr);gap:6px;background:#c0c;align-items:start">${files.map(([n, f]) => `<figure style="margin:0"><figcaption style="font:12px sans-serif;background:#ff0;padding:2px 6px">${n}</figcaption><img style="width:100%;display:block" src="data:image/png;base64,${fs.readFileSync(f).toString('base64')}"></figure>`).join('')}`); await p.screenshot({ path: out, fullPage: true }); await p.close() }
/** No page of a test reaches the outside: the built site carries the original author's visitor counter. (Over the launch, so that whatever replaces it below has to call this too.) */
exports.inside = (b) => {
  const guard = async (c) => { await c.route((u) => /^(https?|wss?):$/.test(u.protocol) && !/^(localhost|127\.0\.0\.1|\[::1\])$/.test(u.hostname), (r) => r.abort()); return c }
  const context = b.newContext.bind(b)
  b.newContext = async (o) => guard(await context(o))
  b.newPage = async (o) => { const c = await b.newContext(o), p = await c.newPage(); p.once('close', () => c.close().catch(() => {})); return p }
  return b
}
const launched = exports.launch
exports.launch = async (name) => exports.inside(await launched(name))
