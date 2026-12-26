// With real glass: a changed prop against a fresh mount, by pictures. IDS=… 
const { PNG } = require('/home/user/liquid-glass/.work/deps/axe/node_modules/pngjs'),fs=require('fs')
const D={ch:[{size:'sm'},{size:'lg'},{surface:'liquid'},{surface:'frosted'},{tint:'#1e6ef4'},{disabled:true},{className:'w-60'},'theme','back']}
module.exports=async({open})=>{ const ids=process.env.IDS.split(','); const p=await open('All',{width:700,height:900,wait:400}); const errs=p.errs
 const show=(x)=>p.evaluate((x)=>window.show(x),x); const still=async()=>{await p.waitForTimeout(+process.env.W||2500)}
 const shots=async()=>{await p.mouse.move(690,890);const o={};for(const id of ids){const l=p.locator(`[data-xcell="${id}"]`);o[id]=await l.screenshot()}return o}
 const all=(c)=>Object.fromEntries(ids.map(id=>[id,c])); let k=0; const theme=(t)=>p.evaluate((t)=>{document.documentElement.dataset.theme=t},t)
 const ch=process.env.CH?JSON.parse(process.env.CH):D.ch
 for(const c of ch){ await theme('light'); const pr=typeof c==='object'?c:{}; await show({ids,p:all(c==='back'?{size:'lg',surface:'frosted',disabled:true}:{}),k:++k}); await still(); if(c==='theme')await theme('dark'); else await show({ids,p:all(pr),k}); await still(); const a=await shots(); await show({ids,p:all(pr),k:++k}); await still(); const b=await shots()
  for(const id of ids){const A=PNG.sync.read(a[id]),B=PNG.sync.read(b[id]); if(A.height!==B.height){console.log(id,JSON.stringify(c),'height',A.height,B.height);continue} let n=0,m=0;for(let i=0;i<A.data.length;i+=4){const d=Math.max(Math.abs(A.data[i]-B.data[i]),Math.abs(A.data[i+1]-B.data[i+1]),Math.abs(A.data[i+2]-B.data[i+2]));if(d>10)n++;m=Math.max(m,d)} if(n>40){console.log(id,JSON.stringify(c),'px',n,'max',m);const t=`${__dirname}/g-${id}-${JSON.stringify(c).replace(/\W/g,'')}`;fs.writeFileSync(t+'-a.png',a[id]);fs.writeFileSync(t+'-b.png',b[id])}} } }
