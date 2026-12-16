// DEV build of React, server HTML + hydrateRoot in StrictMode. ids of demos or of extra.tsx
const lib = require('/home/user/liquid-glass/.work/tools/lib.cjs'), fs = require('fs'), path = require('path'), cp = require('child_process')
lib.build = (t) => {
  const root = lib.tree(t), lab = path.join(root, '.lab', String(process.pid)), out = path.join(lib.WORK, 'out', t, `lab-${process.pid}`)
  process.on('exit', () => { for (const d of [lab, out]) try { fs.rmSync(d, { recursive: true, force: true }) } catch {} })
  fs.mkdirSync(lab, { recursive: true })
  for (const f of fs.readdirSync(__dirname)) if (f.endsWith('.tsx')) fs.copyFileSync(path.join(__dirname, f), path.join(lab, f))
  const demos = `import extra from './extra'\nexport const demos: any = { ...import.meta.glob('../../src/docs/demos/*.tsx') }\nexport const get = async (d: string) => (extra as any)[d] ?? (await demos['../../src/docs/demos/' + d + '.tsx']()).default\nexport const ids = [...Object.keys(demos).map((k) => k.split('/').pop()!.slice(0, -4)), ...Object.keys(extra)]\n`
  fs.writeFileSync(path.join(lab, 'demos.ts'), demos)
  fs.writeFileSync(path.join(lab, 'server.tsx'), `import { renderToString } from 'react-dom/server'\nimport { StrictMode } from 'react'\nimport { get, ids } from './demos'\nexport const all = async () => { const o: any = {}; for (const id of ids) { const D = await get(id); try { o[id] = renderToString(<StrictMode><D /></StrictMode>) } catch (e: any) { o[id] = 'ERR ' + e.stack } } return o }\n`)
  fs.writeFileSync(path.join(lab, 'main.tsx'), `import { createRoot, hydrateRoot } from 'react-dom/client'\nimport { StrictMode, Fragment } from 'react'\nimport './lab.css'\nimport { get } from './demos'\nconst q = new URLSearchParams(location.search)\nconst S = q.get('strict') === '0' ? Fragment : StrictMode\nconst w = window as any\nw.bad = []\nconst ids = (q.get('d') ?? '').split(',')\n;(async () => { const mods = await Promise.all(ids.map(get)); const html = q.get('ssr') ? await (await fetch('./html.json')).json() : null; const host = document.getElementById('root')!; host.className = 'mx-auto flex max-w-[860px] flex-col gap-6 p-4'; w.roots = []; for (const [i, id] of ids.entries()) { const s = document.createElement('section'); s.className = 'relative flex min-h-[340px] flex-col items-center justify-center rounded-2xl bg-stage px-4 py-10 sm:px-8'; if (html) s.innerHTML = html[id]; host.append(s); const D = mods[i]; w.now = id; const el = <S><D /></S>; const o = { onRecoverableError: (e: any) => w.bad.push([id, String(e.message).slice(0, 1500)]) }; if (html) w.roots.push(hydrateRoot(s, el, o)); else { const r = createRoot(s, o); r.render(el); w.roots.push(r) } if (html) await new Promise((r) => setTimeout(r, 60)); s.dataset.stage = id } })()\n`)
  fs.writeFileSync(path.join(lab, 'index.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><script>const q=new URLSearchParams(location.search);document.documentElement.dataset.theme=q.get('theme')||'light';document.documentElement.dir=q.get('dir')||'ltr'</script></head><body><div id="root"></div><script type="module" src="./main.tsx"></script></body></html>`)
  fs.writeFileSync(path.join(lab, 'lab.css'), `@import '../../src/styles.css';\n@source '../../src/docs/demos';\n@source '../../src/components/liquid-glass';\n@source './';\n`)
  const pre = process.env.PATCH ? `import { createRequire } from 'node:module'\nconst P = createRequire(import.meta.url)('${__dirname}/patches.cjs')\nconst plug: any = { name: 'p', enforce: 'pre', transform(c: string, id: string) { const p = P[id.split('/').pop()!]; if (!p) return; for (const [a, b] of p) { if (!c.includes(a)) throw new Error('no match ' + id); c = c.split(a).join(b) } return c } }\n` : 'const plug: any = null\n'
  const cfg = (extra) => `import tailwindcss from '@tailwindcss/vite'\nimport react from '@vitejs/plugin-react'\nimport { defineConfig } from 'vite'\nimport { resolve } from 'node:path'\n${pre}export default defineConfig({ root: import.meta.dirname, base: './', logLevel: 'warn', resolve: { alias: { '@': resolve(import.meta.dirname, '../../src'), '#': resolve(import.meta.dirname, '../../src') } }, plugins: [plug, tailwindcss(), react()], build: { chunkSizeWarningLimit: 9999, minify: false, ${extra} } })\n`
  fs.writeFileSync(path.join(lab, 'vite.config.ts'), cfg(`outDir: ${JSON.stringify(out)}, emptyOutDir: true`))
  fs.writeFileSync(path.join(lab, 'ssr.config.ts'), cfg(`outDir: ${JSON.stringify(path.join(lab, 'ssr'))}, ssr: 'server.tsx'`))
  const env = { ...process.env, NODE_ENV: process.env.PROD ? 'production' : 'development' }, mode = process.env.PROD ? '' : '--mode development'
  cp.execSync(`node_modules/.bin/vite build -c .lab/${process.pid}/vite.config.ts ${mode}`, { cwd: root, stdio: ['ignore', 'pipe', 'inherit'], env })
  if (process.env.SSR) {
    cp.execSync(`node_modules/.bin/vite build -c .lab/${process.pid}/ssr.config.ts ${mode}`, { cwd: root, stdio: ['ignore', 'pipe', 'inherit'], env })
    const f = fs.readdirSync(path.join(lab, 'ssr')).find((x) => /^server\.m?js$/.test(x))
    fs.writeFileSync(path.join(lab, 'go.mjs'), `import { all } from './ssr/${f}'\nimport fs from 'node:fs'\nfs.writeFileSync(${JSON.stringify(path.join(out, 'html.json'))}, JSON.stringify(await all()))\nprocess.exit(0)\n`)
    cp.execSync(`node .lab/${process.pid}/go.mjs`, { cwd: root, stdio: ['ignore', 'pipe', 'inherit'], env })
  }
  return out
}
module.exports = lib
if (require.main === module) lib.run(process.argv[2], require(path.resolve(process.argv[3])))
