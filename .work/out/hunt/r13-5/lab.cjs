// The demos with other people's words. node lab.cjs <script>   REUSE=1: the last build. ?w=de|tr|ka|ja|zh|ar|he|emoji|mail|one|empty  &lang= &dir= &css=space|big
const lib = require('/home/user/liquid-glass/.work/tools/lib.cjs'), fs = require('fs'), path = require('path'), cp = require('child_process')
const root = path.resolve(__dirname, '../../../..'), site = path.join(__dirname, process.env.PATCH ? 'site-p' : 'site')
const build = () => {
  if (process.env.REUSE && fs.existsSync(site + '/index.html')) return
  const lab = path.join(root, '.lab', String(process.pid)); process.on('exit', () => { try { fs.rmSync(lab, { recursive: true, force: true }) } catch {} }); for (const s of ['SIGINT', 'SIGTERM']) process.on(s, () => process.exit(1))
  fs.mkdirSync(lab, { recursive: true }); fs.copyFileSync(__dirname + '/words.ts', lab + '/words.ts')
  for (const f of fs.readdirSync(__dirname)) if (/^(scenes|boxes|all).*\.tsx$/.test(f)) fs.copyFileSync(path.join(__dirname, f), path.join(lab, f))
  fs.writeFileSync(lab + '/index.html', `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><script>const q=new URLSearchParams(location.search),d=document.documentElement;d.dataset.theme=q.get('theme')||'light';d.dir=q.get('dir')||'ltr';d.lang=q.get('lang')||'en';if(q.get('css')==='big')d.style.fontSize='200%'</script></head><body><div id="root"></div><script type="module" src="./main.tsx"></script></body></html>`)
  fs.writeFileSync(lab + '/main.tsx', `import { createRoot } from 'react-dom/client'\nimport './lab.css'\nimport { Box } from './boxes'\nconst demos: any = import.meta.glob('../../src/docs/demos/*.tsx')\nconst mine: any = import.meta.glob('./scenes*.tsx', { eager: true })\nconst q = new URLSearchParams(location.search)\nif (q.get('css') === 'space') { const s = document.createElement('style'); s.textContent = '*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}p{margin-bottom:2em!important}'; document.head.append(s) }\nconst id = q.get('d')!, box = q.get('box')\nconst own = Object.values(mine).map((m: any) => m[id]).find(Boolean)\nPromise.resolve(own ? { default: own } : demos['../../src/docs/demos/' + id + '.tsx']()).then(({ default: D }: any) => createRoot(document.getElementById('root')!).render(box ? <Box of={box} id={id}><D /></Box> : <main className="mx-auto flex max-w-[860px] flex-col gap-6 p-4"><section data-stage={id} className="relative flex min-h-[340px] flex-col items-center justify-center overflow-clip rounded-2xl bg-stage px-4 py-10 sm:px-8 [&:has(>[data-bleed])]:px-0"><D /></section></main>))\n`)
  fs.writeFileSync(lab + '/lab.css', `@import '../../src/styles.css';\n@source '../../src/docs/demos';\n@source '../../src/components/liquid-glass';\n@source './';\n`)
  const P = process.env.PATCH ? require('./patches.cjs') : []
  fs.writeFileSync(lab + '/vite.config.ts', `import tailwindcss from '@tailwindcss/vite'\nimport react from '@vitejs/plugin-react'\nimport { defineConfig } from 'vite'\nimport { resolve } from 'node:path'\nconst P = ${JSON.stringify(P)}\nexport default defineConfig({ root: import.meta.dirname, base: './', logLevel: 'warn', resolve: { alias: { '@': resolve(import.meta.dirname, '../../src'), '#': resolve(import.meta.dirname, '../../src') } }, plugins: [{ name: 'words', enforce: 'pre', resolveId(id, from) { if (/^react\\/jsx(-dev)?-runtime$/.test(id) && from?.includes('/docs/demos/')) return resolve(import.meta.dirname, 'words.ts') }, transform(code, id) { const mine = P.filter(([f]) => id.endsWith('/' + f)); for (const [f, a, b] of mine) { if (!code.includes(a)) throw new Error('patch: ' + f + ' ' + a); code = code.replace(a, () => b) } return mine.length ? { code, map: null } : null } }, tailwindcss(), react()], build: { outDir: ${JSON.stringify(site)}, emptyOutDir: true, chunkSizeWarningLimit: 9999, minify: false } })\n`)
  cp.execSync(`node_modules/.bin/vite build -c .lab/${process.pid}/vite.config.ts`, { cwd: root, stdio: ['ignore', 'pipe', 'inherit'], env: { ...process.env, NODE_ENV: 'production' } })
}
const MODES = exports.MODES = {
  he320: { w: 'he', lang: 'he', dir: 'rtl', width: 320, height: 640 }, fi320: { w: 'fi', lang: 'fi', width: 320, height: 640 }, de320: { w: 'de', lang: 'de', width: 320, height: 640 }, en320: { width: 320, height: 640 }, ar320: { w: 'ar', lang: 'ar', dir: 'rtl', width: 320, height: 640 }, enrtl390: { dir: 'rtl', width: 390, height: 844 }, big320: { css: 'big', width: 320, height: 640 }, bigar390: { css: 'big', w: 'ar', lang: 'ar', dir: 'rtl', width: 390, height: 844 }, en390: { width: 390, height: 844 }, en900: {}, de390: { w: 'de', width: 390, height: 844 }, de900: { w: 'de' }, tr390: { w: 'tr', lang: 'tr', width: 390, height: 844 }, ka390: { w: 'ka', lang: 'ka', width: 390, height: 844 },
  ja390: { w: 'ja', lang: 'ja', width: 390, height: 844 }, ja900: { w: 'ja', lang: 'ja' }, zh390: { w: 'zh', lang: 'zh', width: 390, height: 844 }, ar390: { w: 'ar', lang: 'ar', dir: 'rtl', width: 390, height: 844 }, ar900: { w: 'ar', lang: 'ar', dir: 'rtl' }, enrtl900: { dir: 'rtl' }, arltr900: { w: 'ar' },
  mail390: { w: 'mail', width: 390, height: 844 }, mail900: { w: 'mail' }, one900: { w: 'one' }, empty900: { w: 'empty' }, emoji390: { w: 'emoji', width: 390, height: 844 },
  z400: { width: 320, height: 256 }, z400de: { w: 'de', width: 320, height: 256 }, z200de: { w: 'de', width: 640, height: 512 }, big900: { css: 'big', width: 1280 }, big390: { css: 'big', width: 390, height: 844 }, space900: { css: 'space' }, space390: { css: 'space', width: 390, height: 844 },
}
const NOGL = () => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { return /webgl/.test(t) ? null : g.call(this, t, ...a) } }
exports.go = async (fn) => {
  build(); const s = await lib.serve(site), b = await lib.launch(process.env.ENGINE)
  const open = async (d, m = {}) => {
    if (typeof m === 'string') m = MODES[m]
    const { w = '', lang = 'en', dir = 'ltr', css = '', box = '', theme = 'light', width = 900, height = 760, gl, touch, wait = 450, ...o } = m
    const c = await b.newContext({ viewport: { width, height }, colorScheme: theme, reducedMotion: 'reduce', locale: lang === 'ka' ? 'en-US' : lang, ...(touch ? { hasTouch: true, isMobile: true } : {}), ...o }); if (!gl) await c.addInitScript(NOGL)
    const p = await c.newPage(); p.setDefaultTimeout(20000); p.errs = []
    p.on('pageerror', (e) => p.errs.push('PAGE ' + e.message.slice(0, 300))); p.on('console', (m) => m.type() === 'error' && !/404|favicon/.test(m.text()) && p.errs.push(m.text().slice(0, 300)))
    await p.goto(`${s.url}index.html?d=${d}&w=${w}&lang=${lang}&dir=${dir}&css=${css}&theme=${theme}&box=${box}`); await p.waitForSelector('[data-stage] > *', { state: 'attached' }).catch(() => {}); await p.waitForTimeout(wait); return p
  }
  try { await fn({ open, browser: b, lib }) } catch (e) { console.log('ERR', e.stack.slice(0, 900)) }
  await b.close(); s.close()
}
if (require.main === module) exports.go(require(path.resolve(process.argv[2])))
