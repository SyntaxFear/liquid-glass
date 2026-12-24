// all demos: rects + a few computed styles, saved as json. OUT=file W=width
const fs=require('fs'),path=require('path')
const ids=fs.readdirSync('/home/user/liquid-glass/src/docs/demos').filter(f=>f.endsWith('.tsx')).map(f=>f.slice(0,-4))
module.exports=async({browser,url})=>{
 const [k,n]=(process.env.PART||'0/1').split('/').map(Number); const o={}
 const w=+process.env.W||900
 const c=await browser.newContext({viewport:{width:w,height:844},...(w<500?{hasTouch:true,isMobile:true}:{}),reducedMotion:'reduce'})
 await c.addInitScript(()=>{const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){return /webgl/.test(t)?null:g.call(this,t,...a)}})
 await c.route(/\.(mp4|mp3|wav|webm)$/,r=>r.abort())
 const mine=ids.filter((_,i)=>i%n===k)
 for(const id of mine){const p=await c.newPage();try{
  await p.goto(`${url}index.html?d=${id}&strict=0`);await p.waitForSelector('[data-stage]',{timeout:20000});await p.waitForTimeout(350)
  o[id]=await p.evaluate(()=>{const s=document.querySelector('[data-stage]'),b=s.getBoundingClientRect();const out=[];const walk=(e,pa)=>{[...e.children].forEach((x,i)=>{if(x.tagName==='STYLE'||x.closest('svg')&&x.tagName!=='svg')return;const r=x.getBoundingClientRect(),q=getComputedStyle(x);const me=pa+'>'+x.tagName.toLowerCase()+(x.getAttribute('data-slot')?'.'+x.getAttribute('data-slot'):'')+i;out.push([me,[r.x-b.x,r.y-b.y,r.width,r.height].map(v=>Math.round(v)).join(','),q.padding,q.fontSize,q.color].join('|'));walk(x,me)})};walk(s,'');return out})
 }catch(e){o[id]=['ERR '+e.message.slice(0,100)]}await p.close()}
 fs.writeFileSync(process.env.OUT,JSON.stringify(o))
}
