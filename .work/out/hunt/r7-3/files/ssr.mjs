import { createServer } from 'vite'
import fs from 'node:fs'
const s=await createServer({configFile:false,server:{middlewareMode:true,watch:null},appType:'custom',logLevel:'error',resolve:{alias:{'@':process.cwd()+'/src'}},optimizeDeps:{noDiscovery:true}})
const {createElement}=await import('react'),{renderToString}=await import('react-dom/server')
let log=null; const note=(k)=>{ if(log){const st=new Error().stack.split('\n').slice(3).find(l=>!/node:|react-dom/.test(l))||''; log.add(k+' '+st.replace(/.*\/(src|node_modules)\//,'').replace(/\?[^:]*/,'').replace(')','').trim())}}
const D=Date; globalThis.Date=new Proxy(D,{construct(t,a){if(!a.length)note('new Date()');return new t(...a)},get(t,k){return k==='now'?()=>{note('Date.now');return t.now()}:t[k]},apply(){note('Date()');return D()}})
const r=Math.random; Math.random=()=>{note('Math.random');return r()}; for(const k of ['randomUUID','getRandomValues']){const f=crypto[k].bind(crypto); try{crypto[k]=(...a)=>{note(k);return f(...a)}}catch{}}
const out={}
for(const f of fs.readdirSync('src/demos').sort()){ const m=await s.ssrLoadModule('/src/demos/'+f); log=new Set(); try{renderToString(createElement(m.default))}catch(e){log.add('THROWS '+e.message.slice(0,150))} if(log.size)console.log(f,[...log].join(' | ')); log=null }
await s.close(); process.exit(0)
