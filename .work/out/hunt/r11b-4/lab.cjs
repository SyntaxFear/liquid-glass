// Every demo with props of the kit's parts replaced at first or later, by the jsx runtime of the demos (over.ts).  node lab.cjs <script>  REUSE=1 PATCH=1 DEV=0
const lib = require('/home/user/liquid-glass/.work/tools/lib.cjs'), fs = require('fs'), path = require('path'), cp = require('child_process')
const root = lib.tree(process.env.TREE || 'main'), DEV = process.env.DEV !== '0', site = path.join(__dirname, 'site' + (process.env.SITE || '') + (process.env.TREE ? '-' + process.env.TREE : '') + (process.env.PATCH ? '-p' : '') + (DEV ? '' : '-prod'))
const build = () => {
  if (process.env.REUSE && fs.existsSync(site + '/index.html')) return
  const lab = path.join(root, '.lab', String(process.pid)); process.on('exit', () => { try { fs.rmSync(lab, { recursive: true, force: true }) } catch {} }); for (const s of ['SIGINT', 'SIGTERM']) process.on(s, () => process.exit(1))
  fs.mkdirSync(lab, { recursive: true }); for (const f of fs.readdirSync(__dirname)) if (/^(over\.ts|scenes.*\.tsx)$/.test(f)) fs.copyFileSync(path.join(__dirname, f), path.join(lab, f))
  fs.writeFileSync(lab + '/index.html', `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><script>const q=new URLSearchParams(location.search),d=document.documentElement;d.dataset.theme=q.get('theme')||'light';d.dir=q.get('dir')||'ltr';d.lang=q.get('lang')||'en'</script></head><body><div id="root"></div><script type="module" src="./main.tsx"></script></body></html>`)
  fs.writeFileSync(lab + '/main.tsx', `import { createRoot } from 'react-dom/client'
import { StrictMode, createElement } from 'react'
import { flushSync } from 'react-dom'
import './lab.css'
import * as O from './over'
const kit: any = import.meta.glob(['../../src/components/liquid-glass/**/*.tsx','../../src/components/ui/**/*.tsx'], { eager: true })
for (const m of Object.values<any>(kit)) for (const [k, v] of Object.entries(m)) if (/^[A-Z]/.test(k) && v && (typeof v === 'function' || typeof v === 'object')) O.names.set(v, k)
const demos: any = import.meta.glob('../../src/docs/demos/*.tsx')
const mine: any = import.meta.glob('./scenes*.tsx', { eager: true })
const W: any = window, root = createRoot(document.getElementById('root')!)
let key = 0, D: any, id = ''
const draw = () => flushSync(() => root.render(<StrictMode><main className="mx-auto flex max-w-[860px] flex-col gap-6 p-4"><section data-stage={id} className="relative flex min-h-[340px] flex-col items-center justify-center rounded-2xl bg-stage px-4 py-10 sm:px-8 [&:has(>[data-bleed])]:px-0">{createElement(D, { key })}</section></main></StrictMode>))
W.O = O
W.load = async (d: string) => { const own = Object.values(mine).map((m: any) => m[d]).find(Boolean); D = own ?? (await demos['../../src/docs/demos/' + d + '.tsx']()).default; id = d }
W.mount = (over: any) => { try { localStorage.clear(); sessionStorage.clear() } catch {} ; flushSync(() => root.render(null)); O.set(over); key++; draw() }
W.change = (over: any) => { O.set(over); draw() }
const q = new URLSearchParams(location.search).get('d')
if (q) W.load(q).then(() => { W.mount(null) })
W.ready = true
`)
  fs.writeFileSync(lab + '/lab.css', `@import '../../src/styles.css';\n@source '../../src/docs/demos';\n@source '../../src/components/liquid-glass';\n@source './';\n`)
  const P = process.env.PATCH ? require('./patches.cjs') : []
  fs.writeFileSync(lab + '/vite.config.ts', `import tailwindcss from '@tailwindcss/vite'\nimport react from '@vitejs/plugin-react'\nimport { defineConfig } from 'vite'\nimport { resolve } from 'node:path'\nconst P = ${JSON.stringify(P)}\nexport default defineConfig({ root: import.meta.dirname, base: './', mode: '${DEV ? 'development' : 'production'}', logLevel: 'warn', resolve: { alias: { '@': resolve(import.meta.dirname, '../../src'), '#': resolve(import.meta.dirname, '../../src') } }, plugins: [{ name: 'over', enforce: 'pre', resolveId(id, from) { if (/^react\\/jsx(-dev)?-runtime$/.test(id) && (from?.includes('/docs/demos/') || /\\/scenes[^/]*\\.tsx/.test(from ?? ''))) return resolve(import.meta.dirname, 'over.ts') }, transform(code, id) { const mine = P.filter(([f]) => id.endsWith('/' + f)); for (const [f, a, b] of mine) { if (!code.includes(a)) throw new Error('patch: ' + f + ' ' + a); code = code.replace(a, () => b) } return mine.length ? { code, map: null } : null } }, tailwindcss(), react()], build: { outDir: ${JSON.stringify(site)}, emptyOutDir: true, chunkSizeWarningLimit: 9999, minify: false } })\n`)
  cp.execSync(`node_modules/.bin/vite build -c .lab/${process.pid}/vite.config.ts`, { cwd: root, stdio: ['ignore', 'pipe', 'inherit'], env: { ...process.env, NODE_ENV: DEV ? 'development' : 'production' } })
}
const NOGL = () => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { return /webgl/.test(t) ? null : g.call(this, t, ...a) } }
exports.go = async (fn) => {
  build(); const s = await lib.serve(site), b = await lib.launch(process.env.ENGINE)
  const open = async (d, m = {}) => {
    const { lang = 'en', dir = 'ltr', theme = 'light', width = 900, height = 900, gl, touch, motion, wait = 600, ...o } = m
    const c = await b.newContext({ viewport: { width, height }, colorScheme: theme, reducedMotion: motion ? 'no-preference' : 'reduce', ...(touch ? { hasTouch: true, isMobile: true } : {}), ...o }); if (!gl) await c.addInitScript(NOGL)
    const p = await c.newPage(); p.setDefaultTimeout(8000); p.errs = []
    p.on('pageerror', (e) => p.errs.push('PAGE ' + e.message.slice(0, 300))); p.on('console', (m) => m.type() === 'error' && !/404|favicon/.test(m.text()) && p.errs.push(m.text().slice(0, 300)))
    await p.goto(`${s.url}index.html?${d ? 'd=' + d : ''}&lang=${lang}&dir=${dir}&theme=${theme}`); await p.waitForFunction(() => window.ready); await p.waitForTimeout(d ? wait : 50); return p
  }
  try { await fn({ open, browser: b, lib }) } catch (e) { console.log('ERR', e.stack.slice(0, 900)) }
  await b.close(); s.close()
}
if (require.main === module) process.argv[2] === 'build' ? build() : exports.go(require(path.resolve(process.argv[2])))
