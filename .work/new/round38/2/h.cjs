const fs=require('fs'),path=require('path'),cp=require('child_process'),T=path.join(__dirname,'tmp')
const boxes=()=>{const o=[];const walk=(e,p)=>{let i=0;for(const c of e.children){const reel=c.querySelector(':scope>.t-reel');const r=c.getBoundingClientRect(),s=getComputedStyle(c);const k=p+'>'+c.tagName.toLowerCase()+(i++);if(!['SCRIPT','CANVAS'].includes(c.tagName))o.push([k,[r.x,r.y,r.width,r.height].map(v=>Math.round(v*2)/2).join(' '),(reel?c.querySelector(':scope>.sr-only').textContent:c.children.length?'':(c.textContent||'').slice(0,40)),s.opacity+' '+(c.closest('svg')?'':s.color)+' '+(c.getAttribute('d')||''),c.getAttribute('aria-label')||'']);if(!reel)walk(c,k)}};walk(document.getElementById('root'),'');return o}
let n=0
const rest=async(p,max=14000)=>{let last,t=Date.now(),same=0;for(;;){const s=(await p.screenshot()).toString('base64');if(s===last)same++;else same=0;last=s;if(same>=2||Date.now()-t>max)return{b:Buffer.from(s,'base64'),still:same>=2};await p.waitForTimeout(350)}}
const snap=async(p,name)=>{await p.mouse.move(2,2);await p.waitForTimeout(600);const r=await rest(p);const f=path.join(T,name+'.png');fs.writeFileSync(f,r.b);return{f,still:r.still,x:await p.evaluate(boxes)}}
const diff=(a,b)=>cp.execFileSync('python3',['-c',`
from PIL import Image,ImageFilter
import sys,numpy as np
a=np.asarray(Image.open(sys.argv[1]).convert('RGB').filter(ImageFilter.BoxBlur(1))).astype(int);b=np.asarray(Image.open(sys.argv[2]).convert('RGB').filter(ImageFilter.BoxBlur(1))).astype(int)
if a.shape!=b.shape: print('size');sys.exit()
d=np.abs(a-b).max(axis=2);m=d>30
ys,xs=np.nonzero(m)
print(int(m.sum()),int(d.max()),(int(xs.min()),int(ys.min()),int(xs.max()),int(ys.max())) if len(xs) else '')`,a,b]).toString().trim()
const cmp=async(p,ok,name,{px=150,keep}={})=>{const id=name.replace(/\W+/g,'_');const a=await snap(p,id+'-A');await p.evaluate(()=>window.mount(false));await p.waitForTimeout(250);await p.evaluate(()=>window.mount(true));await p.waitForTimeout(900);const b=await snap(p,id+'-B')
 const d=diff(a.f,b.f),k=+d.split(' ')[0];const out=[];const L=Math.max(a.x.length,b.x.length);for(let i=0;i<L&&out.length<4;i++){const u=a.x[i],v=b.x[i];if(JSON.stringify(u)!==JSON.stringify(v))out.push((u||[]).join('|').slice(-150)+'  ≠  '+(v||[]).join('|').slice(-150))}
 const good=!(k>px)&&d!=='size'&&!out.length;ok(name,good,good?'':`px ${d}${a.still?'':' A-moves'}${b.still?'':' B-moves'} | ${a.x.length}/${b.x.length} | ${out.join('\n      ')}`);if(good&&!keep)for(const f of [a.f,b.f])fs.unlinkSync(f);return good}
const put=(p,o)=>p.evaluate((o)=>window.put(o),o)
const theme=(p,t)=>p.evaluate(t=>{document.documentElement.dataset.theme=t},t)
const lang=(p,l,d)=>p.evaluate(([l,d])=>{document.documentElement.lang=l;document.documentElement.dir=d},[l,d])
/** every state from the first and back; then the page round it */
const tour=async(open,ok,scene,states,{o={},page=true,rush=true,dark=true,at='',px}={})=>{const p=await open(`${scene}${at}`,{width:620,height:560,timeout:60000,...o});const first=states[0];await put(p,{s:first})
 const c=(n)=>cmp(p,ok,`${scene} ${n}`,{px})
 const T=Date.now();const left=()=>Date.now()-T<(+process.env.MAX||85000)
 for(const s of states.slice(1)){if(!left())return ok('TIME '+scene+' at '+s,false),p.done();await rest(p,5000);await put(p,{s});await c(`${first}→${s}`)}
 await put(p,{s:first});await c('back to '+first)
 if(rush&&states.length>2){for(const s of [states[1],first,states[2],states[1],states[2]]){await put(p,{s});await p.waitForTimeout(140)}await c('rush to '+states[2]);for(const s of [states[1],first]){await put(p,{s});await p.waitForTimeout(100)}await c('rush to '+first)}
 await p.done()}
/** the page round it */
const round=async(open,ok,scene,s,{o={},px,ar='ar',at=''}={})=>{const p=await open(`${scene}${at}`,{width:620,height:560,timeout:60000,...o});await put(p,{s});await rest(p,5000);const c=(n)=>cmp(p,ok,`${scene}/${s} ${n}`,{px})
 await theme(p,'dark');await c('→dark');await lang(p,ar,'rtl');await c('→rtl');await theme(p,'light');await lang(p,'en','ltr');await c('→light ltr')
 await put(p,{w:300});await c('→300');await put(p,{w:0});await c('→wide');await put(p,{above:90});await c('→pushed');await put(p,{hide:true});await p.waitForTimeout(500);await theme(p,'dark');await put(p,{hide:false});await c('→hidden,shown dark')
 await p.done()}
const run=(slugs,fn)=>{process.env.DIR=__dirname;const [t]=[process.env.TREE||'main'];return require('../../../tools/scenes.cjs').run(t,['live',...slugs],fn)}
module.exports={cmp,put,theme,lang,tour,round,rest,snap,diff,run,boxes}
