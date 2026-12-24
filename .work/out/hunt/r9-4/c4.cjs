const {run}=require('./h.cjs')
run(async({each})=>{
 if(process.env.SITE!=='patched')for(const q of [{},{phone:true}])for(const w of ['menu','dropdown','popover','dialog','sheet','popconfirm','collapsible','emoji'])for(const k of ['glass','soft','plain'])await each(`kid-${w}-${k}`,q,async h=>{await h.press(h.p.locator('[data-stage] button').first(),900);const o=(await h.txt()).includes('OPENED')||await h.at('dialog')||await h.at('menu');if(o)console.log(q.phone?'touch':'mouse','OPENS')})
 await each('off-filters',[{},{phone:true}],async h=>{const m=await h.p.evaluate(()=>{const e=[...document.querySelectorAll('form button')].find(e=>e.innerText.trim()==='contains');const r=e.getBoundingClientRect();return{x:r.x+r.width*.7,y:r.y+r.height/2}});await h.press({x:m.x,y:m.y},1000);console.log('filters menu',await h.at('menuitemradio'))})
 await each('ok-filters',{},async h=>{await h.press(h.p.locator('form button').filter({hasText:/contains/}).last(),1000);console.log('on: menu',await h.at('menuitemradio'));await h.press(h.p.getByRole('menuitemradio').nth(1),900);console.log(await h.p.evaluate(()=>window.log))})
})
