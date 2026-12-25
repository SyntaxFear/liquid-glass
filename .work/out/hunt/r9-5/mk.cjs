// node mk.cjs <tree>   builds lab-<tree>: one page, window.show(id) puts another demo (or scene of ./scenes) on the stage without a new page
const L=require('/home/user/liquid-glass/.work/tools/lib.cjs'),fs=require('fs'),path=require('path'),cp=require('child_process')
const t=process.argv[2],root=L.tree(t),lab=path.join(root,'.lab','r95'+(process.env.LABN||'')),out=path.join(__dirname,(process.env.LABN||'lab')+'-'+t+(process.env.PATCH?'-fix':''))
fs.rmSync(lab,{recursive:true,force:true});fs.mkdirSync(path.join(lab,'scenes'),{recursive:true})
if(fs.existsSync(__dirname+'/scenes'))for(const f of fs.readdirSync(__dirname+'/scenes'))if(t!=='old'||/^o-/.test(f))fs.copyFileSync(`${__dirname}/scenes/${f}`,path.join(lab,'scenes',f))
fs.writeFileSync(lab+'/index.html',`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><script>document.documentElement.dataset.theme=new URLSearchParams(location.search).get('theme')||'light'</script></head><body><div id="root"></div><script type="module" src="./main.tsx"></script></body></html>`)
fs.writeFileSync(lab+'/main.tsx',`import { createRoot } from 'react-dom/client'
import { flushSync } from 'react-dom'
import { StrictMode } from 'react'
import './lab.css'
import { GlassProse } from '@/components/liquid-glass/glass-typography'
const demos = { ...import.meta.glob('../../src/docs/demos/*.tsx'), ...import.meta.glob('./scenes/*.tsx') } as any
let root: any
;(window as any).show = async (id: string, wrap?: string) => { const m = await (demos['../../src/docs/demos/' + id + '.tsx'] ?? demos['./scenes/' + id + '.tsx'])(); root?.unmount(); scrollTo(0, 0); root = createRoot(document.getElementById('root')!); const D = m.default; const own = !!demos['./scenes/' + id + '.tsx']; const S = own ? StrictMode : ({ children }: any) => children
 flushSync(() => root.render(<S><main className={own ? '' : 'mx-auto flex max-w-[860px] flex-col gap-6 p-4'}><section data-stage={id} className={own ? 'bg-stage min-h-screen' : 'relative flex min-h-[340px] flex-col items-center justify-center rounded-2xl bg-stage px-4 py-10 sm:px-8 [&:has(>[data-bleed])]:px-0'}>{wrap === 'prose' ? <GlassProse data-w='' className="w-full max-w-none"><p>Before it.</p><D /><p>After it.</p></GlassProse> : wrap ? <div data-w='' className="w-full max-w-none text-base leading-7 text-pretty"><p>Before it.</p><D /><p>After it.</p></div> : <D />}</section></main></S>)) }
;(window as any).ready = 1`)
fs.writeFileSync(lab+'/lab.css',`@import '../../src/styles.css';\n@source '../../src/docs/demos';\n@source '../../src/components/liquid-glass';\n@source './';\n`)
fs.writeFileSync(lab+'/vite.config.ts',`import tailwindcss from '@tailwindcss/vite'\nimport react from '@vitejs/plugin-react'\nimport { defineConfig } from 'vite'\nimport { resolve } from 'node:path'\nimport P from ${JSON.stringify(__dirname+'/patches.mjs')}\nexport default defineConfig({ mode:${process.env.DEV?"'development'":"'production'"}, root: import.meta.dirname, base: './', logLevel: 'warn', define:${process.env.DEV?"{'process.env.NODE_ENV':'\"development\"'}":'{}'}, resolve: { alias: { '@': resolve(import.meta.dirname, '../../src'), '#': resolve(import.meta.dirname, '../../src') } }, plugins: [${process.env.PATCH?'P(),':''}tailwindcss(), react()], build: { outDir: ${JSON.stringify(out)}, emptyOutDir: true, chunkSizeWarningLimit: 9999, minify: false } })\n`)
cp.execSync(`node_modules/.bin/vite build -c .lab/r95${process.env.LABN||''}/vite.config.ts`,{cwd:root,stdio:['ignore','pipe','inherit']});fs.rmSync(lab,{recursive:true,force:true});console.log(out)
