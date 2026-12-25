// Folds: worst step of every element after the folding ones, against what its curve gives in that time; and where it ends.
const fs=require('fs'),wait=ms=>new Promise(r=>setTimeout(r,ms))
const samp=async(p,ids,act,ms)=>{ await p.evaluate(ids=>{window.__s=[];window.__go=true;const t0=performance.now();const l=()=>{if(!__go)return;__s.push([performance.now()-t0,...ids.map(i=>{const e=document.getElementById(i);return e?e.getBoundingClientRect().top:null}),...ids.map(i=>{const e=document.getElementById(i);return e?e.getBoundingClientRect().left:null}),document.getElementById('col')?.offsetHeight]);requestAnimationFrame(l)};l()},ids); await act(); await wait(ms); return p.evaluate(()=>{__go=false;return __s}) }
const rep=(name,s,ids)=>{ const out=[]; ids.forEach((id,k)=>{ for(const [ax,o] of [['y',1],['x',1+ids.length]]){ const v=s.map(r=>[r[0],r[k+o]]).filter(r=>r[1]!==null); let w=0,at=0,dt=0,turn=0; for(let i=1;i<v.length;i++){const d=v[i][1]-v[i-1][1]; if(Math.abs(d)>Math.abs(w)){w=d;at=v[i][0];dt=v[i][0]-v[i-1][0]}} const tot=v.length?v[v.length-1][1]-v[0][1]:0; const mx=Math.max(...v.map(r=>r[1])),mn=Math.min(...v.map(r=>r[1])); const over=Math.max(mx-Math.max(v[0][1],v.at(-1)[1]),Math.min(v[0][1],v.at(-1)[1])-mn); if(Math.abs(w)>1.5||over>1) out.push(`${id}.${ax} net ${tot.toFixed(1)} worst ${w.toFixed(1)}/${dt.toFixed(0)}ms @${at.toFixed(0)} over ${over.toFixed(1)}`) } }); console.log(name,'n='+s.length,'\n   '+out.join('\n   ')) }
module.exports=async({open,url})=>{
 const ids=['a','b','c','d','after','under']
 const go=async(p,o)=>p.evaluate(o=>window.fold(o),o)
 for(const lay of (process.env.LAYS||'gap,none,grid,space,block,row,rev,grid2').split(',')) {
  const p=await open('z-fold&lay='+lay,{nogl:true,reduced:!!process.env.RED,dir:process.env.RTL?'rtl':'ltr'})
  rep(lay+' three fast',await samp(p,ids,async()=>{await go(p,{a:false});await wait(80);await go(p,{b:false});await wait(80);await go(p,{c:false})},700),ids)
  rep(lay+' open three at once',await samp(p,ids,()=>go(p,{a:true,b:true,c:true}),700),ids)
  rep(lay+' one opens while one folds, then turned back',await samp(p,ids,async()=>{await go(p,{a:false});await wait(100);await go(p,{a:true,b:false});await wait(100);await go(p,{b:true})},700),ids)
  rep(lay+' last ones go',await samp(p,ids,()=>go(p,{d:false}),600),ids)
  await p.context().close()
 }
}
