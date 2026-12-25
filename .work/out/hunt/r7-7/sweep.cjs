// all pages of two builds, one after another: errors, shifts, width, weight (gzip), time. node sweep.cjs <desk|phone> <from>
const S=require('./site.cjs'),fs=require('fs'),z=require('zlib');const [,,mode,from=0]=process.argv
const A='/home/user/liquid-glass/.work/trees/docs2/.output/public',B='/home/user/liquid-glass/.work/trees/docs/.output/public'
const walk=(d,r='')=>fs.readdirSync(d+r,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(d,r+'/'+e.name):e.name.endsWith('.html')?[r+'/'+e.name.slice(0,-5)]:[])
const pages=walk(A).filter(p=>p!='/404').map(p=>p=='/index'?'/':p).sort()
const path=require('path'),http=require('http')
const srv=(R)=>new Promise(ok=>{const cache=new Map;const s=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);if(u.length>1&&u.endsWith('/'))u=u.slice(0,-1);const f=(u=='/'?[R+'/index.html']:[R+u,R+u+'.html']).find(x=>fs.existsSync(x)&&fs.statSync(x).isFile());if(!f){s.miss.push(u);r.writeHead(404);return r.end()}const ext=f.split('.').pop(),t={html:'text/html; charset=utf-8',js:'text/javascript',css:'text/css',svg:'image/svg+xml',json:'application/json',webp:'image/webp',png:'image/png',jpg:'image/jpeg',mp4:'video/mp4',mp3:'audio/mpeg',woff2:'font/woff2'}[ext]??'application/octet-stream';let d=cache.get(f);if(!d){d=fs.readFileSync(f);if(/html|js|css|svg|json/.test(ext))d=z.gzipSync(d);cache.set(f,d)}s.bytes+=d.length;r.writeHead(200,{'content-type':t,'content-length':d.length,...(/html|js|css|svg|json/.test(ext)?{'content-encoding':'gzip'}:{})});r.end(d)});s.bytes=0;s.miss=[];s.listen(0,'127.0.0.1',()=>{s.url='http://127.0.0.1:'+s.address().port;ok(s)})})
S.run(async({b})=>{const sv=[await srv(A),await srv(B)];const t0=Date.now();let i=+from
 for(;i<pages.length&&Date.now()-t0<520000;i++){const row={p:pages[i]}
  for(const k of i%2?[1,0]:[0,1]){const s=sv[k],n=k?'old':'new';if(k&&!fs.existsSync(B+(pages[i]=='/'?'/index':pages[i])+'.html')){continue}
   const c=await b.newContext({viewport:mode=='phone'?{width:390,height:844}:{width:1440,height:900},...(mode=='phone'?{hasTouch:true,isMobile:true}:{}),colorScheme:'dark'});await c.route(u=>!u.href.startsWith(s.url)&&!/^(data|blob)/.test(u.protocol),r=>r.abort())
   await c.addInitScript(()=>{const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){return /webgl/.test(t)?null:g.call(this,t,...a)}});await c.addInitScript(()=>{window.__s=0;window.__w=[];window.__l=0;new PerformanceObserver(l=>{for(const e of l.getEntries())if(!e.hadRecentInput){window.__s+=e.value;if(e.value>.002)window.__w.push(+e.value.toFixed(3)+' '+e.sources.slice(0,2).map(x=>(x.node?.nodeName+'.'+String(x.node?.className??'').slice(0,30))).join('/'))}}).observe({type:'layout-shift',buffered:true});new PerformanceObserver(l=>{for(const e of l.getEntries())window.__l+=e.duration}).observe({type:'longtask',buffered:true})})
   const p=await c.newPage(),er=[];p.on('pageerror',e=>er.push(e.message.slice(0,160)));p.on('console',m=>/error|warning/.test(m.type())&&!/ERR_FAILED|GPU stall|WebGL/i.test(m.text())&&er.push(m.text().slice(0,160)))
   s.bytes=0;s.miss=[];const t=Date.now();try{await p.goto(s.url+pages[i],{waitUntil:'load',timeout:40000});const load=Date.now()-t;await p.waitForTimeout(900)
   const r=await p.evaluate(()=>({cls:+window.__s.toFixed(4),w:window.__w,over:document.documentElement.scrollWidth-document.documentElement.clientWidth,long:Math.round(window.__l),fcp:Math.round(performance.getEntriesByName('first-contentful-paint')[0]?.startTime??0)}))
   row[n]={...r,load,kb:Math.round(s.bytes/1024),er,miss:s.miss}}catch(e){row[n]={fail:e.message.slice(0,100)}}
   await c.close()}
  fs.appendFileSync(`sweep-${mode}.jsonl`,JSON.stringify(row)+'\n')}
 console.log('next',i,pages.length)})
