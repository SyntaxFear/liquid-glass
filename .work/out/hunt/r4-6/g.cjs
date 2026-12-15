process.env.BARS='1'
const D=__dirname+'/',fs=require('fs')
module.exports=async({open})=>{
 for(const s of (process.env.S||'img,av,tools,copy,text').split(',')) for(const ph of (process.env.PH||'0,1').split(',')){
  const p=await open('c-media',{theme:process.env.TH||'dark',nogl:!process.env.GL,height:1200,query:'s='+s,...(ph==='1'?{phone:true}:{}),});
  await p.context().route(/m\.(webm|wav)$/,r=>r.fulfill({body:fs.readFileSync(D+(r.request().url().endsWith('webm')?'m.webm':'m.wav')),contentType:r.request().url().endsWith('webm')?'video/webm':'audio/wav',headers:{'accept-ranges':'bytes'}}));if(s==='av'){await p.reload();await p.waitForTimeout(1500)}
  await p.waitForTimeout(500);await p.screenshot({path:D+`g-${s}-${ph}.png`,fullPage:true})
  console.log(s,ph,await p.evaluate(()=>'page wider '+(document.documentElement.scrollWidth-innerWidth)+' '+[...document.querySelectorAll('[data-k]')].map(k=>{const w=k.getBoundingClientRect();const over=[...k.querySelectorAll('*')].filter(e=>{const r=e.getBoundingClientRect();return r.width>1&&e.tagName!=='CANVAS'&&r.right>w.right+3&&!e.closest('svg')&&getComputedStyle(e).position!=='absolute'}).length;return k.dataset.k+':'+Math.round(w.width)+'x'+Math.round(w.height)+(over?'(over '+over+')':'')}).join(' ')));await p.context().close()}
}
