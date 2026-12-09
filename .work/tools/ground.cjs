// node ground.cjs <tree>   The empty Checkbox lies on the ground that is under it: light in light, the card's grey on a dark card, whatever theme is around. Pictures in out/every/ground-*.png
const L = require('./lib.cjs'), fs = require('fs'), path = require('path'), cp = require('child_process')
L.build = (t) => {
  const root = L.tree(t), lab = path.join(root, '.lab', String(process.pid)), out = path.join(L.WORK, 'out', t, `lab-${process.pid}`)
  process.on('exit', () => { for (const d of [lab, out]) try { fs.rmSync(d, { recursive: true, force: true }) } catch {} })
  fs.mkdirSync(lab, { recursive: true })
  fs.writeFileSync(path.join(lab, 'index.html'), `<!doctype html><html><head><script>document.documentElement.dataset.theme=new URLSearchParams(location.search).get('theme')</script></head><body><div id="root"></div><script type="module" src="./main.tsx"></script></body></html>`)
  fs.writeFileSync(path.join(lab, 'lab.css'), `@import '../../src/styles.css';\n@source '../../src/components/liquid-glass';\n@source './';\n:root{--glass-surface:initial!important}\n`)
  fs.writeFileSync(path.join(lab, 'main.tsx'), `import { createRoot } from 'react-dom/client'
import './lab.css'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { Progress } from '@/components/liquid-glass/controls/Progress'
const B = ({ id }: any) => <div data-b={id} className="flex flex-col gap-3 p-3"><Checkbox label="Off" checked={false} onChange={() => {}} /><Progress label="Booked" value={60} /></div>
const light = 'rounded-xl bg-white p-4 text-neutral-900', dark = 'rounded-xl bg-[#111214] p-4 text-white'
createRoot(document.getElementById('root')!).render(<main className="grid w-[860px] grid-cols-2 gap-5 bg-white p-5 text-neutral-900 dark:bg-[#111214] dark:text-white">
<B id="page" /><GlassCard className="p-4"><B id="card" /></GlassCard>
<section data-theme="light" className={light}><GlassCard className="p-4"><B id="light-card-in-section" /></GlassCard></section><GlassCard className="p-4"><section data-theme="light" className={light}><B id="light-section-in-card" /></section></GlassCard>
<section data-theme="dark" className={dark}><GlassCard className="p-4"><B id="dark-card-in-section" /></GlassCard></section><GlassCard className="p-4"><section data-theme="dark" className={dark}><B id="dark-section-in-card" /></section></GlassCard></main>)
`)
  fs.writeFileSync(path.join(lab, 'vite.config.ts'), `import tailwindcss from '@tailwindcss/vite'\nimport react from '@vitejs/plugin-react'\nimport { defineConfig } from 'vite'\nimport { resolve } from 'node:path'\nexport default defineConfig({ root: import.meta.dirname, base: './', logLevel: 'warn', resolve: { alias: { '@': resolve(import.meta.dirname, '../../src'), '#': resolve(import.meta.dirname, '../../src') } }, plugins: [tailwindcss(), react()], build: { outDir: ${JSON.stringify(out)}, emptyOutDir: true } })\n`)
  cp.execSync(`node_modules/.bin/vite build -c .lab/${process.pid}/vite.config.ts`, { cwd: root, stdio: ['ignore', 'pipe', 'inherit'] })
  return out
}
L.run(process.argv[2], async ({ ok, browser, url }) => {
  for (const theme of ['dark', 'light']) {
    const p = await browser.newPage({ viewport: { width: 900, height: 900 }, colorScheme: theme }); await p.goto(`${url}index.html?theme=${theme}`); await p.waitForSelector('[data-b]'); await p.waitForTimeout(9000)
    const png = await p.screenshot({ path: path.join(L.WORK, `out/every/ground-${theme}.png`) })
    const got = await p.evaluate(async (src) => {
      const i = new Image(); i.src = src; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const x = c.getContext('2d'); x.drawImage(i, 0, 0)
      const at = (a, b) => { const d = x.getImageData(Math.round(a), Math.round(b), 1, 1).data; return Math.round((d[0] + d[1] + d[2]) / 3) }
      return [...document.querySelectorAll('[data-b]')].map((b) => { const r = b.querySelector('[role=checkbox],input[type=checkbox]').getBoundingClientRect(), k = (b.querySelector('canvas') ?? b).getBoundingClientRect(); return { id: b.dataset.b, box: at(k.x + k.width / 2, k.y + k.height / 2), ground: at(b.getBoundingClientRect().right - 6, r.y + 6) } })
    }, 'data:image/png;base64,' + png.toString('base64'))
    for (const { id, box, ground } of got) ok(`${theme} page, ${id}`, Math.abs(box - ground) <= (ground > 128 ? 70 : 45), `box ${box} on ${ground}`)
    await p.close()
  }
})
