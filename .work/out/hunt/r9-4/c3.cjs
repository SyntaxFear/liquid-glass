const {run,D}=require('./h.cjs')
run(async({each})=>{
 await each('off-filters',[{},{phone:true}],async h=>{const b=h.p.locator('form button').filter({hasText:/^contains$/});console.log(await h.p.locator('form button').evaluateAll(l=>l.map(e=>e.innerText.slice(0,20)+':'+e.disabled)));const m=await h.p.evaluate(()=>{const e=[...document.querySelectorAll('form button')].find(e=>e.innerText.trim()==='contains');const r=e.getBoundingClientRect();return{x:r.x+r.width*.7,y:r.y+r.height/2,top:document.elementFromPoint(r.x+r.width*.7,r.y+r.height/2)?.outerHTML.slice(0,100)}});console.log(m.top);await h.press({x:m.x,y:m.y},1000);console.log('menu',await h.at('menuitemradio'),await h.at('menuitem'),(await h.txt()).slice(0,200));if(await h.at('menuitemradio')){await h.press(h.p.getByRole('menuitemradio').nth(1),700);console.log('TOLD',await h.p.evaluate(()=>window.log.join()))}})
 await each('off-reel',{},async h=>{await h.wait(4000);await h.shot('reel')})
 await each('ok-reel',{},async h=>{await h.wait(4000);await h.shot('reel2');console.log(await h.p.evaluate(()=>window.log))})
})
