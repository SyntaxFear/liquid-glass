const W=(p,t)=>p.waitForTimeout(t)
const LOG=()=>{window.L=[];addEventListener('click',e=>{const e0=e;queueMicrotask(()=>0);L.push({t:Math.round(e.timeStamp),x:e.clientX,y:e.clientY,d:e.detail});setTimeout(()=>L[L.length-1]&&(L.at(-1).prev=e0.defaultPrevented))},true)}
const nopen=p=>p.evaluate(()=>[...document.querySelectorAll('[popover][data-open]')].filter(e=>e.offsetWidth&&!/tooltip/.test(e.dataset.slot||'')).length)
const mid=async l=>{const b=await l.boundingBox();return[b.x+b.width/2,b.y+b.height/2]}
module.exports=async({open,ok})=>{
 // open, choose at once at another place, by mouse and by touch
 for(const id of ['glass-menu-basic','glass-dropdown-menu-basic','glass-split-button-basic','glass-menubar-basic','glass-select-basic','glass-combobox-basic','glass-multi-select-basic','glass-phone-input-basic','glass-emoji-picker-basic','glass-date-picker-basic','glass-time-picker-basic','glass-filters-basic','glass-popover-basic','glass-popconfirm-basic','glass-breadcrumb-fold','glass-toolbar-fold','glass-item-basic'])
 for(const phone of [false,true]){
  try{const p=await open(id,{nogl:true,theme:'dark',phone});p.setDefaultTimeout(3000);await p.evaluate(LOG)
  const trig=p.locator('[data-stage] [aria-haspopup],[data-stage] [role=combobox]').first();await trig.scrollIntoViewIfNeeded();const [tx,ty]=await mid(trig)
  const hit=(x,y)=>phone?p.touchscreen.tap(x,y):p.mouse.click(x,y)
  await hit(tx,ty);await W(p,140)
  const cs=p.locator('[popover][data-open] :is([role=menuitem],[role=option],[role=menuitemradio],[role=menuitemcheckbox],[role=gridcell] button,button)')
  const all=await cs.evaluateAll((a)=>a.map((e,i)=>{const b=e.getBoundingClientRect();return{i,x:b.x+b.width/2,y:b.y+b.height/2,w:b.width,s:e.innerText?.slice(0,20),in:e.contains(document.elementFromPoint(b.x+b.width/2,b.y+b.height/2))}}).filter(b=>b.w&&b.in))
  const far=all.filter(b=>Math.hypot(b.x-tx,b.y-ty)>=12).at(-1), near=all.filter(b=>Math.hypot(b.x-tx,b.y-ty)<12).length
  if(!far){console.log(id,phone,'nothing',all.length);await p.context().close();continue}
  await p.evaluate(()=>{window.H=0;document.addEventListener('click',()=>H++)});await p.evaluate(({x,y})=>{document.elementFromPoint(x,y).addEventListener('click',()=>window.HIT=1)},far)
  await hit(far.x,far.y);await W(p,60);const h=await p.evaluate(()=>[window.HIT,L.at(-1).t-L[0].t])
  console.log(id,phone?'touch':'mouse','chose',far.s,'dist',Math.round(Math.hypot(far.x-tx,far.y-ty)),'gap',h[1],'reached',h[0]===1,'near',near,'open after',await W(p,400)||await nopen(p));ok(id+(phone?' touch':''),h[0]===1)
  await p.context().close()}catch(e){console.log(id,'ERR',e.message.slice(0,150))}}
}
