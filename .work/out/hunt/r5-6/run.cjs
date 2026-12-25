// [PROD=1] [ONLY=a,b] node run.cjs <tree> <script>: DEVELOPMENT build + StrictMode, my scenes and the demos
const lib=require('/home/user/liquid-glass/.work/tools/lib.cjs'),fs=require('fs'),path=require('path'),cp=require('child_process')
const only=process.env.ONLY?.split(',')
lib.build=(t)=>{const root=lib.tree(t),lab=path.join(root,'.lab',String(process.pid)),out=path.join(lib.WORK,'out',t,`lab-${process.pid}`)
process.on('exit',()=>{for(const d of [lab,out])try{fs.rmSync(d,{recursive:true,force:true})}catch{}})
fs.mkdirSync(path.join(lab,'scenes'),{recursive:true})
for(const f of fs.readdirSync(__dirname+'/scenes'))if(!only||only.includes(f.slice(0,-4)))fs.copyFileSync(__dirname+'/scenes/'+f,lab+'/scenes/'+f)
fs.writeFileSync(path.join(lab,'index.html'),`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>lab</title><script>const q=new URLSearchParams(location.search);document.documentElement.dataset.theme=q.get('theme')||'light';document.documentElement.dir=q.get('dir')||'ltr'</script></head><body><div id="root"></div><script type="module" src="./main.tsx"></script></body></html>`)
fs.writeFileSync(path.join(lab,'main.tsx'),`import { createRoot } from 'react-dom/client'
import { StrictMode, Fragment } from 'react'
import './lab.css'
const demos:any = {...${process.env.DEMOS?"import.meta.glob('../../src/docs/demos/*.tsx')":'{}'}, ...import.meta.glob('./scenes/*.tsx')}
const q = new URLSearchParams(location.search)
const S = q.get('strict')==='0'?Fragment:StrictMode
const d = q.get('d') ?? ''
const get = demos['./scenes/'+d+'.tsx']
if (get) get().then((m:any)=>createRoot(document.getElementById('root')!).render(<S><div data-stage><m.default /></div></S>))
else demos['../../src/docs/demos/'+d+'.tsx']().then(({default:D}:any)=>createRoot(document.getElementById('root')!).render(<S><main className="mx-auto flex max-w-[860px] flex-col gap-6 p-4"><section data-stage={d} className="relative flex min-h-[340px] flex-col items-center justify-center rounded-2xl bg-stage px-4 py-10 sm:px-8 [&:has(>[data-bleed])]:px-0"><D /></section></main></S>))
`)
fs.writeFileSync(path.join(lab,'lab.css'),`@import '../../src/styles.css';\n${process.env.DARKCLASS?'@custom-variant dark (&:where([data-theme=dark], [data-theme=dark] *, .dark, .dark *));':''}\n@source '../../src/docs/demos';\n@source '../../src/components/liquid-glass';\n@source './';\n@source '${__dirname}/patches.cjs';\n`)
fs.writeFileSync(path.join(lab,'vite.config.ts'),`import tailwindcss from '@tailwindcss/vite'\nimport react from '@vitejs/plugin-react'\nimport { defineConfig } from 'vite'\nimport { resolve } from 'node:path'\nimport { createRequire } from 'node:module'\nconst patches = ${process.env.PATCH?`createRequire(import.meta.url)(${JSON.stringify(__dirname+'/patches.cjs')})`:'[]'}\nconst patchPlugin = { name: 'patch', enforce: 'pre', transform(code, id) { const n = id.split('/').pop().split('?')[0]; let c = code; for (const [f, a, b] of patches) if (f === n) { if (!c.includes(a)) throw new Error('patch misses ' + f + ' ' + a.slice(0, 60)); c = c.replace(a, () => b) } return c === code ? null : { code: c, map: null } } }\nexport default defineConfig({ root: import.meta.dirname, base: './', logLevel: 'warn', resolve: { alias: { '@': resolve(import.meta.dirname, '../../src'), '#': resolve(import.meta.dirname, '../../src') } }, plugins: [patchPlugin, tailwindcss(), react()], build: { outDir: ${JSON.stringify(out)}, emptyOutDir: true, chunkSizeWarningLimit: 9999, minify: false } })\n`)
cp.execSync(`node_modules/.bin/vite build -c .lab/${process.pid}/vite.config.ts ${process.env.PROD?'':'--mode development'}`,{cwd:root,stdio:['ignore','pipe','inherit'],env:{...process.env,NODE_ENV:process.env.PROD?'production':'development'}})
return out}
const [t,f,engine]=process.argv.slice(2);process.env.TREE=t;lib.run(t,require(path.resolve(f)),{engine})
