process.env.BARS='1'
const V=process.env.V||'name'
module.exports=async({open,ok})=>{
 const o={name:{width:1000,height:700},words:{width:700,height:380},phone:{phone:true},land:{width:667,height:375,hasTouch:true,isMobile:true}}[V]
 const p=await open('long',{theme:'dark',nogl:true,...o}); p.setDefaultTimeout(5000)
 if(V==='words'||V==='land'){await p.evaluate(()=>{location.hash='words'});await p.reload();await p.waitForTimeout(1300)}
 for(const n of ['Dialog','Alert','Sheet','Popover','Leave','Row','Tip','Ana','Tour','Window','Toast']){
  const b=n==='Ana'?p.getByText('Ana',{exact:true}):p.getByRole('button',{name:n,exact:true}).first()
  try{ if(n==='Tip'||n==='Ana')await b.hover();else await b.click()}catch(e){console.log(n,'cannot',e.message.slice(0,300).replace(/\n/g,' '));continue}
  await p.waitForTimeout(900);await p.screenshot({path:`${process.env.PATCH?"fixed":"d"}-${V}-${n}.png`})
  const out=await p.evaluate(()=>{const r=[];for(const e of document.querySelectorAll('[role=dialog],[role=alertdialog],[role=tooltip],[data-slot=toast],[data-slot=hover-card-content],[data-slot*=popover-content],[data-slot*=banner]')){const b=e.getBoundingClientRect();if(!b.width||!e.checkVisibility({opacityProperty:true}))continue;let rt=0,bt=0,sc=false;const w=document.createTreeWalker(e,4);while(w.nextNode()){if(!w.currentNode.data.trim())continue;const g=document.createRange();g.selectNodeContents(w.currentNode);const c=g.getBoundingClientRect();if(!c.width||w.currentNode.parentElement.closest('.sr-only,[aria-hidden]'))continue;rt=Math.max(rt,c.right-b.right);bt=Math.max(bt,c.bottom-b.bottom)}r.push([e.dataset.slot||e.getAttribute('role'),Math.round(b.x),Math.round(b.y),Math.round(b.width),Math.round(b.height),'right+'+Math.round(rt),'below+'+Math.round(bt)].join(' '))}return r.join(' | ')+' vw '+innerWidth+'x'+innerHeight+' sw '+document.documentElement.scrollWidth})
  console.log(n,out)
  await p.keyboard.press('Escape');await p.mouse.move(2,300).catch(()=>{});await p.waitForTimeout(600)
 }}
