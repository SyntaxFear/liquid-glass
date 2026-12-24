// node scan.cjs <base> <out.json> [slugs]: each page without glass: errors, and what each demo holds
const L=require('/home/user/liquid-glass/.work/tools/lib.cjs'),fs=require('fs');(async()=>{const [,,base,out,...only]=process.argv,D=Date.now()
const all=only.length?only:fs.readdirSync('next/app',{withFileTypes:true}).filter(e=>e.isDirectory()).map(e=>e.name),res=fs.existsSync(out)?JSON.parse(fs.readFileSync(out)):{}
const b=await L.launch(),c=await b.newContext({viewport:{width:1000,height:900}});await c.route(u=>!/^(127.0.0.1|localhost)$/.test(u.hostname),r=>r.abort())
await c.addInitScript(()=>{const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){return /webgl/.test(t)?null:g.call(this,t,...a)}})
for(const s of all){if(!only.length&&res[s])continue;if(Date.now()-D>95000)break;const p=await c.newPage(),e=new Set();p.on('pageerror',x=>e.add('PAGE '+x.message.slice(0,300)));p.on('console',m=>m.type()==='error'&&!/ERR_FAILED/.test(m.text())&&e.add(m.text().slice(0,1200)))
try{await p.goto(base+'/'+s,{timeout:40000});await p.waitForTimeout(1200)}catch(x){e.add('!! '+x.message.slice(0,200))}
res[s]={e:[...e],d:await p.evaluate(()=>Object.fromEntries([...document.querySelectorAll('[data-demo]')].map(x=>[x.dataset.demo,[x.querySelectorAll('*').length,x.innerText.replace(/\s+/g,' ').slice(0,200)]]))).catch(()=>({}))};await p.close()}
fs.writeFileSync(out,JSON.stringify(res));console.log(Object.keys(res).length,'of',all.length);await b.close()})()
