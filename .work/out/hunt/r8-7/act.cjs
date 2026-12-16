const fs=require('fs'),H=require('./h.cjs'),D=H.D
module.exports=async({open,browser})=>{const t0=Date.now()
for(const id of H.ids){const f=`${D}/act/${id}.txt`;if(fs.existsSync(f))continue;if(Date.now()-t0>62000){console.log('MORE');break}
 const L=[];let p;const t1=Date.now();try{p=await H.withRec(open,browser,id);const c=await p.context().newCDPSession(p)
 await p.evaluate(()=>{window.__seen=new Set();__take()})
 const log=async(pre)=>{for(const e of await p.evaluate(()=>__take()))L.push(`      ${pre} ${e.join(' | ')}`)}
 let before=await H.tree(p,c)
 const diff=async(w)=>{const now=await H.tree(p,c),b=new Map();for(const x of before)b.set(x.trim(),(b.get(x.trim())||0)+1);const add=now.filter(x=>{const n=b.get(x.trim())||0;if(n){b.set(x.trim(),n-1);return false}return true});before=now;for(const x of add.slice(0,24))L.push(`        +${w} ${x}`);if(add.length>24)L.push(`        +${w} … ${add.length-24} more`);return add.length}
 const key=async(k,ms=450)=>{await p.keyboard.press(k);await p.waitForTimeout(ms);await log(k);L.push(`    ${k} -> ${await H.focusAx(c)}`)}
 for(let i=0;i<16&&Date.now()-t1<34000;i++){await p.keyboard.press('Tab');await p.waitForTimeout(160)
  const r=await p.evaluate(()=>{const e=document.activeElement;if(!e||e===document.body)return null;if(__seen.has(e))return 'seen';__seen.add(e);window.__me=e;return{tag:e.tagName,role:e.getAttribute('role')||'',type:e.type||'',off:e.disabled||e.getAttribute('aria-disabled')==='true'}})
  if(!r){L.push('-- body');break}if(r==='seen'){L.push('-- seen');break}
  const ax=await H.focusAx(c);L.push(`${i} ${ax}`);await p.evaluate(()=>__take().length)
  const role=ax.split(' ')[0]
  if(role==='button'||role==='combobox'||role==='menuitem'){
   await key(/combobox/.test(role)?'ArrowDown':'Enter',750);const n=await diff('open')
   const open=await p.evaluate(()=>document.activeElement!==__me||__me.getAttribute('aria-expanded')==='true')
   if(open){await key('ArrowDown',250);await key('Tab',250);await key('Shift+Tab',250)}
   await key('Escape',600);await diff('shut')
   const back=await p.evaluate(()=>({same:document.activeElement===__me,body:document.activeElement===document.body,con:__me.isConnected}))
   if(!back.same)L.push(`   !! after Escape the focus is ${back.body?'on BODY':'elsewhere'} (${back.con?'the button is still there':'the button is gone'})`)
  } else if(!/link/.test(role)&&r.tag!=='A'){
   if(/checkbox|switch/.test(role)){await key('Space',400);await key('Space',300)}
   else if(!/textbox/.test(role)||/spin|slider/.test(role)){for(const k of ['ArrowRight','ArrowDown','End','Home'])await key(k,260);if(!/slider|spin|radio/.test(role)){await key('Enter',600);await diff('enter');await key('Escape',300)}}
   else {await p.keyboard.type('ab',{delay:30});await key('Enter',600);await diff('typed');await key('Escape',400)}
   if(await p.evaluate(()=>document.activeElement===document.body))L.push('   !! focus on BODY')
  }}
 }catch(e){L.push('ERR '+e.message.slice(0,200))}
 fs.writeFileSync(f,L.join('\n'));await p?.context().close()}}
