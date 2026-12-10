// [PROD=1] node lab.cjs <main|before|old> <script.cjs>: a page with window.mount(ids, copies) / window.unmount() and counters (probe.js)
const lib = require('/home/user/liquid-glass/.work/tools/lib.cjs'), fs = require('fs'), path = require('path'), cp = require('child_process')
const T0 = lib.tree; lib.tree = (t) => (/^f[a-z]$/.test(t) ? path.join(__dirname, t) : T0(t))
lib.build = (t) => {
  const root = lib.tree(t), lab = path.join(root, '.lab', String(process.pid)), out = path.join(lib.WORK, 'out', t, `lab-${process.pid}`)
  process.on('exit', () => { for (const d of [lab, out]) try { fs.rmSync(d, { recursive: true, force: true }) } catch {} })
  fs.mkdirSync(lab, { recursive: true })
  fs.copyFileSync(path.join(__dirname, process.env.EXTRA ?? (t === 'old' ? 'extra-old.tsx' : 'extra.tsx')), path.join(lab, 'extra.tsx'))
  if (process.env.PATCHED) {}
  fs.writeFileSync(path.join(lab, 'main.tsx'), `import { createRoot } from 'react-dom/client'
import { StrictMode, Fragment } from 'react'
import { flushSync } from 'react-dom'
import './lab.css'
import extra from './extra'
const demos: any = import.meta.glob('../../src/docs/demos/*.tsx')
const q = new URLSearchParams(location.search), S = q.get('strict') ? StrictMode : Fragment, w = window as any
w.ids = [...Object.keys(demos).map((k) => k.split('/').pop()!.slice(0, -4)), ...Object.keys(extra)]
w.load = async (ids: string[]) => { for (const d of ids) if (!(extra as any)[d]) (extra as any)[d] = (await demos['../../src/docs/demos/' + d + '.tsx']()).default }
let root: any
w.mount = async (ids: string[], bare?: boolean) => { await w.load(ids); root = createRoot(document.getElementById('root')!); flushSync(() => root.render(<S><main className={bare ? '' : 'mx-auto flex max-w-[860px] flex-col gap-6 p-4'}>{ids.map((d, i) => { const D = (extra as any)[d]; return bare ? <D key={i} /> : <section key={i} data-stage={d} className="relative flex min-h-[340px] flex-col items-center justify-center rounded-2xl bg-stage px-4 py-10 sm:px-8"><D /></section> })}</main></S>)) }
w.unmount = () => { flushSync(() => root.unmount()); root = null }
const d = q.get('d'); if (d) w.mount(d.split(','), !!q.get('bare')).then(() => { document.body.dataset.up = '1' }); else document.body.dataset.up = '1'
`)
  fs.writeFileSync(path.join(lab, 'index.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><script>const q=new URLSearchParams(location.search);document.documentElement.dataset.theme=q.get('theme')||'dark'</script></head><body><div id="root"></div><script type="module" src="./main.tsx"></script></body></html>`)
  fs.writeFileSync(path.join(lab, 'lab.css'), `@import '../../src/styles.css';\n@source '../../src/docs/demos';\n@source '../../src/components/liquid-glass';\n@source './';\n`)
  fs.writeFileSync(path.join(lab, 'vite.config.ts'), `import tailwindcss from '@tailwindcss/vite'\nimport react from '@vitejs/plugin-react'\nimport { defineConfig } from 'vite'\nimport { resolve } from 'node:path'\nexport default defineConfig({ root: import.meta.dirname, base: './', logLevel: 'warn', resolve: { alias: { '@': resolve(import.meta.dirname, '../../src'), '#': resolve(import.meta.dirname, '../../src') } }, plugins: [tailwindcss(), react()], build: { chunkSizeWarningLimit: 9999, minify: false, outDir: ${JSON.stringify(out)}, emptyOutDir: true } })\n`)
  const env = { ...process.env, NODE_ENV: process.env.DEV ? 'development' : 'production' }
  cp.execSync(`node_modules/.bin/vite build -c .lab/${process.pid}/vite.config.ts ${process.env.DEV ? '--mode development' : ''}`, { cwd: root, stdio: ['ignore', 'pipe', 'inherit'], env })
  return out
}
const probe = fs.readFileSync(path.join(__dirname, 'probe.js'), 'utf8')
const fn = require(path.resolve(process.argv[3]))
lib.run(process.argv[2], async ({ ok, browser, url }) => {
  const errs = []
  const open = async (d = '', { theme = 'dark', bare, strict = !!process.env.STRICT, nogl, before, ...o } = {}) => {
    const c = await browser.newContext({ viewport: { width: 900, height: 760 }, colorScheme: theme, reducedMotion: process.env.RM ? 'reduce' : 'no-preference', ...o })
    await c.addInitScript(probe)
    if (nogl) await c.addInitScript(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { return /webgl/.test(t) ? null : g.call(this, t, ...a) } })
    if (before) await c.addInitScript(before)
    const p = await c.newPage(); p.setDefaultTimeout(60000)
    p.on('pageerror', (e) => { errs.push(e.message); console.log('PAGEERROR', e.message.slice(0, 200)) })
    p.on('console', (m) => (m.type() === 'error' || m.type() === 'warning') && !/404|renderer unavailable|favicon|GPU stall|swiftshader/i.test(m.text()) && console.log('CONSOLE', m.type(), m.text().slice(0, 200)))
    await p.goto(`${url}index.html?d=${d}&theme=${theme}${bare ? '&bare=1' : ''}${strict ? '&strict=1' : ''}`)
    await p.waitForSelector('body[data-up]', { state: 'attached', timeout: 60000 })
    return p
  }
  /** The state after a garbage collection. */
  const count = async (p) => { const s = (p.cdp ??= await p.context().newCDPSession(p)); await s.send('Performance.enable'); await s.send('HeapProfiler.enable'); for (let i = 0; i < 3; i++) await s.send('HeapProfiler.collectGarbage'); const m = Object.fromEntries((await s.send('Performance.getMetrics')).metrics.map((x) => [x.name, x.value])); return { nodes: m.Nodes, lis: m.JSEventListeners, heap: +(m.JSHeapUsedSize / 1e6).toFixed(2), cpu: +m.TaskDuration.toFixed(2), script: +m.ScriptDuration.toFixed(2), ...(await p.evaluate(() => window.probe())) } }
  /** What the page does in `ms` of rest. */
  const rest = async (p, ms = 3000) => { const a = await count(p), t = Date.now(); await p.waitForTimeout(ms); const s = p.cdp, m = Object.fromEntries((await s.send('Performance.getMetrics')).metrics.map((x) => [x.name, x.value])); const b = await p.evaluate(() => window.probe()); return { cpuPct: +(((m.TaskDuration - a.cpu) / (Date.now() - t)) * 1e5).toFixed(1), raf: b.raf - a.raf, draws: b.draws - a.draws, uploads: b.uploads - a.uploads, timers: b.timers - a.timers } }
  await fn({ ok, open, count, rest, browser, url, dir: __dirname, tree: process.argv[2] })
})
