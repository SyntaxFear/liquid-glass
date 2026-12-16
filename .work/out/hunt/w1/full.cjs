// Modal dims to the last pixel, page still. env: THEME DIR NOBARS GL
if(!process.env.NOBARS)process.env.BARS='1'
const fs=require('fs')
module.exports=async({open,ok})=>{const theme=process.env.THEME||'light',dir=process.env.DIR||'ltr'
const D=[['glass-dialog-basic'],['glass-dialog-alert'],['glass-sheet-basic'],['glass-sheet-sides'],['left'],['top'],['glass-command-dialog'],['glass-lightbox-basic'],['glass-lightbox-basic','GL']]
const one=async([d0,gl])=>{const side=['left','top'].includes(d0)?d0:null,d=side?'glass-sheet-basic':d0;const n=[d0,gl||'',theme,dir,process.env.NOBARS||''].join('-');let p;try{p=await open(d,{nogl:!gl,theme,dir,width:700,height:600,phone:process.env.PHONE==='1'});p.setDefaultTimeout(40000)
await p.addStyleTag({content:'body{min-height:2000px}.t{position:fixed;height:20px;background:#0a7;z-index:5;pointer-events:none}'})
await p.evaluate(()=>{const A=[['a','left:0;right:0;top:0'],['b','right:8px;top:40px;width:30px'],['c','left:50%;translate:-50%;top:70px;width:40px'],['d','inset-inline:0;margin:0 auto;width:60px;top:100px'],['e','left:0;width:100%;top:130px'],['f','position:absolute;right:0;top:160px;width:20px'],['g','left:12px;bottom:4px;width:30px']];const r=document.createElement('div');r.id='tt';for(const[i,c]of A){const e=document.createElement('div');e.className='t';e.id='t'+i;e.style.cssText=c;if(i=='a'){const k=document.createElement('div');k.className='t';k.style.cssText='position:absolute;right:5px;width:10px;background:#c00';e.append(k)}r.append(e)}document.body.append(r)})
await p.evaluate(()=>{window.L=[];let last='';const t0=performance.now();const q=['[data-stage]','[data-stage] button','#ta','#ta div','#tb','#tc','#td','#te','#tf','#tg'];const f=()=>{const h=document.documentElement;const r=e=>{if(!e)return '-';const b=e.getBoundingClientRect();return (b.left).toFixed(2)+':'+(b.width).toFixed(2)};const s=q.map(x=>r(document.querySelector(x))).join(' ')+' sx'+scrollX;const back=[...document.querySelectorAll('[data-slot$=backdrop],[data-glass-lightbox]>div[data-glass-skip]')].map(r).join();const pic=document.querySelector('[data-glass-lightbox] img');const pr=pic&&pic.getBoundingClientRect();window.L.push({t:Math.round(performance.now()-t0),s,back,lock:h.hasAttribute('data-glass-gutter'),pic:pr?[pr.left+pr.width/2,pr.width].map(x=>+x.toFixed(1)):null});requestAnimationFrame(f)};f()})
if(side)await p.evaluate(()=>0)
const btn=p.locator('[data-stage] button').first();
await btn.click();await p.waitForTimeout(1300)
const full=async tag=>{const b=await p.screenshot({path:`f-${n}-${tag}.png`});return b}
const shot=await full('open')
const pix=await p.evaluate(async s=>{const i=new Image;i.src='data:image/png;base64,'+s;await i.decode();const c=document.createElement('canvas');c.width=i.width;c.height=i.height;const x=c.getContext('2d');x.drawImage(i,0,0);const W=i.width,g=Y=>[W-1,W-8,W-14,W-17,W-24].map(X=>[...x.getImageData(X,Y,1,1).data].slice(0,3).join('.'));return [30,300,i.height-6].map(g)},shot.toString('base64'))
const st=await p.evaluate(()=>({modal:!!document.querySelector('[aria-modal=true]'),vw:innerWidth,back:L.at(-1).back,lock:L.at(-1).lock,html:document.documentElement.getAttribute('style')}))
await p.keyboard.press('Escape');await p.waitForTimeout(900);const L=await p.evaluate(()=>window.L)
const S=[...new Set(L.map(x=>x.s))]
ok(n+' page still in all '+L.length+' frames',S.length===1,S.length>1?S.join('\n'):'')
const flat=pix.every(r=>+r[0].split('.')[0]<200)&&st.back.endsWith(':700.00')
ok(n+' strip even',flat,JSON.stringify(pix)+' back '+st.back+JSON.stringify(st))
const left=await p.evaluate(()=>[document.documentElement.outerHTML.slice(0,200),[...document.querySelectorAll('.t')].map(e=>e.getAttribute('style')).join('|')]);if(d0==='glass-dialog-basic')console.log(left.join('\n'))
if(gl){console.log('flight',JSON.stringify(L.filter(x=>x.pic).map(x=>[x.t,...x.pic,x.lock?1:0]).filter((x,i,a)=>!i||x+''!==a[i-1]+'')).slice(0,1600))}
}catch(e){ok(n,false,e.message.slice(0,300))}await p?.context().close()}
const q=(process.env.ONLY?D.filter(x=>x.join('-').includes(process.env.ONLY)):D).filter(x=>!['left','top'].includes(x[0]));const w=async()=>{while(q.length)await one(q.shift())};await Promise.all([w(),w(),w()])}
