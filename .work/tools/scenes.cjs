// Scenes and tests of the components added since 4.31: `.work/new/<slug>.tsx` (each export is a scene) and `.work/new/<slug>.cjs` (module.exports = async ({ open, ok, settle }) => …).
// node scenes.cjs <main|tree> <slug …|all>        the test of each, in one run
// PROD=1: React's production build (default: development, StrictMode always, so that its warnings show). `scenes.ssr` below renders the scenes on a server in another time zone and language.
const lib = require('./lib.cjs'), fs = require('fs'), path = require('path'), cp = require('child_process')
// DIR=<folder>: scenes and tests of your own from there. PATCH=<file.cjs>: tried repairs, [[file, from, to], …], put in while building; the source stays as it is.
exports.dir = (t) => (process.env.DIR ? path.resolve(process.env.DIR) : path.join(lib.tree(t), '.work/new'))
const PATCH = () => (process.env.PATCH ? `const P: any[] = ${JSON.stringify(require(path.resolve(process.env.PATCH)))}` : 'const P: any[] = []')
const PLUGIN = "{ name: 'patch', enforce: 'pre' as const, transform(code: string, id: string) { let hit = false; for (const [f, a, b] of P) if (id.endsWith('/' + f)) { if (!code.includes(a)) throw new Error('patch: ' + f + ' ' + a); code = code.replace(a, () => b); hit = true } return hit ? { code, map: null } : null } }, "
exports.slugs = (t, asked) => (asked[0] === 'all' ? fs.readdirSync(exports.dir(t)).filter((f) => f.endsWith('.tsx')).map((f) => f.slice(0, -4)) : asked)
const id = (s) => 's_' + s.replace(/-/g, '_')
/** Builds a page with the scenes of these slugs: index.html?d=<slug>/<Scene>&theme=&dir=&lang= . With `ssr`, their server HTML too: out/html.json. */
exports.build = (t, slugs, ssr) => {
  const root = lib.tree(t), N = `${process.pid}`, lab = path.join(root, '.lab', N), out = path.join(lib.WORK, 'out', t, `scenes-${N}`)
  process.on('exit', () => { for (const d of [lab, out]) try { fs.rmSync(d, { recursive: true, force: true }) } catch {} })
  fs.mkdirSync(lab, { recursive: true }); for (const s of slugs) fs.copyFileSync(path.join(exports.dir(t), s + '.tsx'), path.join(lab, s + '.tsx'))
  fs.writeFileSync(path.join(lab, 'all.tsx'), `${slugs.map((s) => `import * as ${id(s)} from './${s}'`).join('\n')}\nexport const all: any = { ${slugs.map((s) => `'${s}': ${id(s)}`).join(', ')} }\n`)
  fs.writeFileSync(path.join(lab, 'main.tsx'), `import { createRoot, hydrateRoot } from 'react-dom/client'\nimport { StrictMode, useState } from 'react'\nimport './lab.css'\nimport { all } from './all'\nimport * as places from './places'\nconst q = new URLSearchParams(location.search), [slug, name] = q.get('d')!.split('/'), S = all[slug][name], el = document.getElementById('root')!, W = (places as any)[q.get('in') ?? 'Page'];(window as any).errs = []\nconst A = () => { const [on, set] = useState(true); (window as any).mount = set; return on ? <W><S /></W> : null }\nif (q.get('ssr')) hydrateRoot(el, <StrictMode><S /></StrictMode>, { onRecoverableError: (e: any) => { (window as any).errs.push(String(e?.message ?? e).slice(0, 400)) } })\nelse createRoot(el).render(<StrictMode><A /></StrictMode>)\n`)
  fs.copyFileSync(path.join(__dirname, 'scenes-places.tsx'), path.join(lab, 'places.tsx'))
  fs.writeFileSync(path.join(lab, 'server.tsx'), `import { StrictMode } from 'react'\nimport { renderToString } from 'react-dom/server'\nimport { all } from './all'\nconst out: any = {}\nfor (const s in all) for (const n in all[s]) { try { const C = all[s][n]; out[s + '/' + n] = renderToString(<StrictMode><C /></StrictMode>) } catch (e: any) { out[s + '/' + n] = 'ERROR ' + (e?.stack ?? e) } }\nprocess.stdout.write('@@' + JSON.stringify(out))\n`)
  fs.writeFileSync(path.join(lab, 'index.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>scene</title><script>const q=new URLSearchParams(location.search),r=document.documentElement;r.dataset.theme=q.get('theme')||'light';r.dir=q.get('dir')||'ltr';r.lang=q.get('lang')||'en'</script></head><body class="bg-stage"><div id="root"></div><script type="module" src="./main.tsx"></script></body></html>`)
  fs.writeFileSync(path.join(lab, 'lab.css'), `@import '../../src/styles.css';\n@source '../../src/components/liquid-glass';\n@source '../../src/docs/demos';\n@source './';\n`)
  const conf = (server) => `import tailwindcss from '@tailwindcss/vite'\nimport react from '@vitejs/plugin-react'\nimport { defineConfig } from 'vite'\nimport { resolve } from 'node:path'\n${PATCH()}\nexport default defineConfig({ root: import.meta.dirname, base: './', publicDir: '../../public', logLevel: 'warn', resolve: { dedupe: ['react', 'react-dom'], alias: { '@': resolve(import.meta.dirname, '../../src'), '#': resolve(import.meta.dirname, '../../src') } }, plugins: [${PLUGIN}${server ? '' : 'tailwindcss(), '}react()], ${server ? 'ssr: { noExternal: true }, ' : ''}build: { chunkSizeWarningLimit: 9999, minify: false, emptyOutDir: true, outDir: ${JSON.stringify(server ? out + '/server' : out)}${server ? ", ssr: 'server.tsx'" : ''} } })\n`
  const vite = (server) => { fs.writeFileSync(path.join(lab, server ? 'ssr.config.ts' : 'vite.config.ts'), conf(server)); cp.execSync(`node_modules/.bin/vite build -c .lab/${N}/${server ? 'ssr' : 'vite'}.config.ts ${process.env.PROD ? '' : '--mode development'}`, { cwd: root, stdio: ['ignore', 'pipe', 'inherit'], env: { ...process.env, NODE_ENV: process.env.PROD ? 'production' : 'development' } }) }
  vite(false)
  if (ssr) { vite(true); const f = fs.readdirSync(out + '/server').find((x) => /^server\.m?js$/.test(x)); const r = cp.spawnSync('node', [path.join(out, 'server', f)], { encoding: 'utf8', maxBuffer: 1 << 28, env: { ...process.env, TZ: 'Pacific/Auckland', LANG: 'de_DE.UTF-8', NODE_ENV: process.env.PROD ? 'production' : 'development' } }); if (!r.stdout.includes('@@')) throw new Error('server: ' + r.stderr.slice(0, 1500)); fs.writeFileSync(path.join(out, 'html.json'), r.stdout.slice(r.stdout.indexOf('@@') + 2)) }
  return out
}
/** `fn({ open, ok, settle, html })`; open('<slug>/<Scene>', { in, theme, dir, lang, width, height, touch, reduced, nogl, forced, zone, ssr, wait }) */
exports.run = async (t, slugs, fn, { ssr } = {}) => {
  let html = {}; const build = lib.build; lib.build = () => { const out = exports.build(t, slugs, ssr); if (ssr) html = JSON.parse(fs.readFileSync(path.join(out, 'html.json'), 'utf8')); return out }
  await lib.run(t, async ({ browser, url, ok }) => {
    const open = async (d, o = {}) => {
      const { theme = 'light', dir = 'ltr', lang = 'en', width = 1000, height = 760, touch, reduced, nogl, forced, zone = 'America/Los_Angeles', shape = 1, wait = 900 } = o
      const c = await browser.newContext({ viewport: { width, height }, ...(touch ? { hasTouch: true, isMobile: true } : {}), deviceScaleFactor: shape, colorScheme: theme, timezoneId: zone, locale: o.locale ?? 'en-US', reducedMotion: reduced ? 'reduce' : 'no-preference', forcedColors: forced ? 'active' : 'none' })
      if (nogl) await c.addInitScript(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (k, ...a) { return /webgl/.test(k) ? null : g.call(this, k, ...a) } })
      const p = await c.newPage(); p.setDefaultTimeout(o.timeout ?? (+process.env.WAIT || 15000)); p.errs = []; const where = `${d}${o.in ? ' in ' + o.in : ''}`
      p.on('pageerror', (e) => { p.errs.push(e.message); ok(`page error, ${where}`, false, e.message.slice(0, 400)) })
      p.on('console', (m) => { if (['error', 'warning'].includes(m.type()) && !/404|favicon|GPU stall|GL Driver|fonts|renderer unavailable|WebGL/.test(m.text())) { p.errs.push(m.text()); if (!o.quiet) ok(`console, ${where}`, false, m.text().slice(0, 500)) } })
      if (o.ssr) await p.route(/index\.html/, async (r) => { const a = await r.fetch(); await r.fulfill({ response: a, body: (await a.text()).replace('<div id="root"></div>', () => `<div id="root">${html[d]}</div>`) }) })
      await p.goto(`${url}index.html?d=${d}&theme=${theme}&dir=${dir}&lang=${lang}${o.in ? '&in=' + o.in : ''}${o.ssr ? '&ssr=1' : ''}`); await p.waitForSelector('#root > *', { state: 'attached', timeout: 60000 }); await p.waitForTimeout(wait)
      p.done = () => c.close(); return p
    }
    await fn({ open, ok, browser, html, settle: (p, ms) => p.waitForTimeout(ms) })
  })
  lib.build = build
}
if (require.main === module) { const [t = 'main', ...a] = process.argv.slice(2), S = exports.slugs(t, a.length ? a : ['all']); exports.run(t, S, async (x) => { for (const s of S) { const f = path.join(exports.dir(t), s + '.cjs'); if (!fs.existsSync(f)) { x.ok(`${s}: has a test`, false); continue } console.log('—', s); try { await require(f)(x) } catch (e) { x.ok(`${s}: ran to the end`, false, e.message.slice(0, 500)) } } }) }
