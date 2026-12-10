// own lab: mount(ids,{strict}) / unmount(); counters. DEV=1: React's development build (StrictMode doubles)
const lib = require('/home/user/liquid-glass/.work/tools/lib.cjs'), fs = require('fs'), path = require('path'), cp = require('child_process')
lib.build = (t) => {
  const root = lib.tree(t), lab = path.join(root, '.lab', String(process.pid)), out = path.join(lib.WORK, 'out', t, `lab-${process.pid}`)
  process.on('exit', () => { for (const d of [lab, out]) try { fs.rmSync(d, { recursive: true, force: true }) } catch {} })
  fs.mkdirSync(lab, { recursive: true })
  fs.writeFileSync(path.join(lab, 'index.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><script>const q=new URLSearchParams(location.search);document.documentElement.dataset.theme=q.get('theme')||'light';document.documentElement.dir=q.get('dir')||'ltr'</script></head><body><div id="root"></div><script type="module" src="./main.tsx"></script></body></html>`)
  const extra = process.env.EXTRA ? fs.readFileSync(process.env.EXTRA, 'utf8') : 'export default {}'
  fs.writeFileSync(path.join(lab, 'extra.tsx'), extra)
  fs.writeFileSync(path.join(lab, 'main.tsx'), `import { createRoot } from 'react-dom/client'\nimport { flushSync } from 'react-dom'\nimport { StrictMode, Fragment } from 'react'\nimport './lab.css'\nimport extra from './extra'\nconst demos = { ...import.meta.glob<{ default: React.ComponentType }>('../../src/docs/demos/*.tsx') }\nlet root: any\nconst w = window as any\nw.mount = async (ids: string[], strict = false) => { const m = await Promise.all(ids.map((d) => (extra as any)[d] ? { default: (extra as any)[d] } : demos[\`../../src/docs/demos/\${d}.tsx\`]?.() ?? Promise.reject(new Error('no demo ' + d)))); const S = strict ? StrictMode : Fragment; root = createRoot(document.getElementById('root')!); flushSync(() => root.render(<S><main className="mx-auto flex max-w-[860px] flex-col gap-6 p-4">{m.map(({ default: D }, i) => <section key={i} data-stage={ids[i]} className="relative flex min-h-[340px] flex-col items-center justify-center rounded-2xl bg-stage px-4 py-10 sm:px-8"><D /></section>)}</main></S>)) }\nw.unmount = () => { flushSync(() => root.unmount()) }\nconst ids = (new URLSearchParams(location.search).get('d') ?? '').split(',').filter((d) => d && d !== 'none')\nif (ids.length) w.mount(ids); else { document.getElementById('root')!.innerHTML = '<div data-stage><i></i></div>' }\n`)
  fs.writeFileSync(path.join(lab, 'lab.css'), `@import '../../src/styles.css';\n@source '../../src/docs/demos';\n@source '../../src/components/liquid-glass';\n@source './';\n`)
  fs.writeFileSync(path.join(lab, 'vite.config.ts'), `import tailwindcss from '@tailwindcss/vite'\nimport react from '@vitejs/plugin-react'\nimport { defineConfig } from 'vite'\nimport { resolve } from 'node:path'\nexport default defineConfig({ root: import.meta.dirname, base: './', logLevel: 'warn', resolve: { alias: { '@': resolve(import.meta.dirname, '../../src'), '#': resolve(import.meta.dirname, '../../src') } }, plugins: [tailwindcss(), react()], build: { outDir: ${JSON.stringify(out)}, emptyOutDir: true, chunkSizeWarningLimit: 9999, minify: false } })\n`)
  cp.execSync(`node_modules/.bin/vite build -c .lab/${process.pid}/vite.config.ts ${process.env.DEV ? '--mode development' : ''}`, { cwd: root, stdio: ['ignore', 'pipe', 'inherit'], env: { ...process.env, NODE_ENV: process.env.DEV ? 'development' : 'production' } })
  let hit = 0
  for (const f of fs.readdirSync(path.join(out, 'assets'))) if (f.endsWith('.js')) { const p = path.join(out, 'assets', f); let s = fs.readFileSync(p, 'utf8'); const n = s.replace(/function (drawDom|drawAround)(\$\d+)?\(([^)]*)\) \{/g, (m, a) => { hit++; return `${m} globalThis.__C.${a}++;` }); const n2 = process.env.WHY ? n.replace(/const again(\$\d+)? = (!!page\.ctx && \(.*\));/g, (m) => `${m} if (page.ctx && again) (globalThis.__W ??= []).push([Math.round(performance.now()), page.stale ? 'stale' : '', recoloured ? 'recol' : '', key === page.key ? 'same' : 'moved ' + key + ' was ' + page.key, 'age ' + Math.round(aged ? now - page.at : 0), fill].join(' '));`) : n; const n3 = process.env.PATCH ? n2.replace(/(?:const|var|let) CSS_TEXT(\$\d+)? = `(?=\$\{HELD|html\[data-glass-gutter)/, (m) => { console.log('patched'); return m + ['--glass-gutter', '--glass-hold', '--glass-hold-width'].map((v) => `@property ${v}{syntax:"*";inherits:false}`).join('') }) : n2; let n4 = n3; if (process.env.GROUND) { n4 = n4.replace(/if \(isVisibleColor\(color(\$\d+)?\)\) return \{\s*by: a,\s*color(: color\$\d+)?\s*\};/, (m, d = '') => { console.log('ground 1'); return `if (isVisibleColor(color${d})) { for (let b = a.parentElement; b; b = b.parentElement) watchGround?.(b); return { by: a, color: color${d} }; }` }).replace(/if \(color(\$\d+)? === was \|\|/, (m) => { console.log('ground 2'); return `if (by?.getAnimations().some((a) => "transitionProperty" in a && String(a.transitionProperty).startsWith("background"))) { groundTimer = window.setTimeout(regrounded, GROUND_REST); if (turned) wake(); return; } ${m}` }) } if (n4 !== s) fs.writeFileSync(p, n4) }
  if (hit < 2) console.log('WARN hooks', hit)
  return out
}
exports.INIT = () => {
  const C = (globalThis.__C = { drawDom: 0, drawAround: 0, raf: 0, gl: 0, timers: -0, moCb: 0, roCb: 0 })
  const G = WebGL2RenderingContext.prototype, da = G.drawArrays; G.drawArrays = function (...a) { C.gl++; return da.apply(this, a) }
  const raf = window.requestAnimationFrame; window.requestAnimationFrame = function (f) { C.raf++; return raf.call(window, f) }
  const st = window.setTimeout; const wait = (globalThis.__T = new Map()); window.setTimeout = function (f, ms, ...a) { C.timers++; const id = st.call(window, (...x) => { wait.delete(id); f(...x) }, ms, ...a); wait.set(id, ms); return id }
  const ct = window.clearTimeout; window.clearTimeout = function (id) { wait.delete(id); return ct.call(window, id) }
  const obs = (globalThis.__O = {})
  for (const n of ['ResizeObserver', 'MutationObserver', 'IntersectionObserver']) {
    const Base = window[n]; const live = (obs[n] = new Set())
    window[n] = class extends Base {
      constructor(cb, o) { super((...a) => { if (n[0] === 'M') C.moCb++; if (n[0] === 'R') C.roCb++; return cb(...a) }, o); this.__at = new Error().stack.split('\n').slice(2, 5).join(' < '); this.__n = 0 }
      observe(...a) { live.add(this); this.__n++; return super.observe(...a) }
      unobserve(...a) { if (--this.__n <= 0) live.delete(this); return super.unobserve(...a) }
      disconnect() { live.delete(this); this.__n = 0; return super.disconnect() }
    }
  }
  const L = (globalThis.__L = new Map()); const add = EventTarget.prototype.addEventListener, rem = EventTarget.prototype.removeEventListener
  const isG = (t) => t === window || t === document || t === document.documentElement || t === document.body || t === window.visualViewport || (window.MediaQueryList && t instanceof MediaQueryList)
  const cap = (o) => (typeof o === 'object' && o ? !!o.capture : !!o)
  const ids = new WeakMap(); let n = 0; const idOf = (f) => { if (!ids.has(f)) ids.set(f, ++n); return ids.get(f) }
  EventTarget.prototype.addEventListener = function (type, f, o) {
    if (f && isG(this ?? window)) { const k = `${(this ?? window).constructor.name}|${type}|${cap(o)}|${idOf(f)}`; if (!L.has(k)) { L.set(k, new Error().stack.split('\n').slice(2, 5).join(' < ')); if (o?.signal) add.call(o.signal, 'abort', () => L.delete(k)); if (o?.once) add.call(this, type, () => L.delete(k), { once: true, capture: cap(o) }) } }
    return add.call(this, type, f, o)
  }
  EventTarget.prototype.removeEventListener = function (type, f, o) { if (f && isG(this ?? window)) L.delete(`${(this ?? window).constructor.name}|${type}|${cap(o)}|${idOf(f)}`); return rem.call(this, type, f, o) }
  globalThis.__counts = () => ({ ...C, RO: obs.ResizeObserver.size, MO: obs.MutationObserver.size, IO: obs.IntersectionObserver.size, L: L.size, T: wait.size, dom: document.getElementsByTagName('*').length, styles: document.head.childElementCount })
  globalThis.__where = () => [...Object.entries(obs).flatMap(([n, s]) => [...s].map((o) => n + ' ' + o.__at)), ...[...L].map(([k, v]) => k.replace(/\|\d+$/, '') + ' ' + v)].map((s) => s.replace(/https?:\S*\/assets\//g, '').replace(/\s+at /g, ' '))
}
exports.lib = lib
exports.go = (t, fn) => lib.run(t, async (k) => { const o = k.open; await fn({ ...k, fresh: async (d = 'none', { width = 900, height = 760, theme = 'dark', nogl, ...x } = {}) => { const c = await k.browser.newContext({ viewport: { width, height }, colorScheme: theme, ...x }); await c.addInitScript(exports.INIT); if (nogl) await c.addInitScript(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { return /webgl/.test(t) ? null : g.call(this, t, ...a) } }); const p = await c.newPage(); p.setDefaultTimeout(30000); p.on('pageerror', (e) => console.log('PAGEERROR', e.message.slice(0, 300))); p.on('console', (m) => m.type() === 'error' && !/404|favicon/.test(m.text()) && console.log('CONSOLE', m.text().slice(0, 400))); await p.goto(`${k.url}index.html?d=${d}&theme=${theme}&dir=${x.dir ?? 'ltr'}`); await p.waitForSelector('[data-stage]', { state: 'attached' }); return p } }) })
