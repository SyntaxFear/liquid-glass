// is the focus seen? pixels that differ between focused and not, caret hidden. MODE=plain|forced|light
const fs=require('fs'),H=require('./h.cjs'),D=H.D,zlib=require('zlib'),M=process.env.MODE||'plain'
const O={plain:{theme:'dark',reduced:true},light:{reduced:true},forced:{theme:'dark',reduced:true,forcedColors:'active'}}[M]
module.exports=async({open,browser})=>{const t0=Date.now();const cmp=await (await browser.newContext()).newPage()
const diff=(a,b)=>cmp.evaluate(async([a,b])=>{const px=async(s)=>{const i=new Image();i.src='data:image/png;base64,'+s;await i.decode();const c=new OffscreenCanvas(i.width,i.height).getContext('2d');c.drawImage(i,0,0);return c.getImageData(0,0,i.width,i.height).data};const x=await px(a),y=await px(b);let n=0,m=0;for(let i=0;i<x.length;i+=4){const d=Math.max(Math.abs(x[i]-y[i]),Math.abs(x[i+1]-y[i+1]),Math.abs(x[i+2]-y[i+2]));if(d>24)n++;if(d>m)m=d}return[n,m]},[a.toString('base64'),b.toString('base64')])
for(const id of H.ids){const f=`${D}/foc/${M}-${id}.txt`;if(fs.existsSync(f))continue;if(Date.now()-t0>70000){console.log('MORE');break}
const L=[];let p;try{p=await H.withRec(open,browser,id,O);await p.evaluate(()=>{window.__seen=new Set()})
let kinds={}
for(let i=0;i<26;i++){await p.keyboard.press('Tab');await p.waitForTimeout(120)
 const r=await p.evaluate(()=>{const e=document.activeElement;if(!e||e===document.body||__seen.has(e))return null;__seen.add(e);const b=e.getBoundingClientRect();return{n:__name(e),b:[b.x,b.y,b.width,b.height],k:e.tagName+(e.dataset.slot||'')+Math.round(b.height)+(typeof e.className==='string'?e.className.length:'')}})
 if(!r)break;kinds[r.k]=(kinds[r.k]||0)+1;if(kinds[r.k]>2)continue
 const pad=26,x=Math.max(0,r.b[0]-pad),y=Math.max(0,r.b[1]-pad),clip={x,y,width:Math.min(900-x,r.b[2]+2*pad),height:Math.min(900-y,r.b[3]+2*pad)};if(clip.width<4||clip.height<4){L.push('OFF '+r.n);continue}
 await p.waitForTimeout(120);const a=await p.screenshot({clip});await p.evaluate(()=>{window.__e=document.activeElement;__e.blur()});await p.waitForTimeout(220);const b=await p.screenshot({clip});await p.evaluate(()=>__e.focus({preventScroll:true}))
 const [n,m]=await diff(a,b);L.push(`${n<60||m<50?'UNSEEN ':'ok '}${n} ${m} ${r.n}`);if(n<60||m<50)fs.writeFileSync(`${D}/foc/${M}-${id}-${i}.png`,a)}
}catch(e){L.push('ERR '+e.message.slice(0,150))}
fs.writeFileSync(f,L.join('\n'));await p?.context().close()}}
