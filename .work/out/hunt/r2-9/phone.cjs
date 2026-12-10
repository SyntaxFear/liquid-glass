module.exports=async({open})=>{ const t0=Date.now(),all=require('fs').readFileSync(__dirname+'/../../../ids.txt','utf8').split(/\s+/).filter(Boolean); const [a,b]=process.env.R.split('-').map(Number)
 for(let i=a;i<b;i+=10){ if(Date.now()-t0>92000){console.log('TIME',i);break} const ids=all.slice(i,i+10); const p=await open(ids.join(','),{theme:'dark',phone:true,deviceScaleFactor:2}); await p.waitForTimeout(500)
  // walk the page so that every glass is drawn
  const H=await p.evaluate(()=>document.documentElement.scrollHeight); for(let y=0;y<H;y+=700){await p.evaluate(y=>scrollTo(0,y),y);await p.waitForTimeout(250)}
  console.log(i,await p.evaluate(()=>{const w=document.documentElement.scrollWidth,o=[...document.querySelectorAll('[data-stage]')].filter(s=>s.scrollWidth>s.clientWidth+1).map(s=>s.dataset.stage+' '+s.scrollWidth+'/'+s.clientWidth);return w+' of '+innerWidth+' '+o.join(', ')})); await p.context().close() } }
