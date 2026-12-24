const fs=require('fs')
module.exports=async({open})=>{const out={}
 const D=['glass-dialog-basic','glass-dialog-alert','glass-dialog-stack','glass-dialog-inline','glass-sheet-basic','glass-sheet-sides','glass-popover-basic','glass-popconfirm-basic','glass-popconfirm-rows','glass-select-basic','glass-select-search','glass-toast-basic','glass-toast-types','glass-floating-window-basic','glass-tooltip-basic','glass-image-cropper-dialog']
 for(const phone of [false,true])for(const d of D){const p=await open(d,{theme:'dark',nogl:true,width:1000,height:800,phone});p.setDefaultTimeout(5000)
  const b=p.locator('[data-stage] button').first();try{if(/tooltip/.test(d))await b.hover();else await b.click()}catch(e){console.log(d,'cannot')}
  await p.waitForTimeout(1200)
  out[d+(phone?' phone':'')]=await p.evaluate(()=>{const r=[];for(const e of document.querySelectorAll('[popover],[role=dialog],[role=listbox],[data-slot=toast]'))for(const q of [e,...e.querySelectorAll('h2,p,button,input,[role=option],[data-slot]')]){if(q.closest('[data-glass-scroll-bar]'))continue;const c=q.getBoundingClientRect();if(!c.width)continue;const s=getComputedStyle(q);r.push([q.dataset.slot||q.nodeName,...[c.x,c.y,c.width,c.height].map(x=>+x.toFixed(2)),s.color,s.opacity,s.fontSize,s.overflowY].join(' '))}return r})
  await p.context().close()}
 fs.writeFileSync(process.env.OUT,JSON.stringify(out,null,1));console.log(Object.entries(out).map(([k,v])=>k+':'+v.length).join(' '))}
