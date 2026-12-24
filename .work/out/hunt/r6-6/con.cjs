// contrast by pixel: the page with its ink, and without. THEME, GL=1, IDS, STATE=rest|open
const fs=require('fs'),{ids}=require('./run.cjs');
const {PNG}=(()=>{try{return require('pngjs')}catch{return require('/tmp/claude-0/s/327986534439/scratchpad/axe/node_modules/pngjs')}})()
const lum=(r,g,b)=>{const f=v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4};return .2126*f(r)+.7152*f(g)+.0722*f(b)}
const ratio=(a,b)=>{const x=lum(...a),y=lum(...b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)}
const S=process.env.GL?1:2
const spots=()=>{const o=[];const vis=e=>{for(let q=e,op=1;q;q=q.parentElement){const s=getComputedStyle(q);op*=+s.opacity;if(s.visibility==='hidden'||op<.05)return 0;if(q===document.body)return op}return 1}
 const off=e=>!!e.closest('[disabled],[aria-disabled=true],[data-disabled]:not([data-disabled=false]),[inert],fieldset:disabled')
 const put=(e,r,k,t)=>{if(r.width<2||r.height<2||r.right<0||r.bottom<0||r.x>innerWidth||r.y>innerHeight)return;if(e.closest('.sr-only'))return;const op=vis(e);if(!op)return;
  const cx=r.x+r.width/2,cy=r.y+r.height/2;const h=document.elementsFromPoint(cx,cy);const s=getComputedStyle(e);o.push({k,t,x:r.x,y:r.y,w:r.width,h:r.height,fs:parseFloat(s.fontSize),fw:+s.fontWeight,off:off(e),col:s.color,op:+op.toFixed(2),cls:(e.closest('[data-slot]')?.dataset.slot||'')+' '+e.tagName.toLowerCase(),hid:!!e.closest('[aria-hidden=true]')})}
 const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);for(let n;(n=w.nextNode());){if(!n.data.trim()||!n.parentElement||/SCRIPT|STYLE|NOSCRIPT/.test(n.parentElement.tagName))continue;const g=document.createRange();g.selectNodeContents(n);for(const r of [...g.getClientRects()].slice(0,2))put(n.parentElement,r,'text',n.data.trim().slice(0,40))}
 for(const e of document.querySelectorAll('input,textarea')){if(/checkbox|radio|range|file|hidden/.test(e.type))continue;const t=e.value||e.placeholder;if(t){const r=e.getBoundingClientRect(),s=getComputedStyle(e);const pl=parseFloat(s.paddingLeft);put(e,new DOMRect(r.x+pl,r.y,r.width-pl-parseFloat(s.paddingRight),r.height),e.value?'value':'placeholder',t.slice(0,40))}}
 for(const e of document.querySelectorAll('svg')){const r=e.getBoundingClientRect();if(r.width>64)continue;put(e,r,'icon',(e.closest('button,a,[role]')?.getAttribute('aria-label')||e.closest('button,a,[role]')?.textContent||'').slice(0,30))}
 return o}
const HIDE=`*,*::before,*::after,::placeholder{color:transparent!important;-webkit-text-fill-color:transparent!important;caret-color:transparent!important;text-shadow:none!important;transition:none!important}svg{opacity:0!important;transition:none!important}`
exports.measure=async(p)=>{const o=await p.evaluate(spots);const A=PNG.sync.read(await p.screenshot());const s=await p.evaluate((c)=>{const s=document.createElement('style');s.id='hide-ink';s.textContent=c;document.head.append(s)},HIDE);await p.waitForTimeout(process.env.GL?900:250);const B=PNG.sync.read(await p.screenshot());await p.evaluate(()=>document.getElementById('hide-ink').remove());await p.waitForTimeout(60)
 const px=(I,i)=>[I.data[i],I.data[i+1],I.data[i+2]]
 for(const q of o){const x0=Math.max(0,Math.floor(q.x*S)),x1=Math.min(A.width,Math.ceil((q.x+q.w)*S)),y0=Math.max(0,Math.floor(q.y*S)),y1=Math.min(A.height,Math.ceil((q.y+q.h)*S));const L=[];let mx=0
  for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const i=(y*A.width+x)*4,a=px(A,i),b=px(B,i);const d=Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1])+Math.abs(a[2]-b[2]);if(d>12){L.push([d,a,b]);if(d>mx)mx=d}}
  if(L.length<6){q.r=null;continue}const M=L.filter(l=>l[0]>mx*.8).map(l=>[ratio(l[1],l[2]),l[1],l[2]]).sort((a,b)=>a[0]-b[0]);const m=M[M.length>>1];q.r=+m[0].toFixed(2);q.lo=+M[Math.floor(M.length*.1)][0].toFixed(2);q.ink=m[1].join();q.bg=m[2].join()}
 return o}
