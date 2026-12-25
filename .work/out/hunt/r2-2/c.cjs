process.env.BARS='1'
const O={theme:'dark',width:800,height:700,nogl:!process.env.GLASS}
const M=()=>[...document.querySelectorAll('[data-glass-popup]')].filter(e=>e.getBoundingClientRect().height>5).map(e=>({h:e.getBoundingClientRect().height,mh:getComputedStyle(e).maxHeight,boxes:[...e.querySelectorAll('*')].filter(x=>/auto|scroll/.test(getComputedStyle(x).overflowY)).map(x=>[(x.getAttribute('role')||'')+(x.hasAttribute('data-glass-list')?'list':''),x.clientHeight,x.scrollHeight,x.scrollTop]),bars:[...e.querySelectorAll('[data-glass-scroll-bar]')].map(b=>{const r=b.getBoundingClientRect(),c=getComputedStyle(b);return b.outerHTML.slice(0,300)+[r.width,r.height,r.y,c.opacity]})}))
module.exports=async({open})=>{
 const p=await open('glass-filters-fields',O);await p.getByRole('button',{name:'Filter'}).first().click();await p.waitForTimeout(500);await p.getByRole('menuitem',{name:'From'}).click();await p.waitForTimeout(1200);
 console.log(JSON.stringify(await p.evaluate(M),null,1));await p.screenshot({path:__dirname+'/c-open.png'})
 await p.keyboard.type('porto');for(const w of [200,1000,2000]){await p.waitForTimeout(w);console.log(w,JSON.stringify(await p.evaluate(M)))}
 await p.screenshot({path:__dirname+'/c-porto.png'})
 await p.keyboard.press('Control+a');await p.keyboard.type('zzz');await p.waitForTimeout(1500);console.log(JSON.stringify(await p.evaluate(M)));await p.screenshot({path:__dirname+'/c-none.png'})
}
