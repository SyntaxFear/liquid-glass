// The three apps, each a page of its own. DEV=1: React's development build. StrictMode always. node lab.cjs <tree> <script>
// OLD=1: the 15 files of round 13 as they were at fd97f33 (written beside the lab's own files, read by a load hook)
const LIBS = '/home/user/liquid-glass/.work/deps/libs'
const lib = require('/home/user/liquid-glass/.work/tools/lib.cjs'), fs = require('fs'), path = require('path'), cp = require('child_process')
lib.build = (t) => {
  const root = lib.tree(t), lab = path.join(root, '.lab', String(process.pid)), out = path.join(lib.WORK, 'out', t, `lab-${process.pid}`)
  process.on('exit', () => { for (const d of [lab, out]) try { fs.rmSync(d, { recursive: true, force: true }) } catch {} })
  fs.mkdirSync(lab, { recursive: true })
  const S = (process.env.SCENES || 'actions').split(','); for (const f of S) fs.copyFileSync(path.join(__dirname, f + '.tsx'), path.join(lab, f + '.tsx'))
  fs.writeFileSync(path.join(lab, 'main.tsx'), `import { createRoot } from 'react-dom/client'\nimport { StrictMode } from 'react'\nimport './lab.css'\n${S.map((f) => `import * as ${f} from './${f}'`).join('\n')}\nconst apps: any = { ${S.map((f) => '...' + f).join(', ')} }\nconst A = apps[new URLSearchParams(location.search).get('d')!]\ncreateRoot(document.getElementById('root')!).render(<StrictMode><A /></StrictMode>)\n`)
  fs.writeFileSync(path.join(lab, 'index.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><script>const q=new URLSearchParams(location.search);document.documentElement.dataset.theme=q.get('theme')||'light';document.documentElement.lang=q.get('lang')||'en'</script></head><body><div id="root"></div><script type="module" src="./main.tsx"></script></body></html>`)
  fs.writeFileSync(path.join(lab, 'lab.css'), `@import '../../src/styles.css';\n@source '../../src/components/liquid-glass';\n@source '../../src/docs/demos';\n@source './';\n`)
  fs.writeFileSync(path.join(lab, 'vite.config.ts'), `import tailwindcss from '@tailwindcss/vite'\nimport react from '@vitejs/plugin-react'\nimport { defineConfig } from 'vite'\nimport { resolve } from 'node:path'\n${process.env.PATCH ? `const P = ${JSON.stringify(require('./patches.cjs'))}` : ''}\n${process.env.OLD ? `const OLD = ${JSON.stringify(Object.fromEntries(cp.execSync('git diff --name-only fd97f33..5f3e65fe -- src/components', { cwd: '/home/user/liquid-glass', encoding: 'utf8' }).trim().split('\n').map((f) => [path.basename(f), cp.execSync('git show fd97f33:' + f, { cwd: '/home/user/liquid-glass', encoding: 'utf8', maxBuffer: 1e8 })])))}` : ''}\nexport default defineConfig({ root: import.meta.dirname, base: './', logLevel: 'warn', resolve: { dedupe: process.env.NEWREACT ? [] : ['react','react-dom'], alias: { ${process.env.NEWREACT ? `'react-dom': '${LIBS}/node_modules/react-dom', react: '${LIBS}/node_modules/react', ` : ''}'@': resolve(import.meta.dirname, '../../src'), '#': resolve(import.meta.dirname, '../../src') } }, plugins: [${process.env.OLD ? `{ name: 'old', enforce: 'pre', load(id) { const f = id.match(/src\\/components\\/liquid-glass\\/(?:controls\\/)?([\\w-]+\\.tsx?)$/)?.[1]; return f && OLD[f] ? OLD[f] : null } }, ` : ''}{ name: 'libs', enforce: 'pre', async resolveId(id, from, o) { if (/^[.\\/#\0]|^@\\/|^virtual/.test(id) || /^react(-dom)?(\\/|$)/.test(id)) return /^react/.test(id) && from && !from.includes('/liquid-glass/') ? this.resolve(id, '${root}/src/router.tsx', { ...o, skipSelf: true }) : null; if (from?.includes('/.lab/') && !/^@?tailwind|lab\\.css/.test(id)) return (await this.resolve(id, '${LIBS}/index.js', { ...o, skipSelf: true })) ?? null; return null } }, ${process.env.PATCH ? `{ name: 'patch', enforce: 'pre', transform(code, id) { const mine = P.filter(([f]) => id.endsWith('/' + f)); for (const [f, a, b] of mine) { if (!code.includes(a)) throw new Error('patch: ' + f + ' ' + a); code = code.replace(a, () => b) } return mine.length ? { code, map: null } : null } }, ` : ''}tailwindcss(), react()], build: { chunkSizeWarningLimit: 9999, minify: false, outDir: ${JSON.stringify(out)}, emptyOutDir: true } })\n`)
  const env = { ...process.env, NODE_ENV: process.env.PROD ? 'production' : 'development' }
  cp.execSync(`node_modules/.bin/vite build -c .lab/${process.pid}/vite.config.ts ${process.env.PROD ? '' : '--mode development'}`, { cwd: root, stdio: ['ignore', 'pipe', 'inherit'], env })
  return out
}
module.exports = lib
/** open(app, { theme, lang, width, height, touch, reduced, nogl }) */
lib.app = (tree, fn) => lib.run(tree, async ({ browser, url, ok }) => {
  const open = async (d, { theme = 'light', lang = 'en', at, width = 1280, height = 800, touch, reduced, nogl, shape = 1, wait = 1500 } = {}) => {
    const c = await browser.newContext({ viewport: { width, height }, ...(touch ? { hasTouch: true, isMobile: true } : {}), deviceScaleFactor: shape, colorScheme: theme, locale: lang === 'tr' ? 'tr-TR' : 'en-US', reducedMotion: reduced ? 'reduce' : 'no-preference' })
    await c.grantPermissions([])
    if (nogl) await c.addInitScript(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { return /webgl/.test(t) ? null : g.call(this, t, ...a) } })
    const p = await c.newPage(); p.setDefaultTimeout(45000); p.errs = []
    p.on('pageerror', (e) => { p.errs.push('PAGE ' + e.message.slice(0, 500)); ok('page error ' + d, false, e.message.slice(0, 500)) })
    p.on('console', (m) => { if (['error', 'warning'].includes(m.type()) && !/404|favicon|GPU stall|GL Driver|fonts|renderer unavailable/.test(m.text())) { p.errs.push(m.text().slice(0, 700)); console.log('  [console]', d, m.type(), m.text().slice(0, 700)) } })
    await p.goto(`${url}index.html?d=${d}&theme=${theme}&lang=${lang}${at ? '&at=' + at : ''}`); await p.waitForSelector('#root > *', { state: 'attached', timeout: 60000 }); await p.waitForTimeout(wait)
    return p
  }
  await fn({ open, ok, browser })
})
if (require.main === module) lib.app(process.argv[2], require(path.resolve(process.argv[3])))
