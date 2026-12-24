const T=process.env.TREE||'d4'
module.exports=async({open,ok})=>{
 const M=(p)=>p.evaluate(()=>[...document.querySelectorAll('[data-b]')].map(b=>b.dataset.b+': box '+Math.round(b.offsetWidth)+'x'+Math.round(b.offsetHeight)+' | '+[...b.children].filter(c=>c.tagName!=='P').map(c=>{const r=c.getBoundingClientRect();return Math.round(r.width)+'x'+Math.round(r.height)}).join(' ')).join('\n'))
 let p=await open('s:2:boards',{nogl:true,theme:'dark',width:900,height:900});console.log(await M(p));await p.context().close()
 for(const phone of [false,true]){p=await open('s:2:two',{nogl:true,theme:'dark',...(phone?{phone}:{})});console.log(await M(p),'page',await p.evaluate(()=>document.documentElement.scrollWidth));await p.context().close()}
 p=await open('s:2:nav',{nogl:true,theme:'dark'});console.log(await M(p));await p.context().close()
 p=await open('s:2:nested',{nogl:true,theme:'dark'});console.log('command, questionnaire max-w-sm in items-center',await p.evaluate(()=>[...document.querySelectorAll('[data-stage]>div>*')].map(e=>e.offsetWidth)));await p.context().close()
 p=await open('s:2:empty',{nogl:true,theme:'dark'});console.log('empty',await p.evaluate(()=>[...document.querySelectorAll('ul')].map(e=>e.parentElement.offsetWidth+'x'+e.parentElement.offsetHeight).join(' ')));await p.context().close()
 p=await open('s:2:reels',{nogl:true,theme:'dark',height:1300})
 for(const id of ['s1','s5','s15','h24'])for(const t of ['0930','0917','1258','0302','745'].concat(id==='h24'?['2359']:['0917p','1130a'])){const r=p.locator(`[data-r=${id}]`);await r.locator('input[data-type=hour]').focus();await p.keyboard.type(t,{delay:id==='s5'?5:50});await p.waitForTimeout(400);console.log(id,t,await r.locator('output').textContent())}
}
