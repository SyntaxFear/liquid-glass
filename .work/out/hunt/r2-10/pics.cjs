// node pics.cjs <mode> <from> <to>
const S=require('./site.cjs'),fs=require('fs');const [,,mode,from=0,to=999]=process.argv
const o={dark:{},phone:{phone:true},light:{theme:'light'},tr:{locale:'tr-TR'},trphone:{phone:true,locale:'tr-TR'}}[mode]
S.run(async({ctx,url,montage})=>{const c=await ctx({...o,nogl:!process.env.GL});const pre=mode.startsWith('tr')?'/tr':'';fs.mkdirSync('pics/'+mode,{recursive:true});const files=[]
const list=S.slugs.filter(s=>!['ai','components','installation','layout'].includes(s)).slice(+from,+to);const t0=Date.now()
const one=async slug=>{const p=await c.newPage();p.on('pageerror',e=>console.log(slug,'PAGEERR '+e.message.slice(0,250)));p.on('console',m=>m.type()==='error'&&!/ERR_FAILED/.test(m.text())&&console.log(slug,m.text().slice(0,250)))
await p.goto(url+pre+'/docs/'+slug,{waitUntil:'load'});await p.waitForTimeout(900);const st=p.locator('main .bg-stage');const n=await st.count()
for(let i=0;i<n;i++){const s=st.nth(i);await s.evaluate(e=>{const r=e.getBoundingClientRect();scrollBy({top:r.top-Math.max(70,(innerHeight-r.height)/2+30),behavior:'instant'})});await p.waitForTimeout(process.env.GL?1800:450);const id=await s.evaluate(e=>e.closest('.rounded-2xl')?.querySelector('span.font-mono')?.textContent.replace('.tsx','')??'x');const f=`pics/${mode}/${id}.png`;const b=await s.boundingBox();const v=p.viewportSize();const y=Math.max(0,b.y);if(await p.screenshot({path:f,timeout:25000,clip:{x:Math.max(0,b.x-8),y,width:Math.min(v.width,b.width+16),height:Math.min(v.height-y,b.height)}}).catch(e=>console.log(slug,id,e.message.slice(0,80))))files.push([list0.indexOf(slug)*100+i,id,f])}
await p.close()}
const list0=[...list];const N=process.env.GL?1:3
await Promise.all(Array(N).fill(0).map(async()=>{for(let s;Date.now()-t0<78000&&(s=list.shift());)await one(s).catch(e=>console.log(s,e.message.slice(0,150)))}))
files.sort((a,b)=>a[0]-b[0]);const w=mode.includes('phone')?6:4,per=mode.includes('phone')?18:16;for(let i=0;i<files.length;i+=per)await montage(`sheet-${mode}-${from}-${i/per}.png`,w,mode.includes('phone')?300:480,files.slice(i,i+per).map(f=>[f[1],f[2]]))
console.log('left from',+from+list0.length-list.length,files.length)})
