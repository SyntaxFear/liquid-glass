import {createRequire} from 'module'; import fs from 'fs'
const v=process.argv[2], r=createRequire(process.cwd()+'/t'+v+'/x.js')
const {__unstable__loadDesignSystem:load}=await import(r.resolve('tailwindcss').replace(/lib\.js$/,'lib.mjs'))
const src='../vite2/src/components/liquid-glass'
const words=new Set(); const walk=d=>{for(const f of fs.readdirSync(d,{withFileTypes:true})){const p=d+'/'+f.name; f.isDirectory()?walk(p):fs.readFileSync(p,'utf8').split(/[\s"'`]+/).forEach(w=>words.add(w))}}; walk(src)
const css=fs.readFileSync(`t${v}/node_modules/tailwindcss/index.css`,'utf8').replace(/@layer base[\s\S]*?(?=@layer utilities)/,'')
const ds=await load(css,{base:process.cwd()+'/t'+v,loadStylesheet:async()=>({content:'',base:''})})
const list=[...words], out=ds.candidatesToCss(list)
fs.writeFileSync(`t${v}/ok.json`,JSON.stringify(list.filter((_,i)=>out[i])))