exports.S=S
const need=q=>q.k==='icon'?3:(q.fs>=24||(q.fs>=18.66&&q.fw>=700))?3:4.5
exports.need=need
exports.say=(id,st,o)=>{const seen=new Set();for(const q of o){if(q.off||q.r==null||q.r>=need(q)-.05)continue;const k=q.k+q.ink+q.bg+q.cls+q.t;if(seen.has(k))continue;seen.add(k);console.log(id,'|',st,'|',q.k,'|',q.t,'|',q.r,'(lo',q.lo+')','ink',q.ink,'on',q.bg,`${q.fs}/${q.fw}`,q.cls,q.hid?'HIDDEN':'','op',q.op)}}
if(true){const E=exports;module.exports=async(x)=>{const theme=process.env.THEME||'light',L=process.env.IDS?process.env.IDS.split(','):ids;const all={}
 await x.each(L,async(id)=>{const p=await x.page(id,{theme,nogl:!process.env.GL,height:process.env.GL?640:1000,width:process.env.GL?680:900,deviceScaleFactor:S,reduced:!process.env.MOVE,wait:process.env.GL?2500:900});if(process.env.GL)p.setDefaultTimeout(60000);const go=async(st)=>{const o=await E.measure(p);(all[id]??={})[st]=o;E.say(id,st,o)}
  await go('rest')
  if(process.env.OPEN){const n=await p.evaluate(()=>{let k=0;const seen=new Set();for(const e of document.querySelectorAll('[data-stage] [aria-haspopup],[data-stage] [aria-expanded=false],[data-stage] [role=combobox]')){if(!e.getClientRects().length||e.closest('[inert]')||e.disabled)continue;const key=(e.dataset.slot||e.className?.toString().slice(0,60))+e.tagName;if(seen.has(key)||k>2)continue;seen.add(key);e.dataset.probe=k++}return k})
   const post=async(st)=>{await p.waitForTimeout(process.env.GL?2500:600);await go(st);const r=p.locator('[role=option]:visible,[role^=menuitem]:visible');if(await r.count()>1){await r.nth(1).hover({timeout:1500}).catch(()=>{});await p.waitForTimeout(300);await go(st+'+hover')}}
   if(!n){const b=p.locator('[data-stage] button:visible').first();if(await b.count()){await b.hover({timeout:2000}).catch(()=>{});await p.waitForTimeout(400);await go('hover1');await b.click({timeout:2000}).catch(()=>{});await post('press')}}
   for(let i=0;i<n;i++){const l=p.locator(`[data-probe="${i}"]`);try{await l.hover({timeout:2000});await p.waitForTimeout(300);await go('hover'+i);await l.click({timeout:2000,...(/context/.test(id)?{button:'right'}:{})});await post('open'+i);await p.keyboard.press('Escape');await p.waitForTimeout(500)}catch(e){console.log(id,i,e.message.slice(0,80))}}}
  await p.context().close()},process.env.GL?1:4)
 fs.writeFileSync(`${__dirname}/con-${process.env.OUT||theme}.json`,JSON.stringify(all))
};Object.assign(module.exports,E)}
