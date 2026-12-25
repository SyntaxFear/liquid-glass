// DEV React + StrictMode; demos and scenes.tsx. [PATCH=1] node lab.cjs <main|before> <script>   ?d=<demo or scene>
const lib = require('/home/user/liquid-glass/.work/tools/lib.cjs'), fs = require('fs'), path = require('path'), cp = require('child_process')
lib.build = (t) => {
  const root = lib.tree(t), lab = path.join(root, '.lab', String(process.pid)), out = path.join(lib.WORK, 'out', t, `lab-${process.pid}`)
  process.on('exit', () => { for (const d of [lab, out]) try { fs.rmSync(d, { recursive: true, force: true }) } catch {} })
  fs.mkdirSync(lab, { recursive: true })
  fs.copyFileSync(path.join(__dirname, process.env.SCENES || 'scenes.tsx'), path.join(lab, 'scenes.tsx'))
  fs.writeFileSync(path.join(lab, 'main.tsx'), `import { createRoot } from 'react-dom/client'\nimport { StrictMode } from 'react'\nimport './lab.css'\nimport { SCENES } from './scenes'\nconst demos: any = import.meta.glob('../../src/docs/demos/*.tsx')\nconst d = new URLSearchParams(location.search).get('d')!\nconst go = async () => { const D = (SCENES as any)[d] ?? (await demos['../../src/docs/demos/' + d + '.tsx']()).default; const pad = !(SCENES as any)[d]; createRoot(document.getElementById('root')!).render(<StrictMode><div style={pad ? { padding: '700px 12px 1500px', overflowX: 'clip' } : undefined}><section data-stage="" className={pad ? 'relative flex min-h-[300px] flex-col items-center justify-center' : ''}><D /></section></div></StrictMode>) }\ngo()\n`)
  fs.writeFileSync(path.join(lab, 'index.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><script>window.log=[];const q=new URLSearchParams(location.search);document.documentElement.dataset.theme=q.get('theme')||'light'</script></head><body><div id="root"></div><script type="module" src="./main.tsx"></script></body></html>`)
  fs.writeFileSync(path.join(lab, 'lab.css'), `@import '../../src/styles.css';\n@source '../../src/docs/demos';\n@source '../../src/components/liquid-glass';\n@source './';\n`)
  fs.writeFileSync(path.join(lab, 'vite.config.ts'), `import tailwindcss from '@tailwindcss/vite'\nimport react from '@vitejs/plugin-react'\nimport { defineConfig } from 'vite'\nimport { resolve } from 'node:path'\nconst P: any = ${JSON.stringify([...(process.env.PATCH ? require('./patches.cjs') : []), ...(process.env.COUNT ? [['dom-snapshot.ts', 'export function drawDom(ctx: CanvasRenderingContext2D, root: Element, options: DomSnapshotOptions) {', 'export function drawDom(ctx: CanvasRenderingContext2D, root: Element, options: DomSnapshotOptions) { const t0 = performance.now(); try { return drawDom0(ctx, root, options) } finally { const w = window as any; (w.DD ??= []).push([t0, performance.now() - t0]) } }\nfunction drawDom0(ctx: CanvasRenderingContext2D, root: Element, options: DomSnapshotOptions) {']] : [])])}\nexport default defineConfig({ root: import.meta.dirname, base: './', logLevel: 'error', resolve: { alias: { '@': resolve(import.meta.dirname, '../../src'), '#': resolve(import.meta.dirname, '../../src') } }, plugins: [{ name: 'patch', enforce: 'pre', transform(code: string, id: string) { let c = code; for (const [f, a, b] of P) if (id.endsWith('/' + f)) { if (!c.includes(a)) throw new Error('patch ' + a); c = c.replace(a, () => b) } return c === code ? null : { code: c, map: null } } }, tailwindcss(), react()], build: { chunkSizeWarningLimit: 9999, minify: false, outDir: ${JSON.stringify(out)}, emptyOutDir: true } })\n`)
  cp.execSync(`node_modules/.bin/vite build -c .lab/${process.pid}/vite.config.ts ${process.env.PROD ? '' : '--mode development'}`, { cwd: root, stdio: ['ignore', 'pipe', 'inherit'], env: { ...process.env, NODE_ENV: process.env.PROD ? 'production' : 'development' } })
  return out
}
const wait = (ms) => new Promise((r) => setTimeout(r, ms))
/** open(d, { touch, both, width, height, reduced, gl, theme }) -> h */
exports.app = (tree, fn) => lib.run(tree, async ({ browser, url, ok }) => {
  const open = async function (d, { touch, both, width, height, reduced, gl, theme = 'light' } = {}) {
    const c = await browser.newContext({ viewport: { width: width ?? (touch ? 390 : 1000), height: height ?? (touch ? 844 : 800) }, ...(touch ? { hasTouch: true, isMobile: true } : both ? { hasTouch: true } : {}), reducedMotion: reduced ? 'reduce' : 'no-preference', colorScheme: theme })
    if (!gl) await c.addInitScript(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { return /webgl/.test(t) ? null : g.call(this, t, ...a) } })
    if (arguments[1]?.pen) await c.addInitScript(() => { const P = PointerEvent.prototype, g = Object.getOwnPropertyDescriptor(P, 'pointerType').get; Object.defineProperty(P, 'pointerType', { configurable: true, get() { const t = g.call(this); return t === 'touch' ? 'pen' : t } }) })
    if (arguments[1]?.init) await c.addInitScript(arguments[1].init); const p = await c.newPage(); p.setDefaultTimeout(15000); const errs = []
    p.on('pageerror', (e) => errs.push('PAGE ' + e.message.slice(0, 300)))
    p.on('console', (m) => ['error', 'warning'].includes(m.type()) && !/404|favicon|GPU stall|GL Driver|renderer unavail|fonts/.test(m.text()) && errs.push(m.text().slice(0, 300)))
    await p.goto(`${url}index.html?d=${d}&theme=${theme}`); await p.waitForSelector('[data-stage] > *', { state: 'attached', timeout: 60000 }); await wait(gl ? 1800 : 700)
    const s = await c.newCDPSession(p)
    if (arguments[1]?.slow) await s.send('Emulation.setCPUThrottlingRate', { rate: arguments[1].slow })
    const T = (type, pts) => s.send('Input.dispatchTouchEvent', { type, touchPoints: pts })
    const h = { p, errs, T, s, wait, shot: (n) => p.screenshot({ path: `${__dirname}/${n}.png` }), close: () => c.close() }
    h.mid = async (l) => { if (typeof l === 'string') l = p.locator(l).last(); if (!l.boundingBox) return l; const b = await l.boundingBox({ timeout: 20000 }); if (!b) throw new Error('nothing there ' + l); return { x: b.x + b.width / 2, y: b.y + b.height / 2 } }
    h.hold = async (l, ms) => { const q = await h.mid(l); await T('touchStart', [q]); await wait(ms); await T('touchEnd', []) }
    h.tap = (l) => h.hold(l, 40)
    h.flick = async (l, dx, dy, steps = 8, dt = 16, first = 0) => { const q = await h.mid(l); await T('touchStart', [q]); await wait(first); for (let i = 1; i <= steps; i++) { await T('touchMove', [{ x: q.x + (dx * i) / steps, y: q.y + (dy * i) / steps }]); await wait(dt) } await T('touchEnd', []) }
    const M = (type, q, o = {}) => s.send('Input.dispatchMouseEvent', { type, x: q.x, y: q.y, button: 'none', ...o })
    // a pen over glass (Windows, Android): hover, press with force
    h.penMove = (q) => M('mouseMoved', q, { pointerType: 'pen' }); h.penDown = (q) => M('mousePressed', q, { pointerType: 'pen', button: 'left', buttons: 1, clickCount: 1, force: 0.6 }); h.penDrag = (q) => M('mouseMoved', q, { pointerType: 'pen', button: 'left', buttons: 1, force: 0.6 }); h.penUp = (q) => M('mouseReleased', q, { pointerType: 'pen', button: 'left', buttons: 0, clickCount: 1 })
    h.log = () => p.evaluate(() => window.log.splice(0))
    h.menus = () => p.evaluate(() => [...document.querySelectorAll('[role=menu],[role=dialog],[role=listbox],[role=alertdialog]')].filter((e) => e.checkVisibility({ opacityProperty: true, visibilityProperty: true })).map((e) => e.getAttribute('role') + ':' + (e.getAttribute('aria-label') ?? e.innerText.slice(0, 20).replace(/\n/g, '|'))))
    h.focus = () => p.evaluate(() => { const a = document.activeElement; return a ? a.tagName + '.' + (a.getAttribute('role') ?? '') + ':' + (a.getAttribute('aria-label') ?? a.innerText ?? '').slice(0, 20).replace(/\n/g, '|') : null })
    h.role = (r, name) => p.getByRole(r, name ? { name, exact: true } : {}).last()
    return h
  }
  await fn({ open, ok, browser, wait })
})
if (require.main === module) exports.app(process.argv[2], require(path.resolve(process.argv[3])))
