process.env.BARS='1'
module.exports=async({open,ok})=>{
 const D=[['glass-dialog-basic',0],['glass-dialog-alert',0],['glass-dialog-stack',0],['glass-dialog-inline',0],['glass-sheet-basic',0],['glass-sheet-sides',0],['glass-image-cropper-dialog','Crop'],['glass-command-dialog',0],['glass-popover-basic',0],['glass-popconfirm-basic',0],['glass-tour-basic',0],['glass-lightbox-basic',0]]
 for(const [w,h] of (process.env.S||'640x340').split(',').map(s=>s.split('x').map(Number)))for(const [d,n] of D){const p=await open(d,{theme:'dark',nogl:true,width:w,height:h});p.setDefaultTimeout(4000)
  const bs=p.locator('[data-stage] button');const b=n?p.getByRole('button',{name:n}).first():bs.first()
  try{await b.scrollIntoViewIfNeeded();await b.click()}catch(e){console.log(d,'cannot')}
  await p.waitForTimeout(1000);await p.screenshot({path:`g-${w}-${d.slice(6)}.png`})
  console.log(w+'x'+h,d,await p.evaluate(()=>[...document.querySelectorAll('[role=dialog],[role=alertdialog]')].filter(e=>e.getBoundingClientRect().width).map(e=>{const b=e.getBoundingClientRect();let t=1e9,bt=-1e9;for(const q of e.querySelectorAll('button,h2,p,input')){const c=q.getBoundingClientRect();if(c.width&&!q.closest('.sr-only')){t=Math.min(t,c.top);bt=Math.max(bt,c.bottom)}}return 'pane '+[b.x,b.y,b.right,b.bottom].map(Math.round)+' content '+Math.round(t)+'..'+Math.round(bt)}).join('|')))
  await p.context().close()}}
