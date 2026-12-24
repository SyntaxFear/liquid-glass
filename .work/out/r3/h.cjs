const path=require('path')
exports.S=__dirname+'/'
/** Worst and median contrast of the words of `sel` over what is really drawn under them. */
exports.contrast=async(p,loc)=>{
 const color=await loc.evaluate(e=>getComputedStyle(e).color)
 const box=await loc.evaluate(e=>{const r=document.createRange();r.selectNodeContents(e);const b=r.getBoundingClientRect();return{x:b.x,y:b.y,width:b.width,height:b.height}})
 await loc.evaluate(e=>{e.style.visibility='hidden'}); await p.waitForTimeout(150)
 const png=(await p.screenshot({clip:box})).toString('base64')
 await loc.evaluate(e=>{e.style.visibility=''})
 return p.evaluate(async({png,color})=>{
  const i=new Image();i.src='data:image/png;base64,'+png;await i.decode();const c=document.createElement('canvas');c.width=i.width;c.height=i.height;const x=c.getContext('2d');x.drawImage(i,0,0);const d=x.getImageData(0,0,c.width,c.height).data
  x.clearRect(0,0,1,1);x.fillStyle=color;x.fillRect(0,0,1,1);const w=x.getImageData(0,0,1,1).data
  const L=(r,g,b)=>{const f=v=>((v/=255)<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*f(r)+.7152*f(g)+.0722*f(b)},lw=L(w[0],w[1],w[2]),all=[]
  for(let k=0;k<d.length;k+=4){const l=L(d[k],d[k+1],d[k+2]);all.push([(Math.max(l,lw)+.05)/(Math.min(l,lw)+.05),`${d[k]},${d[k+1]},${d[k+2]}`])}
  all.sort((a,b)=>a[0]-b[0]);return {worst:+all[0][0].toFixed(2),at:all[0][1],p5:+all[all.length*.05|0][0].toFixed(2),median:+all[all.length>>1][0].toFixed(2),color}
 },{png,color})}
exports.stage=(p,f,o={})=>p.locator('main > section').first().screenshot({path:exports.S+f,...o})
