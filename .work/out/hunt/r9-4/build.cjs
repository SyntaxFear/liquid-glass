// node build.cjs <main|before> [name]: DEV React + StrictMode, demos and scenes.tsx -> site-<name>/
const lib=require('/home/user/liquid-glass/.work/tools/lib.cjs'),fs=require('fs'),path=require('path'),cp=require('child_process')
const t=process.argv[2]||'main',name=process.argv[3]||t,root=lib.tree(t),lab=path.join(root,'.lab',String(process.pid)),out=path.join(__dirname,'site-'+name)
process.on('exit',()=>fs.rmSync(lab,{recursive:true,force:true}))
fs.mkdirSync(lab,{recursive:true})
fs.copyFileSync(path.join(__dirname,'scenes.tsx'),path.join(lab,'scenes.tsx'))
fs.writeFileSync(path.join(lab,'main.tsx'),`import { createRoot } from 'react-dom/client'
import { StrictMode } from 'react'
import './lab.css'
import { SCENES } from './scenes'
const demos: any = import.meta.glob('../../src/docs/demos/*.tsx')
const q = new URLSearchParams(location.search)
const ids = q.get('d')!.split(',')
Promise.all(ids.map(async (d) => (SCENES as any)[d] ?? (await demos['../../src/docs/demos/' + d + '.tsx']()).default)).then((m) => createRoot(document.getElementById('root')!).render(<StrictMode><main className="mx-auto flex max-w-[860px] flex-col gap-6 p-4">{m.map((D, i) => <section key={i} data-stage={ids[i]} className="relative flex min-h-[340px] flex-col items-center justify-center rounded-2xl bg-stage px-4 py-10 sm:px-8 [&:has(>[data-bleed])]:px-0"><D /></section>)}</main></StrictMode>))
`)
fs.writeFileSync(path.join(lab,'index.html'),`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><script>window.log=[];const q=new URLSearchParams(location.search);document.documentElement.dataset.theme=q.get('theme')||'light';document.documentElement.dir=q.get('dir')||'ltr'</script></head><body><div id="root"></div><script type="module" src="./main.tsx"></script></body></html>`)
fs.writeFileSync(path.join(lab,'lab.css'),`@import '../../src/styles.css';\n@source '../../src/docs/demos';\n@source '../../src/components/liquid-glass';\n@source './';\n`)
fs.writeFileSync(path.join(lab,'vite.config.ts'),`import tailwindcss from '@tailwindcss/vite'\nimport react from '@vitejs/plugin-react'\nimport { defineConfig } from 'vite'\nimport { resolve } from 'node:path'\nexport default defineConfig({ root: import.meta.dirname, base: './', logLevel: 'error', publicDir: resolve(import.meta.dirname, '../../public'), resolve: { alias: { '@': resolve(import.meta.dirname, '../../src'), '#': resolve(import.meta.dirname, '../../src') } }, plugins: [{name:'patch',enforce:'pre',transform(code,id){let c=code;for(const [f,a,b] of ${JSON.stringify(process.env.PATCH?require('./patches.cjs'):[])} as any){if(id.split('?')[0].endsWith(f)){if(!c.includes(a))throw new Error('patch not found '+f+': '+a.slice(0,60));c=c.replace(a,()=>b)}}return c===code?undefined:c}} as any, tailwindcss(), react()], build: { chunkSizeWarningLimit: 9999, minify: false, outDir: ${JSON.stringify(out)}, emptyOutDir: true } })\n`)
cp.execSync(`node_modules/.bin/vite build -c .lab/${process.pid}/vite.config.ts --mode development`,{cwd:root,stdio:['ignore','pipe','inherit'],env:{...process.env,NODE_ENV:'development'}})
console.log('built',out)
