const L=require('/home/user/liquid-glass/.work/tools/lib.cjs')
const SEL='button:not([aria-hidden=true]),input:not([type=hidden]),textarea,select,[contenteditable=true],[role=textbox],[role=slider],[role=option],[role=treeitem],[tabindex="0"]'
module.exports=async({open,browser})=>{for(const id of process.env.S.split(','))for(const theme of (process.env.THEME||'dark').split(',')){
 const p=await open(id,{theme,width:1300,height:1700});await p.addStyleTag({content:'#root{max-width:none!important}section{padding-left:40px!important;align-items:flex-start!important}'});await p.waitForTimeout(5000)
 const cells=await p.locator('[data-cell]').all(),pics=[];console.log('##',id,theme)
 for(const c of cells){const n=await c.getAttribute('data-cell');const t=c.locator(SEL).filter({visible:true}).nth(+process.env.NTH||0)
  if(!(await t.count())){console.log(n,'none');continue}
  const cb=await c.boundingBox(),clip={x:Math.max(0,cb.x-6),y:cb.y,width:Math.min(cb.width+12,290),height:Math.min(cb.height+8,130)};const b=await t.boundingBox();const x=b.x+Math.min(b.width/2,b.width-6),y=b.y+b.height/2
  const look=()=>t.evaluate(e=>{const h=document.elementFromPoint(...(()=>{const r=e.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]})());const s=getComputedStyle(e);const cell=e.closest('[data-cell]');let ring='';for(const q of [...cell.querySelectorAll('*')]){for(const ps of [null,'::before','::after']){const c=getComputedStyle(q,ps);if(ps&&c.content=='none')continue;const bs=c.boxShadow.match(/(rgba?\([^)]*\)|[a-z]+\([^)]*\)) 0px 0px 0px ([\d.]+)px( inset)?/g)?.filter(z=>!/ 0px$/.test(z)&&!/rgba\(0, 0, 0, 0\)/.test(z));if(bs?.length)ring+='R['+bs.join(';')+']'+(ps||'');if(c.outlineStyle!='none'&&parseFloat(c.outlineWidth)>0)ring+=`O[${c.outlineWidth} ${c.outlineStyle} ${c.outlineColor} off ${c.outlineOffset}]`}};return `bg ${s.backgroundColor.slice(0,60)} op ${s.opacity} sc ${s.scale} cur ${s.cursor}`+(ring?' '+ring.slice(0,260):'')})
  const out=[n];const snap=async k=>{const f=`${__dirname}/.s${pics.length}.png`;await p.screenshot({path:f,clip});pics.push([n+' '+k,f]);out.push(k+': '+await look())}
  await p.mouse.move(2,2);await p.waitForTimeout(250);await snap('rest')
  await p.mouse.move(x,y,{steps:3});await p.waitForTimeout(700);await snap('hover')
  if(!/f-/.test(id)||/button/i.test(await t.evaluate(e=>e.tagName))){await p.mouse.down();await p.waitForTimeout(500);await snap('press');await p.mouse.move(2,2);await p.mouse.up();}else pics.push([n+' -',pics[pics.length-1][1]])
  await p.waitForTimeout(150);await p.keyboard.press('Shift');await t.evaluate(e=>{e.blur()});await p.keyboard.press('Tab');await t.focus();await p.waitForTimeout(600);await snap('focus')
  await p.keyboard.press('Escape').catch(()=>{});await t.evaluate(e=>e.blur()).catch(()=>{})
  console.log(out.join('\n   '))}
 const k=+process.env.K||8;await L.montage(browser,`${__dirname}/st-${id}-${theme}.png`,k,1560/k,pics);await p.context().close()}}
