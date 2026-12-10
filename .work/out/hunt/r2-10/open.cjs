// node open.cjs <mode> <from> <to>: every opener of every demo pressed, with its demo low / under the header; wheel over each demo
const S=require('./site.cjs'),fs=require('fs');const [,,mode,from=0,to=999]=process.argv
const o={dark:{},phone:{phone:true},tr:{locale:'tr-TR'}}[mode]
S.run(async({ctx,url})=>{const c=await ctx({...o,nogl:true});fs.mkdirSync('open-'+mode,{recursive:true});const list=S.slugs.filter(s=>!['ai','components','installation','layout'].includes(s)).slice(+from,+to);const n0=list.length;const t0=Date.now();const pre=mode==='tr'?'/tr':''
const one=async slug=>{const p=await c.newPage();p.setDefaultTimeout(4000);const say=(...a)=>console.log(slug,...a);p.on('pageerror',e=>say('PAGEERR '+e.message.slice(0,250)));p.on('console',m=>/error|warning/.test(m.type())&&!/ERR_FAILED|WebGL/i.test(m.text())&&say(m.type(),m.text().slice(0,250)))
await p.goto(url+pre+'/docs/'+slug,{waitUntil:'load'});await p.waitForTimeout(600)
const stages=await p.$$('main .bg-stage')
for(const st of stages){const id=await st.evaluate(e=>e.closest('.rounded-2xl')?.querySelector('span.font-mono')?.textContent.replace('.tsx','')??'playground')
if(mode!=='phone'){await st.evaluate(e=>{const r=e.getBoundingClientRect();scrollBy({top:r.top-Math.max(70,(innerHeight-r.height)/2),behavior:'instant'})});await p.waitForTimeout(150)
const b=await st.boundingBox();const H=await p.evaluate(()=>[scrollY,document.documentElement.scrollHeight]);
await p.mouse.move(b.x+b.width/2,Math.min(860,b.y+b.height/2));for(let i=0;i<4;i++){await p.mouse.wheel(0,120);await p.waitForTimeout(40)}await p.waitForTimeout(250);const y=await p.evaluate(()=>scrollY);if(y-H[0]<100&&H[0]<H[1]-1100){const w=await p.evaluate(([x,y])=>{let e=document.elementFromPoint(x,y);const r=[];while(e&&e.tagName!=='MAIN'){const s=getComputedStyle(e);if(/auto|scroll/.test(s.overflowY+s.overflowX))r.push(`${e.scrollHeight}/${e.clientHeight} ${s.overscrollBehaviorY} ${String(e.className).slice(0,40)}`);e=e.parentElement}return r},[b.x+b.width/2,Math.min(860,b.y+b.height/2)]);say(id,'WHEEL CAUGHT',y-H[0],JSON.stringify(w))}}
// openers
const ops=await st.$$('[aria-haspopup]:not([aria-haspopup=false]):not([aria-disabled=true]):not([disabled]), [role=combobox]:not([disabled])');let k=0
for(const op of ops.slice(0,4)){if(!await op.isVisible())continue;k++
for(const at of k===1?['top','bottom']:['top']){
await op.evaluate((e,at)=>{const r=e.getBoundingClientRect();scrollBy({top:at==='top'?r.top-90:r.bottom-innerHeight+40,behavior:'instant'})},at);await p.waitForTimeout(120)
try{await op.click({timeout:2500});}catch(e){say(id,k,at,'NOCLICK '+e.message.split('\n').slice(0,6).join('|').slice(0,260));continue}
await p.waitForTimeout(650)
const r=await p.evaluate(()=>{const W=document.documentElement.clientWidth,H=innerHeight;const out=[];for(const e of document.querySelectorAll('[role=menu],[role=listbox],[role=dialog],[role=alertdialog],[data-glass-popup]')){const s=getComputedStyle(e);const r=e.getBoundingClientRect();if(r.width<4||r.height<4||s.visibility==='hidden'||s.opacity==='0')continue;if(e.closest('main .bg-stage')&&!e.closest('[popover],[data-glass-popup]')&&!e.closest('[data-side]'))continue;const f=[];if(r.left<0||r.right>W||r.top<0||r.bottom>H)f.push('OFFSCREEN');
for(const [x,y] of [[r.left+r.width/2,r.top+6],[r.left+r.width/2,r.bottom-6],[r.left+8,r.top+r.height/2],[r.right-8,r.top+r.height/2]]){const h=document.elementFromPoint(x,y);if(h&&!e.contains(h)&&!h.contains(e)&&!h.closest('[data-side],[role=dialog]')&&x>0&&y>0&&x<W&&y<H)f.push('COVERED by '+h.tagName+'.'+String(h.className).slice(0,50)+(h.closest('header')?' HEADER':''))}
if(f.length)out.push(e.getAttribute('role')+' '+[r.left,r.top,r.right,r.bottom].map(Math.round)+' '+[...new Set(f)].join(' ; '))}
for(const e of document.querySelectorAll('[role=menu] *,[role=listbox],[role=listbox] *,[role=dialog] *')){const s=getComputedStyle(e);const b=e.offsetWidth-e.clientWidth-parseFloat(s.borderLeftWidth)-parseFloat(s.borderRightWidth);if(b>4&&/auto|scroll/.test(s.overflowY)&&s.display!=='inline')out.push('GREY BAR '+String(e.className).slice(0,60))}
const any=document.querySelector('[data-open][role],[role=menu],[role=listbox],[role=dialog],[data-popup-open],[aria-expanded=true]');if(!any)out.push('nothing opened');if(document.documentElement.scrollWidth>W)out.push('PAGE WIDER');return out}).catch(e=>[e.message])
if(r.length){say(id,k,at,r.join(' || '));await p.screenshot({path:`open-${mode}/${id}-${k}-${at}.png`}).catch(()=>{})}
for(let i=0;i<2;i++){await p.keyboard.press('Escape');await p.waitForTimeout(220)}
if(mode==='phone'||await p.$('[role=dialog][data-open]')){await p.keyboard.press('Escape');await p.waitForTimeout(250)}
}}}
await p.close()}
await Promise.all([0,1,2].map(async()=>{for(let s;Date.now()-t0<85000&&(s=list.shift());)await one(s).catch(e=>console.log(s,'ERR',e.message.slice(0,200)))}));console.log('left from',+from+n0-list.length)})
