// const {run}=require('./h.cjs'); run(async({open})=>{ const h=await open('demo',{phone,theme,gl,...}) })  SITE=main
const lib=require('/home/user/liquid-glass/.work/tools/lib.cjs'),path=require('path'),fs=require('fs')
const wait=(ms)=>new Promise(r=>setTimeout(r,ms))
const real=console.log;let buf=null;const stats={n:0}
console.log=(...a)=>{const t=a.map(x=>typeof x==='string'?x:JSON.stringify(x)).join(' ').slice(0,430);if(buf)buf.push(t);else real(t)}
exports.trace=(f)=>f
exports.wait=wait;exports.D=__dirname
const STATE=()=>{const out=[];const vis=e=>e.checkVisibility({opacityProperty:true,visibilityProperty:true})
 const ACT='button,a[href],input:not([type=hidden]),select,textarea,summary,[role=option],[role=menuitem],[role=menuitemradio],[role=menuitemcheckbox],[role=slider],[role=radio],[role=checkbox],[role=switch],[role=tab],[role=treeitem],[role=spinbutton],[role=gridcell],[role=dialog],[role=alertdialog],[role=menu],[role=listbox],[role=status],[role=alert],[role=progressbar],[contenteditable=true]'
 const nm=e=>(e.getAttribute('aria-label')||(e.getAttribute('aria-labelledby')||'').split(' ').map(i=>document.getElementById(i)?.textContent??'').join(' ').trim()||(e.labels&&[...e.labels].map(l=>l.textContent).join(' '))||e.textContent||'').trim().replace(/\s+/g,' ').slice(0,60)
 for(const e of document.querySelectorAll(ACT)){if(!vis(e)||e.closest('[aria-hidden=true]'))continue
  const a=[];for(const k of ['aria-checked','aria-selected','aria-pressed','aria-expanded','aria-disabled','aria-invalid','aria-valuenow','aria-valuetext','aria-current','aria-busy','data-selected'])if(e.hasAttribute(k))a.push(k.replace('aria-','')+'='+e.getAttribute(k))
  if('value' in e&&e.tagName!=='BUTTON'&&e.tagName!=='LI')a.push('v='+JSON.stringify(String(e.value).slice(0,60)));if(e.checked)a.push('CHECKED');if(e.disabled)a.push('DISABLED');if(e===document.activeElement)a.push('*FOCUS*')
  out.push((e.getAttribute('role')||e.tagName.toLowerCase())+' "'+nm(e)+'" '+a.join(' '))}
 const words=document.body.innerText.replace(/\s*\n\s*/g,' | ')
 const f=document.activeElement
 return{out,words,focus:f===document.body?'BODY':(f.getAttribute('role')||f.tagName.toLowerCase())+' "'+nm(f)+'"'}}
