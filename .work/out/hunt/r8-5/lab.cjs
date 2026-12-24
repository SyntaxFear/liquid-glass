// [DEV=1] [PATCH=name] node lab.cjs <tree> <script.cjs>: the script gets { page(opts), ok, browser }.
const fs = require('fs'), path = require('path'), cp = require('child_process'), lib = require('../../../tools/lib.cjs')
const src = fs.readFileSync(path.join(lib.WORK, 'tools/scroller.cjs'), 'utf8')
const TOOLS = src.slice(src.indexOf('const TOOLS = ') + 14, src.indexOf('\nconst C = {'))
lib.build = (t) => {
  const root = lib.tree(t), lab = path.join(root, '.lab', String(process.pid)), out = path.join(lib.WORK, 'out', t, `lab-${process.pid}`)
  process.on('exit', () => { for (const d of [lab, out]) try { fs.rmSync(d, { recursive: true, force: true }) } catch {} })
  fs.mkdirSync(lab, { recursive: true })
  fs.copyFileSync(path.join(__dirname, process.env.APP ?? 'app.tsx'), path.join(lab, 'main.tsx'))
  fs.writeFileSync(path.join(lab, 'index.html'), `<!doctype html><html lang="en" data-theme="dark"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body><div id="root"></div><script type="module" src="./main.tsx"></script></body></html>`)
  fs.writeFileSync(path.join(lab, 'lab.css'), `@import '../../src/styles.css';\n@source '../../src/components/liquid-glass';\n@source './';\n`)
  const P = process.env.PATCH ? `{ name: 'patch', enforce: 'pre', transform(code, id) { const n = id.split('/').pop().split('?')[0]; let c = code; for (const [f, a, b] of ${JSON.stringify(require('./patches.cjs')[process.env.PATCH])}) if (f === n) { if (!c.includes(a)) throw new Error('patch misses ' + a); c = c.replace(a, () => b) } return c } },` : ''
  fs.writeFileSync(path.join(lab, 'vite.config.ts'), `import tailwindcss from '@tailwindcss/vite'\nimport react from '@vitejs/plugin-react'\nimport { defineConfig } from 'vite'\nimport { resolve } from 'node:path'\nexport default defineConfig({ root: import.meta.dirname, base: './', logLevel: 'warn', resolve: { alias: { '@': resolve(import.meta.dirname, '../../src'), '#': resolve(import.meta.dirname, '../../src') } }, plugins: [${P}tailwindcss(), react()], build: { outDir: ${JSON.stringify(out)}, emptyOutDir: true, chunkSizeWarningLimit: 9999, minify: false } })\n`)
  cp.execSync(`node_modules/.bin/vite build -c .lab/${process.pid}/vite.config.ts ${process.env.DEV ? '--mode development' : ''}`, { cwd: root, stdio: ['ignore', 'pipe', 'inherit'], env: { ...process.env, NODE_ENV: process.env.DEV ? 'development' : 'production' } })
  return out
}
const pw = require(['playwright', 'playwright-core', process.env.PLAYWRIGHT].filter(Boolean).find((n) => { try { require.resolve(n); return true } catch {} }))
lib.launch = () => pw.chromium.launch({ headless: true, args: ['--headless=new', '--enable-smooth-scrolling', '--mute-audio', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'], ignoreDefaultArgs: ['--hide-scrollbars'] })
lib.run(process.argv[2], async ({ ok, browser, url }) => {
  const page = async ({ phone, gl, width = 1000, height = 760, reduced, late = 700 } = {}) => {
    const c = await browser.newContext({ viewport: phone ? { width: 390, height: 844 } : { width, height }, ...(phone ? { hasTouch: true, isMobile: true, deviceScaleFactor: 2 } : {}), colorScheme: 'dark', reducedMotion: reduced ? 'reduce' : 'no-preference' })
    if (!gl) await c.addInitScript(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { return /webgl/.test(t) ? null : g.call(this, t, ...a) } })
    const p = await c.newPage(); p.setDefaultTimeout(30000); p.late = late
    await p.route('**/late-*.svg', async (r) => { await new Promise((k) => setTimeout(k, p.late)); await r.fulfill({ contentType: 'image/svg+xml', body: '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="240"><rect width="320" height="240" fill="#a33"/></svg>' }).catch(() => {}) })
    const errors = (p.errors = []); p.on('pageerror', (e) => errors.push(e.message)); p.on('console', (m) => m.type() === 'error' && !/404|favicon/.test(m.text()) && errors.push(m.text().slice(0, 300)))
    await p.goto(url + 'index.html'); await p.waitForSelector('[data-glass-message]'); await p.evaluate(`(${TOOLS})();window.K=1;`)
    return p
  }
  await require(path.resolve(process.argv[3]))({ ok, browser, page })
})
