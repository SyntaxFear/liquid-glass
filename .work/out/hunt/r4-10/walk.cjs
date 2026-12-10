// node walk.cjs <mode> <fromPage>: every demo of every page at rest (-0) and with its main thing used (-1)
const S=require('./site.cjs'),fs=require('fs');const [,,mode,from=0,only]=process.argv
const o={dark:{},light:{theme:'light',nogl:true},phone:{phone:true,nogl:true},phonegl:{phone:true},tr:{locale:'tr-TR',nogl:true},trphone:{phone:true,locale:'tr-TR',nogl:true}}[mode];const gl=!o.nogl,ph=!!o.phone
S.run(async({ctx,url})=>{const c=await ctx({...o});const pre=mode.startsWith('tr')?'/tr':'';fs.mkdirSync('w/'+mode,{recursive:true})
const list=S.slugs.filter(s=>!['ai','components','installation','layout'].includes(s)&&(!only||only.split(',').includes(s)));let i=+from;const t0=Date.now()
const one=async(slug,pi)=>{const p=await c.newPage();p.setDefaultTimeout(15000);let id='';const say=(...a)=>console.log(slug,id,...a);p.on('pageerror',e=>say('PAGEERR '+e.message.slice(0,250)));p.on('console',m=>/error|warning/.test(m.type())&&!/ERR_FAILED|GPU stall|WebGL/i.test(m.text())&&say(m.type(),m.text().slice(0,250)))
await p.goto(url+pre+'/docs/'+slug,{waitUntil:'load'});await p.waitForTimeout(gl?700:400);const n=await p.locator('main .bg-stage').count()
for(let k=0;k<n;k++){const st=p.locator('main .bg-stage').nth(k);id=await st.evaluate(e=>e.closest('.rounded-2xl')?.querySelector('span.font-mono')?.textContent.replace('.tsx','')??'playground');const f=`w/${mode}/${String(pi).padStart(3,0)}-${k}-${id}`
if(fs.existsSync(f+'-1.jpg'))continue
try{await st.evaluate(e=>{const r=e.getBoundingClientRect();scrollBy({top:r.top-Math.max(75,(innerHeight-r.height)/2),behavior:'instant'})});await p.waitForTimeout(gl?1500:600)
const v=p.viewportSize(),b=await st.boundingBox();const pad=ph?0:16;const y0=ph?Math.max(56,b.y-90):Math.max(60,b.y-60);const clip={x:Math.max(0,b.x-pad),y:y0,width:Math.min(v.width,b.width+2*pad),height:Math.min(v.height,b.y+b.height+110)-y0}
const snap=k=>p.screenshot({path:`${f}-${k}.jpg`,type:'jpeg',quality:86,clip,timeout:20000});await snap(0)
const h=await st.evaluateHandle(e=>{const vis=x=>{const r=x.getBoundingClientRect();return r.width>8&&r.height>8&&r.top>60&&r.bottom<innerHeight&&getComputedStyle(x).visibility!=='hidden'&&!x.disabled&&x.getAttribute('aria-disabled')!=='true'&&!x.closest('[inert],[aria-hidden=true]')};for(const s of ['[aria-haspopup]:not([aria-haspopup=false])','[role=combobox]','[aria-expanded=false]','input:not([type=radio]):not([type=checkbox]):not([type=range]):not([type=file]),textarea,[contenteditable=true]','[role=switch],[role=checkbox],[role=radio],[role=tab]','button','[role=slider],input[type=range]','a','li,tr,[role=option]']){const f=[...e.querySelectorAll(s)].filter(vis);if(f.length)return f[Math.min(f.length-1,s.startsWith('[role=switch')?1:0)]}return null})
const el=h.asElement();let what='nothing';if(el){what=await el.evaluate(e=>e.tagName+' '+(e.getAttribute('role')??'')+' '+(e.getAttribute('aria-label')??e.textContent).slice(0,24));const q=await el.boundingBox();const x=q.x+q.width/2,y=q.y+q.height/2
if(ph)await p.touchscreen.tap(x,y);else{await p.mouse.move(x-20,y+4);await p.mouse.move(x,y,{steps:3});await p.waitForTimeout(80);await p.mouse.down();await p.waitForTimeout(70);await p.mouse.up()}
await p.waitForTimeout(gl?1300:650);const typ=await p.evaluate(()=>{const a=document.activeElement;return a?.isContentEditable||/^(INPUT|TEXTAREA)$/.test(a?.tagName)&&!/radio|checkbox|range/.test(a.type)});if(typ){await p.keyboard.type(/phone|otp|number|date|time|money|range/.test(id)?'5':'a');await p.waitForTimeout(gl?700:400)}}
else await p.waitForTimeout(500)
// checks
const r=await p.evaluate(()=>{const W=document.documentElement.clientWidth,out=[];if(document.documentElement.scrollWidth>W)out.push('PAGE WIDER '+document.documentElement.scrollWidth);for(const e of document.querySelectorAll('body *')){if(e.closest('pre')&&!e.closest('.bg-stage'))continue;const s=getComputedStyle(e);if(s.display==='inline'||!e.clientWidth)continue;const bw=e.offsetWidth-e.clientWidth-parseFloat(s.borderLeftWidth)-parseFloat(s.borderRightWidth),bh=e.offsetHeight-e.clientHeight-parseFloat(s.borderTopWidth)-parseFloat(s.borderBottomWidth);if((bw>2&&/auto|scroll/.test(s.overflowY))||(bh>2&&/auto|scroll/.test(s.overflowX)))out.push('BAR '+e.tagName+'.'+String(e.className).slice(0,60))}return [...new Set(out)].slice(0,4)})
if(r.length)say(r.join(' || '))
await snap(1);say('ok',what);for(let i=0;i<2;i++){await p.keyboard.press('Escape');await p.waitForTimeout(gl?250:200)}if(!ph)await p.mouse.move(3,400)
if(await p.evaluate(()=>location.pathname.split('/').pop())!==slug){say('LEFT PAGE');await p.goto(url+pre+'/docs/'+slug);await p.waitForTimeout(500)}}catch(e){say('ERR',e.message.slice(0,160))}
if(Date.now()-t0>85000&&k<n-1){await p.close();return false}}
await p.close();return true}
if(gl){for(;i<list.length&&Date.now()-t0<75000;){if(await one(list[i],i).catch(e=>console.log(list[i],e.message.slice(0,200))||true))i++}}
else{const N=3;let next=i;await Promise.all(Array(N).fill(0).map(async()=>{for(let j;Date.now()-t0<70000&&(j=next++)<list.length;){while(!await one(list[j],j).catch(e=>console.log(list[j],e.message.slice(0,200))||true));}}));i=next>list.length?999:next-0}
console.log('next',i,list.length)})