exports.run=async(fn)=>{const s=await lib.serve(path.join(__dirname,'site-'+(process.env.SITE||'main'))),b=await lib.launch()
 const open=async(d,{phone,theme=phone?'light':'dark',gl,width=900,height=760,dir='ltr',reduced,quiet,...o}={})=>{
  const c=await b.newContext({viewport:phone?{width:390,height:844}:{width,height},...(phone?{hasTouch:true,isMobile:true,deviceScaleFactor:gl?2:1}:{}),colorScheme:theme,reducedMotion:reduced?'reduce':'no-preference',...o})
  if(!gl)await c.addInitScript(()=>{const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){return/webgl/.test(t)?null:g.call(this,t,...a)}})
  const p=await c.newPage();p.setDefaultTimeout(gl?15000:4000)
  p.on('pageerror',e=>console.log(`!!! PAGE ERROR (${d})`,e.message.slice(0,300)))
  p.on('console',m=>['error','warning'].includes(m.type())&&!/404|favicon|GPU stall|GL Driver|renderer unavail|ERR_FAILED/.test(m.text())&&console.log(`!!! CONSOLE (${d})`,m.text().slice(0,400)))
  await p.goto(`${s.url}index.html?d=${d}&theme=${theme}&dir=${dir}`);await p.waitForSelector('[data-stage] > *',{state:'attached',timeout:30000});await wait(gl?1500:500)
  const cdp=await c.newCDPSession(p),T=(type,pts)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:pts})
  const h={p,c,wait,d,T,cdp,last:null}
  h.state=()=>p.evaluate(STATE)
  /** prints what is new since the last look */
  h.look=async(n='')=>{const now=await h.state(),l=h.last;h.last=now;console.log(`--- ${d} ${n} [focus ${now.focus}]`);if(!l){now.out.forEach(x=>console.log('   ',x));console.log('    WORDS',now.words.slice(0,900));return}
   const m=new Map();l.out.forEach(x=>m.set(x,(m.get(x)||0)+1));const plus=now.out.filter(x=>{const k=m.get(x)||0;if(k){m.set(x,k-1);return false}return true});const minus=[...m].filter(([,k])=>k>0).map(([x])=>x)
   minus.slice(0,14).forEach(x=>console.log('    -',x));plus.slice(0,22).forEach(x=>console.log('    +',x));if(l.words!==now.words){const a=l.words.split(' | '),b=now.words.split(' | ');const A=new Set(a),B=new Set(b);console.log('    words -',a.filter(x=>!B.has(x)).join(' | ').slice(0,400),'  +',b.filter(x=>!A.has(x)).join(' | ').slice(0,500))}}
  h.mid=async(l)=>{if(typeof l==='string')l=p.locator(l).first();if(!l.boundingBox)return l;await l.scrollIntoViewIfNeeded().catch(()=>{});const b=await l.boundingBox();if(!b)throw Error('no box '+l);return{x:b.x+b.width/2,y:b.y+b.height/2,b}}
  h.tap=async(l,ms=50)=>{const q=await h.mid(l);await T('touchStart',[{x:q.x,y:q.y}]);await wait(ms);await T('touchEnd',[])}
  h.press=async(l,ms=450)=>{if(phone)await h.tap(l);else{const q=await h.mid(l);await p.mouse.move(q.x,q.y,{steps:4});await p.mouse.down();await wait(40);await p.mouse.up()}await wait(ms)}
  h.drag=async(l,dx,dy,{steps=10,hold=0,dt=16,end=true}={})=>{const q=await h.mid(l);if(phone){await T('touchStart',[{x:q.x,y:q.y}]);await wait(hold);for(let i=1;i<=steps;i++){await T('touchMove',[{x:q.x+dx*i/steps,y:q.y+dy*i/steps}]);await wait(dt)}if(end)await T('touchEnd',[])}else{await p.mouse.move(q.x,q.y);await p.mouse.down();await wait(hold);for(let i=1;i<=steps;i++){await p.mouse.move(q.x+dx*i/steps,q.y+dy*i/steps);await wait(dt)}if(end)await p.mouse.up()}await wait(400)}
  h.keys=async(...k)=>{for(const x of k){if(x.length>1&&x[0]==='=')await p.keyboard.type(x.slice(1),{delay:25});else await p.keyboard.press(x);await wait(180)}}
  h.b=(n,exact=true)=>p.getByRole('button',{name:n,exact}).first()
  h.r=(r,n,exact=true)=>p.getByRole(r,n?{name:n,exact}:{}).first()
  h.theme=async()=>{await p.evaluate(()=>{const e=document.documentElement;e.dataset.theme=e.dataset.theme==='dark'?'light':'dark'});await wait(400)}
  h.shot=(n)=>p.screenshot({path:`${__dirname}/${n}.png`})
  h.ok=(n,v,x='')=>{stats.n++;if(!v)console.log('FAIL',n,typeof x==='string'?x:JSON.stringify(x))}
  h.eq=(n,a,b)=>h.ok(n,JSON.stringify(a)===JSON.stringify(b),`got ${JSON.stringify(a)} want ${JSON.stringify(b)}`)
  h.txt=()=>p.evaluate(()=>document.body.innerText.replace(/\s*\n\s*/g,' | '))
  h.has=async(n,w)=>{const t=await h.txt();h.ok(n,w instanceof RegExp?w.test(t):t.includes(w),`want ${w} in: ${t.slice(0,300)}`)}
  h.not=async(n,w)=>{const t=await h.txt();h.ok(n,!(w instanceof RegExp?w.test(t):t.includes(w)),`unwanted ${w}`)}
  h.at=async(r,n)=>{const e=n instanceof RegExp||n?p.getByRole(r,{name:n,exact:!(n instanceof RegExp)}):p.getByRole(r);return e.count()}
  h.a=(l,k)=>(typeof l==='string'?p.locator(l).first():l).getAttribute(k)
  h.focus=async(n,w)=>{const f=(await h.state()).focus;h.ok('focus '+n,w instanceof RegExp?w.test(f):f.includes(w),`is ${f}, want ${w}`)}
  h.over=()=>p.evaluate(()=>document.documentElement.scrollWidth-innerWidth)
  h.close=()=>c.close();return h}
 const T0=Date.now();const only=process.env.ONLY
 const each=async(d,o,f)=>{if(only&&!only.split(',').some(x=>d.includes(x)))return;const list=Array.isArray(o)?o:[o];let first=null;for(const q of list){let h;buf=[];try{h=await open(d,q);await f(h,q)}catch(e){console.log(`!!! FAILED (${d})`,e.message.split('\n').slice(0,3).join(' ').slice(0,300))}await h?.close();const b=buf;buf=null;const nm=(q.phone?'PHONE':'DESK')+(q.dir||'');if(!process.env.LONG){if(b.length){real('== '+d+' '+nm);b.slice(0,40).forEach(x=>real('  '+x))}}else if(!first){real('===== '+d+' '+nm);b.forEach(x=>real(x));first=b}else{const A=new Map();first.forEach(x=>A.set(x,(A.get(x)||0)+1));const plus=b.filter(x=>{const k=A.get(x)||0;if(k){A.set(x,k-1);return false}return true}),minus=[...A].filter(([,k])=>k>0).map(([x])=>x);real('===== '+d+' '+nm+(plus.length+minus.length?' DIFFERS':' same'));minus.slice(0,25).forEach(x=>real('   desk only: '+x));plus.slice(0,25).forEach(x=>real('   here only: '+x))}}}
 try{await fn({open,each,wait,browser:b})}catch(e){console.log('!!! STOP',e.message.slice(0,400))}
 await b.close();s.close();console.log('checks',stats.n,'took',Math.round((Date.now()-T0)/1000)+'s')}
