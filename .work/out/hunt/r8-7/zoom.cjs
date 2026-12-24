const fs=require('fs'),H=require('./h.cjs'),D=H.D
module.exports=async({open,browser})=>{const t0=Date.now()
for(const id of H.ids){const f=`${D}/zoom/${id}.txt`;if(fs.existsSync(f))continue;if(Date.now()-t0>75000){console.log('MORE');break}
const L=[];let p;try{p=await H.withRec(open,browser,id,{width:450,height:380,deviceScaleFactor:2,theme:'dark',reduced:true});await p.evaluate(()=>{window.__seen=new Set()})
for(let i=0;i<34;i++){await p.keyboard.press('Tab');await p.waitForTimeout(150)
const r=await p.evaluate(()=>{const e=document.activeElement;if(!e||e===document.body||__seen.has(e))return null;__seen.add(e);const lab=e.closest('label')||e.labels?.[0];const b=e.getBoundingClientRect();let pts=[[.5,.5],[.12,.5],[.88,.5],[.5,.15],[.5,.85]].map(([x,y])=>[b.x+b.width*x,b.y+b.height*y]);const inn=pts.filter(([x,y])=>x>=0&&y>=0&&x<innerWidth&&y<innerHeight);let hit=0,over='';for(const [x,y] of inn){const t=document.elementFromPoint(x,y);if(t&&(e.contains(t)||t.contains(e)||lab?.contains(t)))hit++;else over=t?__name(t)+' '+(t.className?.baseVal??t.className??'').slice(0,40):'?'}
return{n:__name(e),b:[b.x,b.y,b.width,b.height].map(Math.round).join(','),inn:inn.length,hit,over,big:b.height>380}})
if(!r)break;if(r.inn<3||r.hit<3)L.push(`${i} ${r.n} [${r.b}] in sight ${r.inn}/5 uncovered ${r.hit}/5 ${r.over}`)}
const w=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);if(w>1)L.push('PAGE WIDER BY '+w)
}catch(e){L.push('ERR '+e.message.slice(0,150))}
fs.writeFileSync(f,L.join('\n'));await p?.context().close()}}
