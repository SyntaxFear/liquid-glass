process.env.BARS='1'
const http=require('http'),fs=require('fs'),path=require('path')
const lib=require('/home/user/liquid-glass/.work/tools/lib.cjs')
const ROOT=process.env.ROOT||'/home/user/liquid-glass/.work/trees/docs2/.output/public'
const T={html:'text/html; charset=utf-8',js:'text/javascript',css:'text/css',png:'image/png',jpg:'image/jpeg',webp:'image/webp',svg:'image/svg+xml',mp4:'video/mp4',mp3:'audio/mpeg',wav:'audio/wav',json:'application/json',md:'text/markdown; charset=utf-8',txt:'text/plain; charset=utf-8',woff2:'font/woff2'}
exports.ROOT=ROOT
exports.serve=()=>new Promise(ok=>{const s=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);if(u.length>1&&u.endsWith('/'))u=u.slice(0,-1);let f=path.join(ROOT,u);let c=u==='/'?[ROOT+'/index.html']:[f,f+'.html',f+'/index.html'];f=c.find(x=>fs.existsSync(x)&&fs.statSync(x).isFile());if(!f){r.writeHead(404,{'content-type':T.html});return r.end('')}
const d=fs.readFileSync(f),t=T[f.split('.').pop()]??'application/octet-stream',g=q.headers.range&&/bytes=(\d+)-(\d*)/.exec(q.headers.range);if(g){const a=+g[1],b=g[2]?+g[2]:d.length-1;r.writeHead(206,{'content-type':t,'accept-ranges':'bytes','content-range':`bytes ${a}-${b}/${d.length}`,'content-length':b-a+1});return r.end(d.subarray(a,b+1))}
r.writeHead(200,{'content-type':t,'accept-ranges':'bytes','content-length':d.length});r.end(d)}).listen(0,'127.0.0.1',()=>ok({url:`http://127.0.0.1:${s.address().port}`,close:()=>{s.closeAllConnections?.();s.close()}}))})
const NOGL=()=>{const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){return /webgl/.test(t)?null:g.call(this,t,...a)}}
exports.slugs=process.env.ROOT?[]:fs.readdirSync(ROOT+'/docs').filter(f=>f.endsWith('.html')).map(f=>f.slice(0,-5))
exports.run=async fn=>{const s=await exports.serve(),b=await lib.launch()
 const ctx=async({theme='dark',phone,nogl,reduced,width=1440,height=900,...o}={})=>{const c=await b.newContext({viewport:phone?{width:390,height:844}:{width,height},...(phone?{hasTouch:true,isMobile:true,deviceScaleFactor:1.5}:{}),colorScheme:theme,reducedMotion:reduced?'reduce':'no-preference',locale:'en-US',...o});if(nogl)await c.addInitScript(NOGL);await c.route(u=>!u.href.startsWith(s.url)&&!/^(data|blob)/.test(u.protocol),r=>r.abort());return c}
 try{await fn({b,url:s.url,ctx,montage:(o,c,w,f)=>lib.montage(b,o,c,w,f)})}catch(e){console.log('ERR',e.stack.slice(0,900))}
 await b.close();s.close();process.exit()}
