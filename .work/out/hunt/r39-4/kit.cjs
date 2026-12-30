const fs=require('fs'),path=require('path'),cp=require('child_process')
exports.boxes=(p)=>p.evaluate(()=>[...document.querySelectorAll('#root *')].filter(e=>!e.closest('svg')||e.tagName==='svg').map(e=>{const r=e.getBoundingClientRect();return [e.tagName+'.'+String(e.className?.baseVal??e.className).slice(0,50)+'|'+(e.children.length?'':e.textContent.slice(0,20)),Math.round(r.x+scrollX),Math.round(r.y+scrollY),Math.round(r.width),Math.round(r.height)]}))
exports.shot=async(p,n)=>{const f=path.join(__dirname,n+'.png');await p.evaluate(()=>scrollTo(0,0));await p.mouse.move(1,1);await p.waitForTimeout(2500);await p.screenshot({path:f,fullPage:true,timeout:60000});return f}
// live page against the same one loaded fresh from its state
exports.same=async(p,n,ok)=>{const a=await exports.shot(p,n+'-a');const ba=await exports.boxes(p),ta=await p.evaluate(()=>document.querySelector('#root').innerText.replace(/^(.+)\n+\1$/gm,'$1'))
 const st=await p.evaluate(()=>JSON.stringify(window.st));await p.evaluate(s=>{location.hash=encodeURIComponent(s)},st);await p.reload();await p.waitForSelector('#root > *');await p.waitForTimeout(3500)
 const b=await exports.shot(p,n+'-b');const bb=await exports.boxes(p),tb=await p.evaluate(()=>document.querySelector('#root').innerText.replace(/^(.+)\n+\1$/gm,'$1'))
 const r=cp.execFileSync('python3',['-c',`
import sys,numpy as np
from PIL import Image
a=Image.open(sys.argv[1]).convert('RGB');b=Image.open(sys.argv[2]).convert('RGB')
if a.size!=b.size: print('size',a.size,b.size)
w=min(a.width,b.width);h=min(a.height,b.height)
d=np.abs(np.asarray(a.crop((0,0,w,h))).astype(int)-np.asarray(b.crop((0,0,w,h)))).max(2)>14
ys,xs=np.nonzero(d);print(int(d.sum()),(int(xs.min()),int(ys.min()),int(xs.max()),int(ys.max())) if len(xs) else '')
c=[(int(d[y:y+40,x:x+40].sum()),x,y) for y in range(0,h,40) for x in range(0,w,40)];print(sorted([k for k in c if k[0]>25],reverse=True)[:10])
Image.fromarray((d*255).astype('uint8')).save(sys.argv[3])`,a,b,path.join(__dirname,n+'-d.png')]).toString().trim()
 console.log('DIFF',n,r.replace(/\n/g,' '))
 const key=x=>x.map(y=>y.join()),A=new Set(key(ba)),B=new Set(key(bb)),oa=key(ba).filter(x=>!B.has(x)),ob=key(bb).filter(x=>!A.has(x))
 console.log('BOXES',n,ba.length,bb.length,'only live',oa.length,oa.slice(0,6),'only fresh',ob.length,ob.slice(0,6)); ok(n+' text same',ta===tb,ta===tb?'':JSON.stringify([ta.replace(/\n+/g,'/'),tb.replace(/\n+/g,'/')]).slice(0,900))}
exports.count=async(p)=>p.evaluate(()=>{window.pics=0;window.draws=0;for(const[k,v]of[['texImage2D','pics'],['texSubImage2D','pics'],['drawArrays','draws']]){const f=WebGL2RenderingContext.prototype[k];WebGL2RenderingContext.prototype[k]=function(...a){window[v]++;return f.apply(this,a)}}})
exports.rest=async(p,n,ok,ms=2000)=>{if(process.env.NOGL)return;await p.waitForTimeout(2500);const r=await p.evaluate(async ms=>{window.pics=window.draws=0;await new Promise(r=>setTimeout(r,ms));return [window.pics,window.draws]},ms);ok(n+': at rest nothing is drawn',r[1]===0,JSON.stringify(r))}
exports.wide=(p)=>p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth)
// in two runs: `live` keeps the picture, the boxes and the state; `fresh` (T=fresh N=<name> S=<Scene>) loads it anew and compares
const D=__dirname
exports.quiet=async(p,k=8)=>{const a=[];for(let i=0;i<k;i++){const d=await p.evaluate(async()=>{draws=0;await new Promise(r=>setTimeout(r,1500));return draws});a.push(d);if(!d&&i)break}console.log('draws until quiet',a.join())}
exports.live=async(p,n)=>{await p.evaluate(()=>scrollTo(0,0));await p.mouse.move(1,1);await exports.quiet(p);const o={st:await p.evaluate(()=>JSON.stringify(window.st)),bx:await exports.boxes(p),tx:await p.evaluate(()=>document.querySelector('#root').innerText.replace(/^(.+)\n+\1$/gm,'$1')),vp:p.viewportSize(),dark:await p.evaluate(()=>document.documentElement.dataset.theme)};await p.screenshot({path:D+'/'+n+'-a.png',fullPage:true,timeout:60000});fs.writeFileSync(D+'/'+n+'.json',JSON.stringify(o));console.log('kept',n,o.st.slice(0,300))}
exports.compare=(n,b,bb,tb,ok)=>{const o=JSON.parse(fs.readFileSync(D+'/'+n+'.json'));console.log('DIFF',n,cp.execFileSync('python3',[D+'/diff.py',D+'/'+n+'-a.png',b,D+'/'+n+'-d.png']).toString().trim().replace(/\n/g,' '))
 const key=x=>x.map(y=>y.join()).filter(k=>!/^SPAN\.(sr-only|\|)/.test(k)),A=new Set(key(o.bx)),B=new Set(key(bb)),oa=key(o.bx).filter(x=>!B.has(x)),ob=key(bb).filter(x=>!A.has(x));console.log('BOXES','only live',oa.length,oa.slice(0,8),'only fresh',ob.length,ob.slice(0,8));ok(n+' text',o.tx===tb,o.tx===tb?'':[o.tx,tb].map(t=>t.replace(/\n+/g,'/').slice(0,500)))}
